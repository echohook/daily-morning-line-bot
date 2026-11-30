import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { getConfig } from "./config.js";
import { loadHistory, saveHistory } from "./styles.js";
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

async function syncHistoryRecordToGitHub({ repo, branch, token, newRecord, localHistoryPath }) {
  const apiUrl = `https://api.github.com/repos/${repo}/contents/data/history.json`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
    "X-GitHub-Api-Version": "2022-11-28",
  };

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

async function main() {
  const imagePath = getArgValue("--image");
  if (!imagePath || !fs.existsSync(imagePath)) {
    throw new Error("請提供有效的圖片路徑：node src/local_publish.js --image <圖片路徑>");
  }

  const config = getConfig();
  const planPath = path.join(config.outputDir, "today_plan.json");
  if (!fs.existsSync(planPath)) {
    throw new Error(`找不到今日計畫檔 (${planPath})，請先執行 node src/local_plan.js`);
  }

  const plan = JSON.parse(fs.readFileSync(planPath, "utf8"));
  const repo = config.githubRepository || DEFAULT_REPO;
  const branch = config.githubBranch || "main";
  const githubToken = resolveGitHubToken(config);

  const ext = path.extname(imagePath).replace(".", "").toLowerCase() || "jpg";
  const mimeType = ext === "png" ? "image/png" : "image/jpeg";
  const buffer = fs.readFileSync(imagePath);
  const imageObj = {
    base64: buffer.toString("base64"),
    buffer,
    mimeType,
    extension: ext,
  };

  const filename = `${plan.dateStr}_${plan.style.id}.${ext}`;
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
      sceneTitleZh: plan.occasion ? `${plan.occasion.nameZh}・${plan.style.nameZh}` : plan.style.nameZh,
      imageUrl: originalUrl,
    },
  });
  console.log("✅ 全部完成！08:45 雲端備援將會偵測到今日紀錄並自動略過。");
}

main().catch((err) => {
  console.error(`❌ 發布失敗：${err.message}`);
  process.exit(1);
});
