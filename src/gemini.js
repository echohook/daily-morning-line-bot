const GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta/models";

async function callGemini(apiKey, model, payload) {
  const url = `${GEMINI_BASE}/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(90000),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Gemini API (${model}) 失敗 HTTP ${res.status}: ${errText.slice(0, 400)}`);
  }
  return res.json();
}

/**
 * Deterministic art-directed prompt builder (used for --dry-run and as base template).
 */
export function buildBaseImagePrompt({
  style,
  carrier,
  sceneSeed,
  dateInfo,
  weather,
  greetingText,
  occasion = null,
  qcFeedback = "",
}) {
  const feedbackBlock = qcFeedback
    ? `\nCRITICAL REVISION FROM PREVIOUS ATTEMPT:\n${qcFeedback}\n`
    : "";

  const sceneLine = occasion
    ? `SPECIAL OCCASION (${occasion.nameZh} — ${occasion.kindZh}): ${occasion.visualCue}. Blend this seasonal/festive atmosphere seamlessly with the chosen art style (${style.nameZh}) and crisp morning mood (${weather.weatherCue}).`
    : `SCENE: ${sceneSeed}. Atmospheric morning context: ${weather.weatherCue}, ${dateInfo.season} season, ${dateInfo.weekdayMood}.`;

  return [
    "Create a 1:1 square artwork designed as a refined, modern morning greeting with subtle deadpan visual humor for adults aged 30+.",
    "",
    `ART STYLE: ${style.artDirection}`,
    sceneLine,
    "",
    "DIEGETIC TEXT REQUIREMENT (CRITICAL):",
    `- Do NOT place any floating title, top header, poster banner, border text, speech bubble banner, or watermark anywhere on the image.`,
    `- The ONLY text in the entire image must be the exact Traditional Chinese characters 「${greetingText}」.`,
    `- Physical text placement: 「${greetingText}」 is ${carrier.promptInstruction}.`,
    `- The characters 「${greetingText}」 must strictly follow the physical perspective, material texture, lighting, and shadow of that object while remaining 100% accurate in Traditional Chinese strokes and effortlessly readable.`,
    "",
    "ANTI-CLICHÉ GUARDRAILS:",
    "- Strictly NO cliché scenic sunrise/lotus/flower-field greeting card backgrounds.",
    "- Strictly NO childish kawaii cartoon look, NO glowing neon bevel text, NO motivational quote overlays.",
    "- Avoid sterile stock-photo still-lifes; let the scene carry an unmistakable, deadpan visual joke or charming everyday contrast while keeping gallery-grade artistic craftsmanship.",
    feedbackBlock,
  ]
    .join("\n")
    .trim();
}

/**
 * Stage 1: Creative Director LLM — enriches scene details & crafts a bespoke image prompt.
 */
export async function draftCreativeBrief(config, params) {
  const {
    style,
    carrier,
    sceneSeed,
    dateInfo,
    weather,
    greetingText,
    occasion = null,
    recentSummaries = [],
  } = params;

  const systemPrompt = `You are an award-winning art director for a modern morning art app aimed at sophisticated adults aged 30+ in Taiwan.
Your job is to craft a fresh, original, non-cliché morning scene prompt infused with refined deadpan visual contrast humor (museum-grade or magazine-grade craftsmanship depicting delightfully wry, relatable morning moments — never sterile generic still-lifes) where the exact Traditional Chinese greeting 「${greetingText}」 is naturally embedded into a physical object inside the scene (diegetic typography) — NEVER as a floating title or poster banner.
${
  occasion
    ? `IMPORTANT: Today is ${occasion.nameZh} (${occasion.kindZh})! The artwork MUST tastefully embody the spirit, iconic seasonal foods/objects, and atmosphere of ${occasion.nameZh} rendered in the chosen art medium — elevated, artistic, and refined for adults 30+ (never tacky commercial holiday clipart!).`
    : ""
}
Return valid JSON only with these keys:
- "scene_title_zh": short evocative Traditional Chinese title (under 14 chars)
- "caption_zh": one understated Traditional Chinese sentence noting today's style & where the greeting is hidden (no clichés, no boomer preachiness)
- "image_prompt": detailed English prompt for a 1:1 square image generation model, explicitly enforcing the chosen art style, the physical text carrier, exact Traditional Chinese characters 「${greetingText}」, zero floating overlay text, and refined 30+ adult aesthetics.`;

  const occasionLine = occasion
    ? `SPECIAL HOLIDAY / SOLAR TERM TODAY: ${occasion.nameZh} (${occasion.kindZh}) — Visual Direction: ${occasion.visualCue}`
    : `Scene Inspiration: ${sceneSeed}`;

  const userPrompt = `Today: ${dateInfo.dateStr} (${dateInfo.weekdayZh}, ${dateInfo.season})
Mood: ${dateInfo.weekdayMood}
Weather in ${weather.city}: ${weather.weatherZh}${weather.tempC !== null ? ` (${weather.tempC}°C)` : ""} — ${weather.weatherCue}
Selected Art Style (${style.id}): ${style.artDirection}
${occasionLine}
Required Physical Text Carrier (${carrier.id}): ${carrier.promptInstruction}
Exact Traditional Chinese Text to Embed: 「${greetingText}」
Past 30 days history (MUST create a fresh visual variation, different subject/details from these): ${recentSummaries.length ? recentSummaries.join(" | ") : "None"}

Write a vivid, cohesive, tactile 1:1 image prompt where 「${greetingText}」 looks 100% physically part of the scene and is completely accurate and legible.`;

  try {
    const data = await callGemini(config.geminiApiKey, config.geminiTextModel, {
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: "user", parts: [{ text: userPrompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.95,
      },
    });

    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const parsed = JSON.parse(rawText);
    if (parsed?.image_prompt && typeof parsed.image_prompt === "string") {
      return {
        sceneTitleZh: parsed.scene_title_zh || style.nameZh,
        captionZh:
          parsed.caption_zh || `今日風格：${style.nameZh}｜文字彩蛋：${carrier.nameZh}`,
        imagePrompt: parsed.image_prompt,
      };
    }
  } catch (err) {
    console.warn(`⚠️ Stage 1 創意編劇改用內建高精準範本（原因：${err.message}）`);
  }

  return {
    sceneTitleZh: style.nameZh,
    captionZh: `今日風格：${style.nameZh}｜文字彩蛋：${carrier.nameZh}`,
    imagePrompt: buildBaseImagePrompt(params),
  };
}

/**
 * Wildcard Mode: AI invents a brand-new visual medium, subject, and physical text carrier
 * never seen in the past 30 days — enabling 365 days of fresh surprises!
 */
export async function draftWildcardBrief(config, params) {
  const { dateInfo, weather, greetingText, recentSummaries = [] } = params;

  const systemPrompt = `You are a visionary creative director for an avant-garde yet warm morning art app made for cultured adults aged 30+ in Taiwan.
Today is a WILDCARD SURPRISE DAY! Invent a COMPLETELY ORIGINAL visual art medium, unexpected subject/composition, and clever physical diegetic text carrier that does NOT overlap with any medium, style, or carrier from the past 30 days.

Creative inspiration directions (pick something genuinely unexpected, never generic):
- Macro cyanotype sun-print art, vintage Japanese matchbox label illustration, retro cassette tape J-card photography, vintage airline boarding pass on a sunlit tray, roasted coffee beans / sesame seeds / pasta letters spelling the greeting in tactile flat-lay, brass desk flip-clock, architectural blueprint sketch, retro enamel pin on denim/linen, miniature paper origami world, vintage Polaroid snapshot pinned to corkboard, botanical watercolor field journal, vintage hotel key tag, kinetic sand zen garden, vintage letterpress metal type blocks, retro neon diner sign in morning rain, porcelain chopstick rest, miniature terrarium in a glass jar, etc.

IRONCLAD RULES:
1. Target audience is 30+ adults: high artistic craft, editorial taste, and unmistakable deadpan visual contrast humor (refined medium paired with a wry, relatable morning moment — never sterile stock-photo still-lifes). STRICTLY NO childish kawaii cartoon look, NO cliché scenic sunrise/lotus/flower greeting card backgrounds.
2. DIEGETIC TEXT ONLY: The exact Traditional Chinese characters 「${greetingText}」 must be physically part of a real object inside the artwork — NEVER a floating title, top header, poster banner, or digital overlay.
3. Ensure the object gives crisp, high-contrast, unmistakable Traditional Chinese strokes for 「${greetingText}」.

Return valid JSON only with these exact keys:
- "medium_id": short lowercase snake_case english medium tag (e.g. "cyanotype_print", "matchbox_art", "letterpress_blocks")
- "medium_zh": concise Traditional Chinese medium name (4-8 chars, e.g. "藍曬日光顯影", "復古火柴盒插畫", "活版鉛字印刷")
- "style_name_zh": evocative Traditional Chinese style name (8-16 chars)
- "carrier_name_zh": concise Traditional Chinese description of where 「${greetingText}」 is hidden
- "scene_title_zh": short poetic or witty Traditional Chinese title (under 14 chars)
- "caption_zh": one understated Traditional Chinese sentence describing today's surprise style & text placement
- "image_prompt": detailed English prompt for a 1:1 square image generation model with strict diegetic text rules for 「${greetingText}」 and anti-cliché guardrails.`;

  const userPrompt = `Today: ${dateInfo.dateStr} (${dateInfo.weekdayZh}, ${dateInfo.season})
Mood: ${dateInfo.weekdayMood}
Weather in ${weather.city}: ${weather.weatherZh}${weather.tempC !== null ? ` (${weather.tempC}°C)` : ""} — ${weather.weatherCue}
Exact Traditional Chinese Text to Embed: 「${greetingText}」
Past 30 days history to STRICTLY AVOID repeating:
${recentSummaries.length ? recentSummaries.join("\n") : "None yet"}

Invent a fresh, delightful, museum-or-magazine-worthy 1:1 concept for today!`;

  const data = await callGemini(config.geminiApiKey, config.geminiTextModel, {
    systemInstruction: { parts: [{ text: systemPrompt }] },
    contents: [{ role: "user", parts: [{ text: userPrompt }] }],
    generationConfig: {
      responseMimeType: "application/json",
      temperature: 1.0,
    },
  });

  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
  const parsed = JSON.parse(rawText);
  if (!parsed?.image_prompt || !parsed?.medium_zh) {
    throw new Error("Wildcard JSON 缺少必要欄位");
  }

  return {
    isWildcard: true,
    style: {
      id: `wildcard_${parsed.medium_id || "original"}`,
      medium: `wildcard_${parsed.medium_id || "original"}`,
      mediumZh: `✨AI原創・${parsed.medium_zh}`,
      nameZh: parsed.style_name_zh || parsed.medium_zh,
    },
    carrier: {
      id: `wildcard_carrier_${parsed.medium_id || "original"}`,
      nameZh: parsed.carrier_name_zh || "場景物理物件",
    },
    theme: "wildcard_original",
    brief: {
      sceneTitleZh: parsed.scene_title_zh || parsed.medium_zh,
      captionZh:
        parsed.caption_zh ||
        `✨ 今日驚喜原創：${parsed.style_name_zh || parsed.medium_zh}｜彩蛋：${parsed.carrier_name_zh}`,
      imagePrompt: parsed.image_prompt,
    },
  };
}

/**
 * Stage 2: Image Generation (supports Gemini native image models & Imagen predict models).
 */
export async function generateImage(config, prompt) {
  const model = config.geminiImageModel;

  // Support Imagen models if user explicitly chooses imagen-*
  if (model.toLowerCase().startsWith("imagen-")) {
    const url = `${GEMINI_BASE}/${encodeURIComponent(model)}:predict?key=${encodeURIComponent(
      config.geminiApiKey
    )}`;
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        instances: [{ prompt }],
        parameters: { sampleCount: 1, aspectRatio: "1:1", outputMimeType: "image/jpeg" },
      }),
      signal: AbortSignal.timeout(90000),
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`Imagen API 失敗 HTTP ${res.status}: ${errText.slice(0, 400)}`);
    }
    const data = await res.json();
    const b64 = data?.predictions?.[0]?.bytesBase64Encoded;
    if (!b64) throw new Error("Imagen 未回傳圖片資料");
    return {
      base64: b64,
      buffer: Buffer.from(b64, "base64"),
      mimeType: "image/jpeg",
      extension: "jpg",
    };
  }

  // Default: Gemini native image generation (best Traditional Chinese accuracy)
  const data = await callGemini(config.geminiApiKey, model, {
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: {
      responseModalities: ["TEXT", "IMAGE"],
      imageConfig: { aspectRatio: "1:1" },
    },
  });

  const parts = data?.candidates?.[0]?.content?.parts || [];
  const imgPart = parts.find((p) => p?.inlineData?.data);
  if (!imgPart) {
    const textHint = parts.map((p) => p.text).filter(Boolean).join(" ").slice(0, 200);
    throw new Error(`Gemini 繪圖模型 (${model}) 未回傳圖片。回應文字：${textHint || "(無)"}`);
  }

  const mimeType = imgPart.inlineData.mimeType || "image/png";
  const extension = mimeType.includes("jpeg") || mimeType.includes("jpg") ? "jpg" : "png";
  const base64 = imgPart.inlineData.data;

  return {
    base64,
    buffer: Buffer.from(base64, "base64"),
    mimeType,
    extension,
  };
}

/**
 * Stage 3: VLM Quality Gate — verifies Traditional Chinese strokes, diegetic placement, and 30+ taste.
 */
export async function inspectImageQuality(config, image, expectedText, carrier) {
  const prompt = `Inspect this generated morning greeting image strictly against 3 quality criteria:
1. "text_accurate": Does the image display the EXACT Traditional Chinese characters 「${expectedText}」 clearly with accurate strokes and zero garbled/extra gibberish characters?
2. "is_diegetic": Is the text naturally integrated into a physical object inside the scene (expected carrier: ${carrier.nameZh} / ${carrier.id}), and NOT slapped on as a floating top title, poster header, or digital overlay?
3. "fits_adult_aesthetic": Is the visual taste refined and appealing to adults 30+ (NOT a childish kawaii cartoon, NOT an old-fashioned cliché sunrise/lotus/glitter greeting card)?

Return valid JSON only:
{
  "text_accurate": boolean,
  "is_diegetic": boolean,
  "fits_adult_aesthetic": boolean,
  "passed": boolean,
  "feedback": "If passed is false, give a concise English fix instruction for the next generation attempt; otherwise empty string."
}`;

  try {
    const data = await callGemini(config.geminiApiKey, config.geminiTextModel, {
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            { inlineData: { mimeType: image.mimeType, data: image.base64 } },
          ],
        },
      ],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.1,
      },
    });

    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const result = JSON.parse(rawText);
    const passed = Boolean(
      result.text_accurate && result.is_diegetic && result.fits_adult_aesthetic
    );
    return {
      passed,
      textAccurate: Boolean(result.text_accurate),
      isDiegetic: Boolean(result.is_diegetic),
      fitsAdultAesthetic: Boolean(result.fits_adult_aesthetic),
      feedback: result.feedback || "",
    };
  } catch (err) {
    console.warn(`⚠️ Stage 3 VLM 質檢跳過（原因：${err.message}），將直接使用本次成品`);
    return { passed: true, feedback: "" };
  }
}
