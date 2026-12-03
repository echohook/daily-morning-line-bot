import fs from "node:fs";
import path from "node:path";
import { getConfig, parseCliArgs } from "./config.js";
import {
  ADULT_STYLES,
  loadHistory,
  saveHistory,
  selectStyleAndCarrier,
  shouldTriggerWildcard,
} from "./styles.js";
import { loadBuffer, saveBuffer } from "./buffer.js";
import { fetchWeather, getTaipeiDateInfo, resolveGreetingText } from "./context.js";
import { detectSpecialOccasion } from "./holidays.js";
import {
  buildBaseImagePrompt,
  draftCreativeBrief,
  draftWildcardBrief,
  generateImage,
  inspectImageQuality,
} from "./gemini.js";
import { uploadImage } from "./uploader.js";
import { pushImageToLine, pushPromptToLine } from "./line.js";

async function main() {
  const flags = parseCliArgs();
  const config = getConfig();

  if (flags.listStyles) {
    console.log("🎨 可用的 30+ 大人系質感風格列表：\n");
    for (const style of ADULT_STYLES) {
      console.log(`  - ${style.id.padEnd(25)} ${style.nameZh}`);
    }
    return;
  }

  const targetDate = flags.dateOverride
    ? new Date(`${flags.dateOverride}T04:00:00Z`)
    : new Date();
  const dateInfo = getTaipeiDateInfo(targetDate);
  console.log(`📅 今日日期：${dateInfo.dateStr}（${dateInfo.weekdayZh}，${dateInfo.season}）`);

  const isGitHubActions = process.env.GITHUB_ACTIONS === "true";
  const isScheduledEvent = process.env.GITHUB_EVENT_NAME === "schedule";

  // Guardrail 1: Block any legacy/rogue cloud cron firing before 08:40 Taipei time (e.g. 06:00 AM)
  if (isGitHubActions && isScheduledEvent && !flags.dateOverride) {
    const taipeiMinutes = dateInfo.hour * 60 + dateInfo.minute;
    if (taipeiMinutes < 8 * 60 + 40) {
      const hh = String(dateInfo.hour).padStart(2, "0");
      const mm = String(dateInfo.minute).padStart(2, "0");
      console.log(
        `⏭️ 攔截到早於 08:45 的舊雲端排程觸發（目前台北時間 ${hh}:${mm}），直接略過不發送任何訊息！`
      );
      return;
    }
  }

  let history = loadHistory(config.historyPath);
  if (isGitHubActions && config.githubRepository) {
    try {
      const rawHistoryUrl = `https://raw.githubusercontent.com/${config.githubRepository}/${
        config.githubBranch || "main"
      }/data/history.json?t=${Date.now()}`;
      const res = await fetch(rawHistoryUrl, { signal: AbortSignal.timeout(8000) });
      if (res.ok) {
        const remoteHistory = await res.json();
        if (Array.isArray(remoteHistory?.records)) {
          history = remoteHistory;
        }
      }
    } catch {
      // Keep local checked-out history if fetch fails
    }
  }

  if (
    (flags.skipIfDoneToday || isGitHubActions) &&
    !flags.dryRun &&
    history.records.some((r) => r.date === dateInfo.dateStr && r.mode === "image")
  ) {
    console.log(
      `✅ 今日 (${dateInfo.dateStr}) 已有成品早安圖完成紀錄（桌機已送出），雲端備援自動略過！`
    );
    return;
  }

  // Cloud Buffer Fallback: On weekends/holidays/leave days when PC is off, pop 1 pre-verified image from data/buffer.json!
  if (isGitHubActions && !flags.dryRun && !flags.promptOnly) {
    let buffer = loadBuffer(config.bufferPath);
    let bufferSha = null;
    const repo = config.githubRepository;
    const branch = config.githubBranch || "main";
    const ghHeaders = config.githubToken
      ? {
          Authorization: `Bearer ${config.githubToken}`,
          Accept: "application/vnd.github+json",
          "Content-Type": "application/json",
          "X-GitHub-Api-Version": "2022-11-28",
        }
      : null;

    if (repo && ghHeaders) {
      try {
        const bufApiUrl = `https://api.github.com/repos/${repo}/contents/data/buffer.json?ref=${encodeURIComponent(
          branch
        )}`;
        const getBufRes = await fetch(bufApiUrl, {
          headers: ghHeaders,
          signal: AbortSignal.timeout(12000),
        });
        if (getBufRes.ok) {
          const existingBuf = await getBufRes.json();
          bufferSha = existingBuf.sha;
          const decodedBuf = JSON.parse(
            Buffer.from(existingBuf.content, "base64").toString("utf8")
          );
          if (Array.isArray(decodedBuf?.items)) {
            buffer = decodedBuf;
          }
        }
      } catch {
        // Fallback to checked-out buffer.json
      }
    }

    if (buffer.items.length > 0) {
      const item = buffer.items.shift();
      console.log(
        `🎁 桌機今日未開機，啟動「預存成品早安圖彈藥庫」代發：${item.styleNameZh}（剩餘庫存：${buffer.items.length} 張）`
      );

      if (!flags.skipLine) {
        const captionText = config.lineSendCaption
          ? `🎨 ${item.styleNameZh}｜彩蛋：${item.carrierNameZh}`
          : "";
        await pushImageToLine({
          channelAccessToken: config.lineChannelAccessToken,
          targetId: config.lineTargetId,
          originalUrl: item.imageUrl,
          previewUrl: item.imageUrl,
          captionText,
        });
        console.log("🎉 雲端代發預存成品早安圖至 LINE 成功！");
      }

      if (repo && ghHeaders) {
        const bufPutUrl = `https://api.github.com/repos/${repo}/contents/data/buffer.json`;
        const normalizedBuf = {
          targetSize: buffer.targetSize || 5,
          items: buffer.items,
        };
        const putBufRes = await fetch(bufPutUrl, {
          method: "PUT",
          headers: ghHeaders,
          body: JSON.stringify({
            message: `chore: pop 1 buffered morning artwork for ${dateInfo.dateStr} (${buffer.items.length} left)`,
            content: Buffer.from(JSON.stringify(normalizedBuf, null, 2) + "\n", "utf8").toString(
              "base64"
            ),
            branch,
            ...(bufferSha ? { sha: bufferSha } : {}),
          }),
          signal: AbortSignal.timeout(15000),
        });
        if (!putBufRes.ok) {
          console.warn(`⚠️ 更新遠端 data/buffer.json 失敗 HTTP ${putBufRes.status}`);
        }
      } else {
        saveBuffer(config.bufferPath, buffer);
      }

      history.records.push({
        date: dateInfo.dateStr,
        mode: "image",
        source: "cloud_buffer",
        isWildcard: false,
        medium: item.medium,
        theme: item.theme,
        styleId: item.styleId,
        carrierId: item.carrierId,
        greetingText: item.greetingText || "早安",
        sceneTitleZh: item.styleNameZh,
        imageUrl: item.imageUrl,
      });
      saveHistory(config.historyPath, history);
      console.log("📝 已更新防重複歷史紀錄（data/history.json）。");
      return;
    }

    if (config.botMode !== "image" && !flags.imageMode) {
      console.log(
        "⚠️ 預存成品早安圖庫目前已用盡（0 張），且已停用英文提示詞推播；下次桌機開機時將自動補滿圖庫！"
      );
      return;
    }
  }

  const occasion = detectSpecialOccasion(dateInfo.dateStr);
  if (occasion) {
    console.log(`🏮 偵測到特別日子：${occasion.nameZh}（${occasion.kindZh}）→ 將自動匹配對應節氣／節日媒材！`);
  }

  const weather = await fetchWeather(config.weatherLat, config.weatherLon, config.weatherCity);
  console.log(
    `🌤️ ${weather.city}即時天氣：${weather.weatherZh}${
      weather.tempC !== null ? `（${weather.tempC}°C）` : ""
    }`
  );

  const greetingText = resolveGreetingText({
    greetingMode: config.greetingMode,
    customText: flags.customText || (occasion?.suggestedGreeting && config.greetingMode === "contextual" ? occasion.suggestedGreeting : null),
    dateInfo,
    weather,
  });

  const recentSummaries = history.records
    .slice(-30)
    .map((r) => `${r.date}: [${r.medium || r.styleId}] ${r.sceneTitleZh || r.styleId} (載體:${r.carrierId})`);

  const triggerWildcard =
    !flags.dryRun &&
    Boolean(config.geminiApiKey) &&
    shouldTriggerWildcard(history, {
      forcedWildcard: flags.wildcard,
      forcedStyleId: flags.styleId,
      occasion,
      wildcardEnabled: config.wildcardEnabled,
    });

  let style;
  let carrier;
  let sceneSeed;
  let theme;
  let brief;
  let isWildcard = false;

  if (triggerWildcard) {
    console.log("✨ 今日觸發「AI 原創驚喜日（Wildcard Mode）」— 讀取近 30 天紀錄自由發明全新媒材！");
    try {
      const wildcardResult = await draftWildcardBrief(config, {
        dateInfo,
        weather,
        greetingText,
        recentSummaries,
      });
      style = wildcardResult.style;
      carrier = wildcardResult.carrier;
      theme = wildcardResult.theme;
      brief = wildcardResult.brief;
      isWildcard = true;
    } catch (err) {
      console.warn(`⚠️ Wildcard 原創日暫時無法連線（${err.message}），自動切換回 15 大媒材精選池`);
    }
  }

  if (!brief) {
    const selected = selectStyleAndCarrier(history, {
      forcedStyleId: flags.styleId,
      preferredMediums: occasion?.preferredMediums || null,
      preferredCarriers: occasion?.preferredCarriers || null,
    });
    style = selected.style;
    carrier = selected.carrier;
    sceneSeed = selected.sceneSeed;
    theme = occasion ? `occasion_${occasion.nameZh}` : selected.theme;

    console.log(`🎨 選定風格：${style.nameZh} [${style.mediumZh}] (${style.id})`);
    console.log(`🔍 文字載體：${carrier.nameZh} (${carrier.id})`);
    console.log(`✍️ 融入文字：「${greetingText}」`);

    if (flags.dryRun) {
      const previewPrompt = buildBaseImagePrompt({
        style,
        carrier,
        sceneSeed,
        dateInfo,
        weather,
        greetingText,
        occasion,
      });
      console.log("\n🧪 [DRY-RUN 模式] 未呼叫任何付費 API 或 LINE，預覽今日提示詞：\n");
      console.log("------------------------------------------------------------");
      console.log(previewPrompt);
      console.log("------------------------------------------------------------");
      return;
    }

    if (!config.geminiApiKey) {
      throw new Error("缺少 GEMINI_API_KEY，請先複製 .env.example 為 .env 並填入你的 Gemini API Key。");
    }

    // Stage 1: Creative Director LLM (with 30-day memory)
    console.log("\n🧠 Stage 1：AI 創意總監參考近 30 天紀錄編寫今日分鏡與場景融入腳本...");
    brief = await draftCreativeBrief(config, {
      style,
      carrier,
      sceneSeed,
      dateInfo,
      weather,
      greetingText,
      occasion,
      recentSummaries,
    });
  } else {
    console.log(`🎨 原創風格：${style.nameZh} [${style.mediumZh}]`);
    console.log(`🔍 原創載體：${carrier.nameZh}`);
    console.log(`✍️ 融入文字：「${greetingText}」`);
  }

  console.log(`   主題：${brief.sceneTitleZh}`);
  console.log(`   彩蛋：${brief.captionZh}`);

  const activeMode = flags.imageMode
    ? "image"
    : flags.promptOnly
      ? "prompt"
      : config.botMode;

  if (activeMode === "prompt") {
    console.log("\n📋 目前為「0 元提示詞推播模式（BOT_MODE=prompt）」");
    if (flags.skipLine) {
      console.log("⏭️ 已啟用 --skip-line，今日可直接貼入 Gemini Pro App 的提示詞如下：\n");
      console.log(brief.imagePrompt);
    } else {
      console.log("📲 推播今日早安圖提示詞至你的 LINE 帳號（共 2 則氣泡，只計 1 則額度）...");
      await pushPromptToLine({
        channelAccessToken: config.lineChannelAccessToken,
        targetId: config.lineTargetId,
        dateInfo,
        weather,
        style,
        carrier,
        occasion,
        brief,
      });
      console.log("🎉 LINE 提示詞推播成功！請打開 LINE 長按複製第二則訊息貼進 Gemini Pro App。");
    }

    history.records.push({
      date: dateInfo.dateStr,
      mode: "prompt",
      isWildcard,
      medium: style.medium,
      theme,
      styleId: style.id,
      carrierId: carrier.id,
      greetingText,
      sceneTitleZh: brief.sceneTitleZh,
    });
    saveHistory(config.historyPath, history);
    console.log("📝 已更新防重複歷史紀錄（data/history.json）。");
    return;
  }

  // Stage 2 + Stage 3: Generate image with optional VLM Quality Gate retries
  let finalImage = null;
  let qcResult = { passed: true, feedback: "" };
  let currentPrompt = brief.imagePrompt;
  const maxAttempts = config.vlmQcEnabled ? config.maxRetries + 1 : 1;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    console.log(`\n🖌️ Stage 2：生成早安圖（第 ${attempt}/${maxAttempts} 次，模型：${config.geminiImageModel}）...`);
    const image = await generateImage(config, currentPrompt);
    finalImage = image;

    if (!config.vlmQcEnabled) break;

    console.log("🔎 Stage 3：VLM 視覺質檢（檢查繁中筆畫 / 非標題融入 / 30+ 質感）...");
    qcResult = await inspectImageQuality(config, image, greetingText, carrier);
    if (qcResult.passed) {
      console.log("✅ 質檢通過！");
      break;
    }

    console.warn(
      `⚠️ 第 ${attempt} 次質檢未完全過關（字準:${qcResult.textAccurate}, 融入:${qcResult.isDiegetic}, 質感:${qcResult.fitsAdultAesthetic}）`
    );
    if (qcResult.feedback) {
      console.warn(`   修正建議：${qcResult.feedback}`);
    }

    if (attempt < maxAttempts) {
      currentPrompt = `${brief.imagePrompt}\n\nCRITICAL FIX FOR RETRY: ${qcResult.feedback}`;
    } else {
      console.warn("⚠️ 已達最大重試次數，將使用最新產出圖片。");
    }
  }

  // Save local output copy
  fs.mkdirSync(config.outputDir, { recursive: true });
  const filename = `${dateInfo.dateStr}_${style.id}.${finalImage.extension}`;
  const localPath = path.join(config.outputDir, filename);
  fs.writeFileSync(localPath, finalImage.buffer);
  console.log(`\n💾 已儲存圖片至：${localPath}`);

  // Upload & Push to LINE unless --skip-line
  let uploadedUrl = null;
  if (flags.skipLine) {
    console.log("⏭️ 已啟用 --skip-line，略過圖床上傳與 LINE 推播。");
  } else {
    console.log(`\n☁️ 上傳圖片至公開 HTTPS 圖床（${config.imageHost}）...`);
    const { originalUrl, previewUrl } = await uploadImage(config, finalImage, filename);
    uploadedUrl = originalUrl;
    console.log(`   圖片網址：${originalUrl}`);

    console.log("\n📲 推播至 LINE 帳號...");
    await pushImageToLine({
      channelAccessToken: config.lineChannelAccessToken,
      targetId: config.lineTargetId,
      originalUrl,
      previewUrl,
      captionText: config.lineSendCaption ? brief.captionZh : "",
    });
    console.log("🎉 LINE 推播成功！");
  }

  // Update anti-repeat history
  history.records.push({
    date: dateInfo.dateStr,
    mode: "image",
    isWildcard,
    medium: style.medium,
    theme,
    styleId: style.id,
    carrierId: carrier.id,
    greetingText,
    sceneTitleZh: brief.sceneTitleZh,
    imageUrl: uploadedUrl,
  });
  saveHistory(config.historyPath, history);
  console.log("📝 已更新防重複歷史紀錄（data/history.json）。");
}

main().catch((err) => {
  console.error(`\n❌ 執行失敗：${err.message}`);
  process.exit(1);
});
