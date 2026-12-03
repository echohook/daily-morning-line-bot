import fs from "node:fs";
import path from "node:path";
import { getConfig, parseCliArgs } from "./config.js";
import { loadHistory, saveHistory, selectStyleAndCarrier } from "./styles.js";
import { BUFFER_TARGET_SIZE, loadBuffer, planBufferTopUps, saveBuffer } from "./buffer.js";
import { fetchWeather, getTaipeiDateInfo, resolveGreetingText } from "./context.js";
import { detectSpecialOccasion } from "./holidays.js";
import { buildBaseImagePrompt } from "./gemini.js";

const DEFAULT_REPO = "echohook/daily-morning-line-bot";

async function syncHistoryFromGitHub(historyPath, repo) {
  try {
    const rawUrl = `https://raw.githubusercontent.com/${repo}/main/data/history.json?t=${Date.now()}`;
    const res = await fetch(rawUrl, { signal: AbortSignal.timeout(8000) });
    if (res.ok) {
      const parsed = await res.json();
      if (Array.isArray(parsed?.records)) {
        saveHistory(historyPath, parsed);
        return parsed;
      }
    }
  } catch {
    // Fall back to local history.json cleanly if offline
  }
  return loadHistory(historyPath);
}

async function syncBufferFromGitHub(bufferPath, repo) {
  try {
    const rawUrl = `https://raw.githubusercontent.com/${repo}/main/data/buffer.json?t=${Date.now()}`;
    const res = await fetch(rawUrl, { signal: AbortSignal.timeout(8000) });
    if (res.ok) {
      const parsed = await res.json();
      if (Array.isArray(parsed?.items)) {
        saveBuffer(bufferPath, parsed);
        return {
          targetSize: parsed.targetSize || BUFFER_TARGET_SIZE,
          items: parsed.items,
        };
      }
    }
  } catch {
    // Fall back to local buffer.json cleanly if offline or not created yet
  }
  return loadBuffer(bufferPath);
}

async function main() {
  const flags = parseCliArgs();
  const force = process.argv.includes("--force");
  const config = getConfig();
  const repo = config.githubRepository || DEFAULT_REPO;

  const targetDate = flags.dateOverride
    ? new Date(`${flags.dateOverride}T04:00:00Z`)
    : new Date();
  const dateInfo = getTaipeiDateInfo(targetDate);
  const history = await syncHistoryFromGitHub(config.historyPath, repo);
  const buffer = await syncBufferFromGitHub(config.bufferPath, repo);

  const targetSize = buffer.targetSize || BUFFER_TARGET_SIZE;
  const bufferShortfall = Math.max(0, targetSize - buffer.items.length);

  const alreadyDone = history.records.some(
    (r) => r.date === dateInfo.dateStr && r.mode === "image"
  );

  if (alreadyDone && !force && bufferShortfall === 0) {
    console.log(
      JSON.stringify(
        {
          status: "already_done",
          dateStr: dateInfo.dateStr,
          bufferCount: buffer.items.length,
          bufferTarget: targetSize,
          message: `今日 (${dateInfo.dateStr}) 已完成早安圖推播，且假日備用圖庫已滿（${buffer.items.length}/${targetSize}），無須重複執行。`,
        },
        null,
        2
      )
    );
    return;
  }

  fs.mkdirSync(config.outputDir, { recursive: true });
  const planPath = path.join(config.outputDir, "today_plan.json");

  if (alreadyDone && !force && bufferShortfall > 0) {
    const topUpCount = Math.min(bufferShortfall, targetSize);
    const bufferPlans = planBufferTopUps({
      history,
      buffer,
      season: dateInfo.season,
      count: topUpCount,
    });
    const topUpOnlyPlan = {
      status: "buffer_topup_only",
      dateStr: dateInfo.dateStr,
      season: dateInfo.season,
      bufferCount: buffer.items.length,
      bufferTarget: targetSize,
      message: `今日 (${dateInfo.dateStr}) 早安圖已推播完成；目前備用圖庫為 ${buffer.items.length}/${targetSize}，需補齊 ${topUpCount} 張備用成品圖。`,
      bufferPlans,
    };
    fs.writeFileSync(planPath, JSON.stringify(topUpOnlyPlan, null, 2) + "\n", "utf8");
    console.log(JSON.stringify(topUpOnlyPlan, null, 2));
    return;
  }

  const occasion = detectSpecialOccasion(dateInfo.dateStr);
  const weather = await fetchWeather(config.weatherLat, config.weatherLon, config.weatherCity);
  const greetingText = resolveGreetingText({
    greetingMode: config.greetingMode,
    customText:
      flags.customText ||
      (occasion?.suggestedGreeting && config.greetingMode === "contextual"
        ? occasion.suggestedGreeting
        : null),
    dateInfo,
    weather,
  });

  const { style, carrier, sceneSeed, theme } = selectStyleAndCarrier(history, {
    forcedStyleId: flags.styleId,
    preferredMediums: occasion?.preferredMediums || null,
    preferredCarriers: occasion?.preferredCarriers || null,
  });

  const imagePrompt = buildBaseImagePrompt({
    style,
    carrier,
    sceneSeed,
    dateInfo,
    weather,
    greetingText,
    occasion,
  });

  // On normal weekday mornings, top up at most 2 buffer slots per morning so execution stays fast
  const dailyTopUpCount = Math.min(bufferShortfall, 2);
  const bufferPlans =
    dailyTopUpCount > 0
      ? planBufferTopUps({
          history,
          buffer,
          extraRecentRecords: [
            {
              medium: style.medium,
              theme: occasion ? `occasion_${occasion.nameZh}` : theme,
              styleId: style.id,
              carrierId: carrier.id,
            },
          ],
          season: dateInfo.season,
          count: dailyTopUpCount,
        })
      : [];

  const plan = {
    status: "ready",
    dateStr: dateInfo.dateStr,
    weekdayZh: dateInfo.weekdayZh,
    season: dateInfo.season,
    weather,
    occasion,
    style: {
      id: style.id,
      medium: style.medium,
      mediumZh: style.mediumZh,
      nameZh: style.nameZh,
    },
    carrier: {
      id: carrier.id,
      nameZh: carrier.nameZh,
    },
    theme: occasion ? `occasion_${occasion.nameZh}` : theme,
    greetingText,
    imagePrompt,
    bufferCount: buffer.items.length,
    bufferTarget: targetSize,
    bufferPlans,
  };

  fs.writeFileSync(planPath, JSON.stringify(plan, null, 2) + "\n", "utf8");
  console.log(JSON.stringify(plan, null, 2));
}

main().catch((err) => {
  console.error(`❌ 產生本機計畫失敗：${err.message}`);
  process.exit(1);
});
