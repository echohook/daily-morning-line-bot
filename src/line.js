import { fileURLToPath } from "node:url";
import { getConfig } from "./config.js";

const LINE_PUSH_ENDPOINT = "https://api.line.me/v2/bot/message/push";

export function buildLinePushPayload({ targetId, originalUrl, previewUrl, captionText = "" }) {
  const messages = [
    {
      type: "image",
      originalContentUrl: originalUrl,
      previewImageUrl: previewUrl || originalUrl,
    },
  ];
  if (captionText && captionText.trim()) {
    messages.push({
      type: "text",
      text: captionText.trim(),
    });
  }
  return { to: targetId, messages };
}

export async function pushMessagesToLine(channelAccessToken, payload) {
  if (!channelAccessToken) {
    throw new Error("缺少 LINE_CHANNEL_ACCESS_TOKEN，請檢查 .env 或 GitHub Secrets。");
  }
  if (!payload?.to) {
    throw new Error("缺少 LINE_TARGET_ID（你的 LINE User ID 或群組 ID），請檢查 .env 或 GitHub Secrets。");
  }

  const res = await fetch(LINE_PUSH_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${channelAccessToken}`,
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(20000),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`LINE Messaging API 推播失敗 HTTP ${res.status}: ${errText.slice(0, 400)}`);
  }
  return res.json().catch(() => ({}));
}

export function buildPromptPushPayload({
  targetId,
  dateInfo,
  weather,
  style,
  carrier,
  occasion = null,
  brief,
}) {
  const weatherLine = `${weather.city} ${weather.weatherZh}${
    weather.tempC !== null ? ` ${weather.tempC}°C` : ""
  }`;
  const headerLines = [
    `☀️ ${dateInfo.dateStr}（${dateInfo.weekdayZh}）今日早安圖靈感`,
  ];
  if (occasion) {
    headerLines.push(`🏮 特別日子：${occasion.nameZh}（${occasion.kindZh}）`);
  }
  headerLines.push(
    `🎨 風格：${style.nameZh}【${style.mediumZh}】`,
    `🔍 彩蛋：${carrier.nameZh}`,
    `🌤️ 天氣：${weatherLine}`,
    "",
    "👇 直接長按複製「下一則訊息」貼進 Gemini Pro App 就能生圖！"
  );

  const headerMsg = headerLines.join("\n");
  const copyablePrompt = `請幫我生成一張 9:16 手機直式全螢幕圖片（不要加任何浮動標題字）：\n\n${brief.imagePrompt}`;

  return {
    to: targetId,
    messages: [
      { type: "text", text: headerMsg },
      { type: "text", text: copyablePrompt },
    ],
  };
}

export async function pushPromptToLine({
  channelAccessToken,
  targetId,
  dateInfo,
  weather,
  style,
  carrier,
  occasion = null,
  brief,
}) {
  const payload = buildPromptPushPayload({
    targetId,
    dateInfo,
    weather,
    style,
    carrier,
    occasion,
    brief,
  });
  return pushMessagesToLine(channelAccessToken, payload);
}

export async function pushImageToLine({
  channelAccessToken,
  targetId,
  originalUrl,
  previewUrl,
  captionText = "",
}) {
  const payload = buildLinePushPayload({ targetId, originalUrl, previewUrl, captionText });
  return pushMessagesToLine(channelAccessToken, payload);
}

// Allow running `npm run test-line` to verify LINE token & user ID in 5 seconds.
const isDirectRun =
  process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];

if (isDirectRun && process.argv.includes("--test")) {
  const config = getConfig();
  pushMessagesToLine(config.lineChannelAccessToken, {
    to: config.lineTargetId,
    messages: [
      {
        type: "text",
        text: "☀️ 晨間早安圖機器人連線測試成功！明天早上見。",
      },
    ],
  })
    .then(() => {
      console.log("✅ LINE 連線測試成功！請打開手機 LINE 確認是否收到測試訊息。");
    })
    .catch((err) => {
      console.error(`❌ LINE 測試失敗：${err.message}`);
      process.exit(1);
    });
}
