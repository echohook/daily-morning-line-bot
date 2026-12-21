import fs from "node:fs";
import path from "node:path";
import { selectStyleAndCarrier } from "./styles.js";
import { ANTI_AI_AND_COMIC_GUARDRAIL, PROHIBITED_ANIMALS_GUARDRAIL } from "./gemini.js";

export const BUFFER_TARGET_SIZE = 5;

export function loadBuffer(bufferPath) {
  try {
    if (!fs.existsSync(bufferPath)) {
      return { targetSize: BUFFER_TARGET_SIZE, items: [] };
    }
    const parsed = JSON.parse(fs.readFileSync(bufferPath, "utf8"));
    if (Array.isArray(parsed?.items)) {
      return {
        targetSize: parsed.targetSize || BUFFER_TARGET_SIZE,
        items: parsed.items,
      };
    }
  } catch {
    // Return empty buffer if missing or malformed
  }
  return { targetSize: BUFFER_TARGET_SIZE, items: [] };
}

export function saveBuffer(bufferPath, bufferData) {
  const dir = path.dirname(bufferPath);
  fs.mkdirSync(dir, { recursive: true });
  const normalized = {
    targetSize: bufferData?.targetSize || BUFFER_TARGET_SIZE,
    items: Array.isArray(bufferData?.items) ? bufferData.items : [],
  };
  fs.writeFileSync(bufferPath, JSON.stringify(normalized, null, 2) + "\n", "utf8");
}

/**
 * Build a weekday-agnostic ("evergreen") morning image prompt so a buffered artwork
 * feels completely natural whether popped on a Saturday, Sunday, national holiday, or leave day.
 */
export function buildEvergreenBufferPrompt({
  style,
  carrier,
  sceneSeed,
  season = "winter",
  greetingText = "早安",
}) {
  return [
    "Create a vertical 9:16 mobile-portrait artwork (aspect ratio 9:16, tall full-screen phone composition) designed as a refined, modern morning greeting with subtle deadpan visual humor for adults aged 30+.",
    "",
    `ART STYLE: ${style.artDirection}`,
    `SCENE: ${sceneSeed}. Atmospheric morning context: crisp golden morning sunlight, ${season} season, deadpan high-craft visual contrast and wry everyday morning charm.`,
    "",
    "DIEGETIC TEXT REQUIREMENT (CRITICAL):",
    "- Do NOT place any floating title, top header, poster banner, border text, speech bubble banner, or watermark anywhere on the image.",
    `- The ONLY text in the entire image must be the exact Traditional Chinese characters 「${greetingText}」.`,
    `- Physical text placement: 「${greetingText}」 is ${carrier.promptInstruction}.`,
    `- Expressive typography variety: Do NOT default to stiff, generic computer Ming/Songti (細明體/新細明體) system fonts! Render 「${greetingText}」 with handcrafted, characterful Traditional Chinese lettering that authentically matches the carrier and art style (such as expressive fountain-pen handwriting, fluid Chinese brush calligraphy, retro Taiwanese hand-painted signboard script, artisan chalk lettering, or warm rounded craft lettering).`,
    `- The characters 「${greetingText}」 must strictly follow the physical perspective, material texture, lighting, and shadow of that object while remaining 100% accurate in Traditional Chinese strokes and effortlessly readable.`,
    "",
    "ANTI-CLICHÉ & CONTENT GUARDRAILS:",
    `- ${PROHIBITED_ANIMALS_GUARDRAIL}`,
    `- ${ANTI_AI_AND_COMIC_GUARDRAIL}`,
    "- Strictly NO cliché scenic sunrise/lotus/flower-field greeting card backgrounds.",
    "- Strictly NO glowing neon bevel text, NO motivational quote overlays.",
    "- Avoid sterile stock-photo still-lifes; let the scene carry an unmistakable deadpan visual twist (in scale, setting, behavior, or material logic) while keeping authentic unpolished photography, museum fine-art patina, or real handmade physical craft.",
  ].join("\n");
}

/**
 * Plan `count` non-repeating buffer artworks, avoiding mediums/themes/carriers from both
 * recent sent history AND items already queued in the buffer (plus any today's active plan).
 */
export function planBufferTopUps({
  history,
  buffer,
  extraRecentRecords = [],
  season = "winter",
  count = 1,
}) {
  const virtualRecords = [
    ...(history?.records || []),
    ...(buffer?.items || []).map((item) => ({
      medium: item.medium,
      theme: item.theme,
      styleId: item.styleId,
      carrierId: item.carrierId,
    })),
    ...extraRecentRecords,
  ];

  const plans = [];
  for (let i = 0; i < count; i += 1) {
    const { style, carrier, sceneSeed, theme } = selectStyleAndCarrier({
      records: virtualRecords,
    });
    const greetingText = "早安";
    const slotIndex = i + 1;
    const imagePrompt = buildEvergreenBufferPrompt({
      style,
      carrier,
      sceneSeed,
      season,
      greetingText,
    });

    plans.push({
      slotIndex,
      stagedFileName: `buffer_artwork_${slotIndex}.jpg`,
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
      theme,
      greetingText,
      imagePrompt,
    });

    virtualRecords.push({
      medium: style.medium,
      theme,
      styleId: style.id,
      carrierId: carrier.id,
    });
  }

  return plans;
}
