import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { getConfig, ROOT_DIR } from "./config.js";
import { loadHistory, saveHistory } from "./styles.js";
import { BUFFER_TARGET_SIZE, loadBuffer, saveBuffer } from "./buffer.js";
import { uploadImage } from "./uploader.js";
import { pushImageToLine } from "./line.js";

const GH_EXE = "C:\\Program Files\\GitHub CLI\\gh.exe";
const DEFAULT_REPO = "echohook/daily-morning-line-bot";

function getArgValue(name) {
  const argv = process.argv.slice(2);
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === name && argv[i + 1]) return argv[i + 1];
    if (argv[i].startsWith(`${name}=`)) return argv[i].slice(name.length + 1);
  }
  return null;
}

function resolveGitHubToken(config) {
  if (config.githubToken) return config.githubToken;
  if (fs.existsSync(GH_EXE)) {
    return execFileSync(GH_EXE, ["auth", "token"], { encoding: "utf8" }).trim();
  }
  return execFileSync("gh", ["auth", "token"], { encoding: "utf8" }).trim();
}

function githubHeaders(token) {
  return {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
}

async function syncHistoryRecordToGitHub({ repo, branch, token, newRecord, localHistoryPath }) {
  const apiUrl = `https://api.github.com/repos/${repo}/contents/data/history.json`;
  const headers = githubHeaders(token);

  let sha;
  let history = loadHistory(localHistoryPath);
  const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, {
    headers,
    signal: AbortSignal.timeout(15000),
  });
  if (getRes.ok) {
    const existing = await getRes.json();
    sha = existing.sha;
    try {
      const decoded = JSON.parse(Buffer.from(existing.content, "base64").toString("utf8"));
      if (Array.isArray(decoded?.records)) history = decoded;
    } catch {
      // Keep local history if remote JSON malformed
    }
  }

  history.records.push(newRecord);
  const trimmed = { records: history.records.slice(-90) };
  saveHistory(localHistoryPath, trimmed, 90);

  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message: `chore: desktop completed daily morning image (${newRecord.date})`,
      content: Buffer.from(JSON.stringify(trimmed, null, 2) + "\n", "utf8").toString("base64"),
      branch,
      ...(sha ? { sha } : {}),
    }),
    signal: AbortSignal.timeout(20000),
  });

  if (!putRes.ok) {
    const text = await putRes.text().catch(() => "");
    throw new Error(`同步 GitHub history.json 失敗 HTTP ${putRes.status}: ${text.slice(0, 300)}`);
  }
}

async function appendBufferItemsToGitHub({ repo, branch, token, newItems, localBufferPath }) {
  if (!newItems.length) return;
  const apiUrl = `https://api.github.com/repos/${repo}/contents/data/buffer.json`;
  const headers = githubHeaders(token);

  let sha;
  let buffer = loadBuffer(localBufferPath);
  const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, {
    headers,
    signal: AbortSignal.timeout(15000),
  });
  if (getRes.ok) {
    const existing = await getRes.json();
    sha = existing.sha;
    try {
      const decoded = JSON.parse(Buffer.from(existing.content, "base64").toString("utf8"));
      if (Array.isArray(decoded?.items)) {
        buffer = {
          targetSize: decoded.targetSize || BUFFER_TARGET_SIZE,
          items: decoded.items,
        };
      }
    } catch {
      // Keep local buffer if remote malformed
    }
  }

  const updated = {
    targetSize: buffer.targetSize || BUFFER_TARGET_SIZE,
    items: [...buffer.items, ...newItems],
  };
  saveBuffer(localBufferPath, updated);

  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message: `chore: restock ${newItems.length} buffered morning artwork(s) (${updated.items.length}/${updated.targetSize})`,
      content: Buffer.from(JSON.stringify(updated, null, 2) + "\n", "utf8").toString("base64"),
      branch,
      ...(sha ? { sha } : {}),
    }),
    signal: AbortSignal.timeout(20000),
  });

  if (!putRes.ok) {
    const text = await putRes.text().catch(() => "");
    throw new Error(`同步 GitHub buffer.json 失敗 HTTP ${putRes.status}: ${text.slice(0, 300)}`);
  }
  console.log(`📦 已更新雲端假日備用彈藥庫（目前庫存：${updated.items.length}/${updated.targetSize} 張）！`);
}

async function ensureRemoteFileSynced({ repo, branch, token, repoRelPath, commitMessage }) {
  const localFilePath = path.join(ROOT_DIR, ...repoRelPath.split("/"));
  if (!fs.existsSync(localFilePath)) return;

  const localNormalized = fs.readFileSync(localFilePath, "utf8").replace(/\r\n/g, "\n");
  const apiUrl = `https://api.github.com/repos/${repo}/contents/${repoRelPath}`;
  const headers = githubHeaders(token);

  try {
    const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, {
      headers,
      signal: AbortSignal.timeout(15000),
    });
    let sha;
    if (getRes.ok) {
      const existing = await getRes.json();
      sha = existing.sha;
      const remoteNormalized = Buffer.from(existing.content, "base64")
        .toString("utf8")
        .replace(/\r\n/g, "\n");
      if (remoteNormalized.trim() === localNormalized.trim()) {
        return;
      }
      console.log(`🔄 偵測到遠端 ${repoRelPath} 與本機不同步，正在更新至 GitHub...`);
    } else {
      console.log(`🆕 正在新增遠端檔案 ${repoRelPath} 至 GitHub...`);
    }

    const putRes = await fetch(apiUrl, {
      method: "PUT",
      headers,
      body: JSON.stringify({
        message: commitMessage,
        content: Buffer.from(localNormalized, "utf8").toString("base64"),
        branch,
        ...(sha ? { sha } : {}),
      }),
      signal: AbortSignal.timeout(20000),
    });

    if (putRes.ok) {
      console.log(`✅ 已同步遠端 ${repoRelPath}！`);
    } else {
      const errText = await putRes.text().catch(() => "");
      console.warn(
        `⚠️ 無法自動更新遠端 ${repoRelPath} (HTTP ${putRes.status}): ${errText.slice(0, 180)}`
      );
    }
  } catch (err) {
    console.warn(`⚠️ 檢查遠端 ${repoRelPath} 時發生錯誤: ${err.message}`);
  }
}

function resolveTodayImagePath(outputDir) {
  const cliPath = getArgValue("--image");
  if (cliPath && fs.existsSync(cliPath)) return cliPath;

  const defaultCandidates = [
    path.join(outputDir, "today_artwork.jpg"),
    path.join(outputDir, "today_artwork.jpeg"),
    path.join(outputDir, "today_artwork.png"),
  ];
  for (const candidate of defaultCandidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

function resolveBufferImagePath(outputDir, slotIndex) {
  const candidates = [
    path.join(outputDir, `buffer_artwork_${slotIndex}.jpg`),
    path.join(outputDir, `buffer_artwork_${slotIndex}.jpeg`),
    path.join(outputDir, `buffer_artwork_${slotIndex}.png`),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  return null;
}

function loadImageFileObject(filePath) {
  const ext = path.extname(filePath).replace(".", "").toLowerCase() || "jpg";
  const mimeType = ext === "png" ? "image/png" : "image/jpeg";
  const buffer = fs.readFileSync(filePath);
  return {
    base64: buffer.toString("base64"),
    buffer,
    mimeType,
    extension: ext,
  };
}

async function main() {
  const config = getConfig();
  const planPath = path.join(config.outputDir, "today_plan.json");
  if (!fs.existsSync(planPath)) {
    throw new Error(`找不到今日計畫檔 (${planPath})，請先執行 node src/local_plan.js`);
  }

  const plan = JSON.parse(fs.readFileSync(planPath, "utf8"));
  const repo = config.githubRepository || DEFAULT_REPO;
  const branch = config.githubBranch || "main";
  const githubToken = resolveGitHubToken(config);

  const todayImagePath = resolveTodayImagePath(config.outputDir);
  const bufferPlans = Array.isArray(plan.bufferPlans) ? plan.bufferPlans : [];
  const stagedBufferEntries = bufferPlans
    .map((bp) => ({ planItem: bp, filePath: resolveBufferImagePath(config.outputDir, bp.slotIndex) }))
    .filter((entry) => Boolean(entry.filePath));

  if (plan.status === "ready" && !todayImagePath) {
    throw new Error(
      `找不到今日早安圖檔案（請先將圖片存至 ${path.join(config.outputDir, "today_artwork.jpg")}）`
    );
  }
  if (!todayImagePath && stagedBufferEntries.length === 0) {
    throw new Error("找不到可發布的今日早安圖或備用圖庫檔案（output/today_artwork.* 或 output/buffer_artwork_*）。");
  }

  // 1. Publish today's live artwork to GitHub & LINE (when status === "ready")
  if (todayImagePath && plan.style) {
    const imageObj = loadImageFileObject(todayImagePath);
    const filename = `${plan.dateStr}_${plan.style.id}.${imageObj.extension}`;
    console.log(`☁️ 上傳桌機成品圖至 GitHub Public Repo (${repo}/generated/${filename})...`);
    const { originalUrl, previewUrl } = await uploadImage(
      {
        ...config,
        imageHost: "github_raw",
        githubRepository: repo,
        githubBranch: branch,
        githubToken,
      },
      imageObj,
      filename
    );
    console.log(`   圖片網址：${originalUrl}`);

    const captionLines = [];
    if (config.lineSendCaption) {
      if (plan.occasion) {
        captionLines.push(`🏮 ${plan.occasion.nameZh}（${plan.occasion.kindZh}）`);
      }
      captionLines.push(`🎨 ${plan.style.nameZh}｜彩蛋：${plan.carrier.nameZh}`);
    }

    console.log("📲 推播成品早安圖至你的 LINE 帳號...");
    await pushImageToLine({
      channelAccessToken: config.lineChannelAccessToken,
      targetId: config.lineTargetId,
      originalUrl,
      previewUrl,
      captionText: captionLines.join("\n"),
    });
    console.log("🎉 LINE 成品早安圖推播成功！");

    console.log("📝 同步打卡至 GitHub data/history.json（通知 08:45 雲端備援今日已完成）...");
    await syncHistoryRecordToGitHub({
      repo,
      branch,
      token: githubToken,
      localHistoryPath: config.historyPath,
      newRecord: {
        date: plan.dateStr,
        mode: "image",
        source: "desktop_local",
        isWildcard: false,
        medium: plan.style.medium,
        theme: plan.theme,
        styleId: plan.style.id,
        carrierId: plan.carrier.id,
        greetingText: plan.greetingText,
        sceneTitleZh: plan.occasion
          ? `${plan.occasion.nameZh}・${plan.style.nameZh}`
          : plan.style.nameZh,
        imageUrl: originalUrl,
      },
    });

    if (path.basename(todayImagePath).startsWith("today_artwork.")) {
      const archivedPath = path.join(config.outputDir, filename);
      try {
        fs.copyFileSync(todayImagePath, archivedPath);
        fs.unlinkSync(todayImagePath);
      } catch {
        // Ignore cleanup errors
      }
    }
  }

  // 2. Upload any staged evergreen buffer artworks to GitHub buffer pool
  if (stagedBufferEntries.length > 0) {
    const uploadedBufferItems = [];
    for (const { planItem, filePath } of stagedBufferEntries) {
      const imgObj = loadImageFileObject(filePath);
      const stamp = `${Date.now()}_s${planItem.slotIndex}`;
      const bufFilename = `buffer/buf_${stamp}_${planItem.style.id}.${imgObj.extension}`;
      console.log(
        `☁️ 上傳假日備用彈藥庫圖片 [${planItem.slotIndex}]：${planItem.style.nameZh}...`
      );
      const { originalUrl } = await uploadImage(
        {
          ...config,
          imageHost: "github_raw",
          githubRepository: repo,
          githubBranch: branch,
          githubToken,
        },
        imgObj,
        bufFilename
      );

      uploadedBufferItems.push({
        id: `buf_${stamp}_${planItem.style.id}`,
        createdAt: plan.dateStr,
        medium: planItem.style.medium,
        theme: planItem.theme,
        styleId: planItem.style.id,
        styleNameZh: planItem.style.nameZh,
        carrierId: planItem.carrier.id,
        carrierNameZh: planItem.carrier.nameZh,
        greetingText: planItem.greetingText || "早安",
        imageUrl: originalUrl,
      });

      try {
        fs.unlinkSync(filePath);
      } catch {
        // Ignore cleanup errors
      }
    }

    await appendBufferItemsToGitHub({
      repo,
      branch,
      token: githubToken,
      newItems: uploadedBufferItems,
      localBufferPath: config.bufferPath,
    });
  }

  // 3. Keep cloud runner & desktop scripts synced on GitHub
  const syncTargets = [
    ["src/buffer.js", "feat: add evergreen buffer pool module for holiday fallback"],
    ["src/config.js", "feat: add bufferPath to bot config"],
    ["src/context.js", "feat: include Taipei hour and minute in date info"],
    ["src/index.js", "feat: pop buffered artwork at 08:45 when PC is off & block early crons"],
    ["src/local_plan.js", "feat: auto-plan buffer restock when pool is below target"],
    ["src/local_publish.js", "feat: upload staged buffer artworks to GitHub pool"],
  ];
  for (const [relPath, msg] of syncTargets) {
    await ensureRemoteFileSynced({
      repo,
      branch,
      token: githubToken,
      repoRelPath: relPath,
      commitMessage: msg,
    });
  }

  console.log("✅ 全部完成！平日桌機直出、例假日雲端 08:45 自動從備用圖庫代發成品圖。");
}

main().catch((err) => {
  console.error(`❌ 發布失敗：${err.message}`);
  process.exit(1);
});
