import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT_DIR = path.resolve(__dirname, "..");

/**
 * Lightweight .env loader (no external dependency needed, works on Node 20+).
 */
export function loadDotEnv(envPath = path.join(ROOT_DIR, ".env")) {
  if (!fs.existsSync(envPath)) return;
  const raw = fs.readFileSync(envPath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

export function parseCliArgs(argv = process.argv.slice(2)) {
  const flags = {
    dryRun: false,
    skipLine: false,
    skipIfDoneToday: false,
    promptOnly: false,
    imageMode: false,
    wildcard: false,
    styleId: null,
    customText: null,
    dateOverride: null,
    listStyles: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--dry-run") flags.dryRun = true;
    else if (arg === "--skip-line") flags.skipLine = true;
    else if (arg === "--skip-if-done-today") flags.skipIfDoneToday = true;
    else if (arg === "--prompt-only") flags.promptOnly = true;
    else if (arg === "--image-mode") flags.imageMode = true;
    else if (arg === "--wildcard") flags.wildcard = true;
    else if (arg === "--list-styles") flags.listStyles = true;
    else if (arg === "--date" && argv[i + 1]) {
      flags.dateOverride = argv[i + 1];
      i += 1;
    } else if (arg.startsWith("--date=")) {
      flags.dateOverride = arg.slice("--date=".length);
    } else if (arg === "--style" && argv[i + 1]) {
      flags.styleId = argv[i + 1];
      i += 1;
    } else if (arg.startsWith("--style=")) {
      flags.styleId = arg.slice("--style=".length);
    } else if (arg === "--text" && argv[i + 1]) {
      flags.customText = argv[i + 1];
      i += 1;
    } else if (arg.startsWith("--text=")) {
      flags.customText = arg.slice("--text=".length);
    }
  }

  return flags;
}

export function getConfig() {
  loadDotEnv();
  return {
    botMode: (process.env.BOT_MODE || "prompt").toLowerCase(),
    geminiApiKey: process.env.GEMINI_API_KEY || "",
    geminiTextModel: process.env.GEMINI_TEXT_MODEL || "gemini-2.5-flash",
    geminiImageModel: process.env.GEMINI_IMAGE_MODEL || "gemini-2.5-flash-image",
    vlmQcEnabled: (process.env.VLM_QC_ENABLED || "true").toLowerCase() !== "false",
    maxRetries: Math.max(0, Number.parseInt(process.env.MAX_RETRIES || "2", 10) || 2),

    lineChannelAccessToken: process.env.LINE_CHANNEL_ACCESS_TOKEN || "",
    lineTargetId: process.env.LINE_TARGET_ID || "",
    lineSendCaption: (process.env.LINE_SEND_CAPTION || "false").toLowerCase() === "true",

    imageHost: (process.env.IMAGE_HOST || "imgbb").toLowerCase(),
    imgbbApiKey: process.env.IMGBB_API_KEY || "",
    cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME || "",
    cloudinaryUploadPreset: process.env.CLOUDINARY_UPLOAD_PRESET || "",
    githubRepository: process.env.GITHUB_REPOSITORY || "",
    githubBranch: process.env.GITHUB_BRANCH || "main",
    githubToken: process.env.GITHUB_TOKEN || "",

    weatherCity: process.env.WEATHER_CITY || "台北",
    weatherLat: Number.parseFloat(process.env.WEATHER_LAT || "25.0330"),
    weatherLon: Number.parseFloat(process.env.WEATHER_LON || "121.5654"),
    greetingMode: (process.env.GREETING_MODE || "simple").toLowerCase(),
    wildcardEnabled: (process.env.WILDCARD_ENABLED || "true").toLowerCase() !== "false",

    historyPath: path.join(ROOT_DIR, "data", "history.json"),
    bufferPath: path.join(ROOT_DIR, "data", "buffer.json"),
    outputDir: path.join(ROOT_DIR, "output"),
  };
}
