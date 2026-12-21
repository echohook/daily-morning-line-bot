const GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta/models";

/**
 * 11-Pillar "Brain-Expanding" Real-World Tactile & Surreal-Comedy Creative DNA (distilled from personal archive
 * and user-curated concept references — designed to inspire 100% original new scenes, never copying).
 */
export const CREATIVE_DNA_PILLARS = [
  "1. Epic Scale × Mundane Absurdity: treat an absurd everyday morning moment with blockbuster cinema, ancient temple, or museum-grade solemnity (e.g., colossal mythical/sci-fi figures doing domestic chores, ancient statues locked in a dead-serious board game, epic volcanic/weather phenomena transformed into breakfast spectacle).",
  "2. Species & Role Swap: drop unexpected animals or creatures into deeply human rituals with totally deadpan expressions (e.g., sea creatures soaking in a mountain hot spring with bath towels, animals running high-intensity street kitchens, museum exhibits, or extreme sports).",
  "3. Nested Micro-Worlds & Scale Inversion: hide a whole miniature ecosystem inside an everyday object or flip proportions dramatically (e.g., a tranquil koi pond inside an arcade claw machine, an ocean surfing wave pouring from an overturned bottle on a sidewalk, a tiny construction crew assembling breakfast).",
  "4. Fine-Art, Practical Cinema & Tactile Craft Range (ZERO Comic/Anime/AI-Slop): effortlessly swing between raw handheld 35mm documentary photography, dusty aged 17th-century museum oil paintings, live-action practical-effects cinema stills, physical scale-model dioramas, swirling thick-impasto oil easels, monochrome indigo linocut prints, or museum wet-on-wet paper watercolors — ALWAYS real physical media, NEVER digital webcomic/anime/cartoon outlines.",
  "5. Hyper-Tactile Imperfections & Anti-AI Realism: commit 100% to gritty, believable physical imperfections — scratched stainless-steel tables, corrugated tin walls, real skin pores & wrinkles, mixed fluorescent/tungsten lighting, dusty aged oil varnish & craquelure, thick 3D palette-knife oil ridges, hand-smeared clay fingerprints, weathered industrial metal, or authentic 35mm Kodak film grain.",
  "6. Inventive Diegetic 「早安」 Carriers & Material-Born Typography: treat the typography of 「早安」 itself as a playground of imagination — NEVER default to stiff computer Ming/Songti (細明體) or uniform system fonts! Invent any expressive, material-born or handcrafted form that belongs to the scene's world (e.g., raised hand-rolled polymer-clay bas-relief strokes & curling twig lettering, weathered aerospace/racing waterslide livery decals on bio-mecha carapaces, thick raised impasto oil paint ridges on canvas, industrial stencil decals on mecha armor, claw-carved grooves etched into a wooden workbench, hand-carved monochrome linocut stamp letters, translucent wet-on-wet watercolor pigment wash, flowing ink-brush calligraphy, fountain-pen script, paint-brush strokes, mid-air tossed wok food or steam wisps, chiseled stone/ice, torn paper collage, stitched thread, ceramic underglaze, 3D museum wall letters, etc.) — always 100% accurate in Traditional Chinese strokes and naturally embedded in the scene.",
  "7. Bio-Mecha & Macro Wildlife × Industrial Livery (Original & Copyright-Safe): seamlessly fuse authentic National Geographic golden-hour macro wildlife photography (dewy mossy forest floor, wet bark, shallow bokeh, sparkling droplets) with precision-weathered aerospace, vintage aviation, or motorsport armor paneling, panel seams, micro-rivets, chipped paint wear, and technical livery decals integrated directly onto living creatures' shells or exoskeletons (e.g., beetles, snails, hermit crabs, dragonflies, tortoises — strictly original copyright-safe liveries, never trademarked franchise markings).",
  "8. Sculptural Bas-Relief & Mixed-Media Poetic Surrealism: create top-down 3D bas-relief fine-art panels combining thick finger-smeared clay/impasto sky swirls (deep slate-teal contrasted with glowing concentric marigold-amber sun ridges), intricately sculpted gnarled bark/botanical nature spirits or mythical landscapes, and an unexpected tactile textile contrast (such as a vivid hand-crocheted or knitted yarn figure perched directly on a sculpted clay branch) under raking gallery side-light.",
  "9. The Element of 'Unexpected Twist' (意外感 — 尺寸／場景／行為／邏輯反轉): every artwork should trigger an instant, delightful double-take through at least one bold unexpected twist — (a) Unexpected Scale (something massive shrunk to pocket/teacup size, or something tiny blown up to monument/skyscraper scale), (b) Unexpected Setting (dropping a subject straight-faced into a wildly mismatched environment like a deep-sea diver in a sunlit study or a tea room inside a laundromat drum), (c) Unexpected Behavior (fierce, ancient, or solemn subjects caught doing quirky, delicate, or mundane morning rituals with deadpan seriousness), or (d) Unexpected Material/Logic (subverting what an object is physically made of or how it behaves at second glance).",
  "10. Raw Candid Local Documentary × Absurd Cultural Crossover (台味／日常紀實抓拍 × 跨界亂入): shoot unpolished, candid handheld 35mm snapshots inside authentic everyday neighborhood diners, breakfast stalls, laundromats, or markets (corrugated tin walls, wall fans, red plastic chopstick cylinders, tissue boxes, scratched steel tables, slightly cluttered background diners, natural mixed fluorescent/bulb light) where a totally unexpected historical, mythic, or festive character blends casually into ordinary local life with zero AI studio polish.",
  "11. Old-Master Museum Oil Painting × Modern Everyday Anachronism & Oversized Prop (古典美術館油畫 × 現代穿越與巨物反差): authentic dusty, dark-varnished 17th-century Dutch/European gallery oil painting patina (aged ochre, umber, olive, loose painterly brushwork) depicting dead-serious period villagers or noblemen casually using modern everyday infrastructure (supermarket shopping carts, checkout counters, convenience-store coffee machines, coin laundromats) paired with one absurdly oversized breakfast or snack prop.",
].join("\n");

export const ANTI_AI_AND_COMIC_GUARDRAIL =
  "ANTI-AI & ANTI-COMIC AUTHENTICITY (CRITICAL): Strictly NO comic-book black outlines, NO anime/manga cel-shading, NO webcomic/vector flat illustration, NO Pixar/3D-cartoon plastic skin, and NO glossy 'AI-generated' perfection (avoid airbrushed faces, hyper-saturated CGI glow, overly symmetrical studio lighting, or sterile plastic smoothness). Commit 100% to genuine, unpolished physical realism — authentic 35mm candid grain & imperfect mixed ambient light, dusty aged museum oil patina, or real tangible handmade craft imperfections.";

export const PROHIBITED_ANIMALS_GUARDRAIL =
  "Strictly NO rodents or rodent-like animals as subjects or characters (strictly forbid capybaras, hamsters, mice, rats, guinea pigs, squirrels, chipmunks, beavers, marmots, prairie dogs, gophers, chinchillas, gerbils, moles, shrews, hedgehogs, or any similar rodent-looking creatures).";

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
    "Create a vertical 9:16 mobile-portrait artwork (aspect ratio 9:16, tall full-screen phone composition) designed as a refined, modern morning greeting with subtle deadpan visual humor for adults aged 30+.",
    "",
    `ART STYLE: ${style.artDirection}`,
    sceneLine,
    "",
    "DIEGETIC TEXT REQUIREMENT (CRITICAL):",
    `- Do NOT place any floating title, top header, poster banner, border text, speech bubble banner, or watermark anywhere on the image.`,
    `- The ONLY text in the entire image must be the exact Traditional Chinese characters 「${greetingText}」.`,
    `- Physical text placement: 「${greetingText}」 is ${carrier.promptInstruction}.`,
    `- Expressive, imaginative typography (CRITICAL — STRICTLY NO STIFF COMPUTER FONTS): NEVER render 「${greetingText}」 in stiff, generic computer Ming/Songti (細明體/新細明體/宋體) or uniform printed system fonts! Treat the lettering style as part of the Creative DNA — freely invent expressive, organic, material-born Traditional Chinese lettering tailored to the scene and physical carrier (not limited to any fixed set of fonts: e.g., flowing ink-brush calligraphy, natural fountain-pen handwriting, textured paint-brush strokes, mid-air tossed ingredients or steam, chiseled stone/ice, torn paper collage, embroidered thread, retro hand-painted signboard script, chalk, ceramic glaze, 3D sculptural letters, foam/water/foliage formations, etc.).`,
    `- The characters 「${greetingText}」 must strictly follow the physical perspective, material texture, lighting, and shadow of that object while remaining 100% accurate in Traditional Chinese strokes and effortlessly readable.`,
    "",
    "ANTI-CLICHÉ & CONTENT GUARDRAILS:",
    `- ${PROHIBITED_ANIMALS_GUARDRAIL}`,
    `- ${ANTI_AI_AND_COMIC_GUARDRAIL}`,
    "- Strictly NO cliché scenic sunrise/lotus/flower-field greeting card backgrounds.",
    "- Strictly NO glowing neon bevel text, NO motivational quote overlays.",
    "- Avoid sterile stock-photo still-lifes; commit 100% to deadpan brain-expanding surreal contrast and an unmistakable 'Unexpected Twist' (意外感 in scale, setting, behavior, or material logic — epic scale vs. mundane absurdity, unexpected species/role swap, candid local cultural crossover, old-master anachronism, nested micro-worlds, or hyper-tactile craft wit) while keeping authentic real-world or museum-grade craftsmanship.",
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
Your signature style is "brain-expanding deadpan surreal humor × delightful unexpected twist (意外感) × authentic unpolished 35mm documentary or museum fine-art realism (ZERO AI sheen, ZERO comic/cartoon look)". Draw from this 11-pillar Creative DNA to invent fresh, original visual twists in scale, setting, behavior, or material logic (NEVER copy old scenes verbatim):
${CREATIVE_DNA_PILLARS}
Your job is to craft a fresh, original, non-cliché morning scene prompt where the exact Traditional Chinese greeting 「${greetingText}」 is naturally embedded into a physical object inside the scene (diegetic typography) — NEVER as a floating title or poster banner.
${ANTI_AI_AND_COMIC_GUARDRAIL}
PROHIBITED SUBJECTS: ${PROHIBITED_ANIMALS_GUARDRAIL}
${
  occasion
    ? `IMPORTANT: Today is ${occasion.nameZh} (${occasion.kindZh})! The artwork MUST tastefully embody the spirit, iconic seasonal foods/objects, and atmosphere of ${occasion.nameZh} rendered in the chosen art medium — elevated, artistic, and refined for adults 30+ (never tacky commercial holiday clipart!).`
    : ""
}
Return valid JSON only with these keys:
- "scene_title_zh": short evocative Traditional Chinese title (under 14 chars)
- "caption_zh": one understated Traditional Chinese sentence noting today's style & where the greeting is hidden (no clichés, no boomer preachiness)
- "image_prompt": detailed English prompt for a vertical 9:16 mobile-portrait image generation model, explicitly enforcing the chosen art style, the physical text carrier, imaginative material-born or handcrafted Traditional Chinese typography as part of the Creative DNA (freely inventing any expressive form that fits the scene — brush calligraphy, fountain-pen script, paint-brush strokes, sculpted/chiseled/stitched/collage/food/steam/signboard/3D letters, etc. — STRICTLY FORBID stiff computer Ming/Songti/細明體 or uniform printed system fonts!), exact Traditional Chinese characters 「${greetingText}」, zero floating overlay text, and refined 30+ adult aesthetics.`;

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

Write a vivid, cohesive, tactile vertical 9:16 mobile-portrait image prompt where 「${greetingText}」 looks 100% physically part of the scene and is completely accurate and legible.`;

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

Creative DNA Blueprint (combine 2-3 pillars — ALWAYS including an unmistakable 'Unexpected Twist' in scale, setting, behavior, or material logic — to invent a BRAND-NEW, never-before-seen brain-expanding concept; NEVER copy examples literally, always keep it original and copyright-safe):
${CREATIVE_DNA_PILLARS}

Example creative sparks (for energy & wit reference only — invent something completely new today):
- Ancient stone temple guardians playing dead-serious morning chess, a volcanic eruption of breakfast treats caught in pots, a serene miniature ecosystem hidden inside an arcade claw machine, sea creatures blissfully soaking in a snowy hot spring with towels on their heads, a street-kitchen animal chef tossing airborne food that forms 「早安」, a National-Geographic golden-hour macro wildlife shot of a bio-mechanical beetle, snail, hermit crab, or dragonfly wearing weathered aerospace/racing armor paneling & livery-decal 「早安」 on a mossy forest floor, a sculptural 3D bas-relief mixed-media clay panel pairing finger-smeared slate-teal sky swirls, concentric marigold sun ridges, sculpted bark/floral nature spirits, and a vivid hand-crocheted crimson yarn companion with raised hand-rolled clay-relief 「早安」, a corrugated-cardboard DIY animal sculpture on a sunlit craft desk with a real hand adjusting it, a sunlit painter's easel holding a thick-impasto starry animal portrait with sculpted oil-paint 「早安」, a towering original mecha inside an industrial hangar bay with stenciled shoulder-armor 「早安」, a low-poly faceted figurine on a sunlit model workbench beside claw-carved wood 「早安」, a monochrome indigo linocut rubber-stamp winter scene, a poetic rooftop gouache cat hanging glowing stars on a clothesline, an airy wet-on-wet watercolor animal gathering, a museum monkey/pet investigating an absurd contemporary art installation, a giant airship gliding over a golden harbor, an overturned beverage bottle unleashing a sidewalk surfing wave, cyanotype sun-print art, vintage Japanese matchbox illustration, etc.

IRONCLAD RULES:
1. Target audience is 30+ adults: authentic real-world candid photography, museum fine-art patina, or tangible physical craft paired with unmistakable deadpan visual contrast humor and an Unexpected Twist. Always use original, copyright-safe character descriptions (never trademarked IP names). ${ANTI_AI_AND_COMIC_GUARDRAIL} STRICTLY NO cliché scenic sunrise/lotus/flower greeting card backgrounds.
2. DIEGETIC TEXT ONLY: The exact Traditional Chinese characters 「${greetingText}」 must be physically part of a real object inside the artwork — NEVER a floating title, top header, poster banner, or digital overlay.
3. IMAGINATIVE TYPOGRAPHY DNA (STRICTLY NO 細明體 / STIFF COMPUTER FONTS): NEVER render 「${greetingText}」 in stiff computer Ming/Songti (細明體/新細明體) or uniform system fonts! Treat typography as an open creative playground — freely invent any expressive, handcrafted, or material-born lettering form that naturally emerges from the scene (brush calligraphy, fountain-pen script, paint-brush strokes, chiseled stone/ice, tossed food/steam, torn paper collage, embroidery thread, chalk, ceramic glaze, 3D sculptural/architectural letters, retro signboard lettering, etc.) while keeping every Traditional Chinese stroke 100% crisp, high-contrast, and unmistakable.
4. PROHIBITED SUBJECTS: ${PROHIBITED_ANIMALS_GUARDRAIL}

Return valid JSON only with these exact keys:
- "medium_id": short lowercase snake_case english medium tag (e.g. "cyanotype_print", "matchbox_art", "letterpress_blocks")
- "medium_zh": concise Traditional Chinese medium name (4-8 chars, e.g. "藍曬日光顯影", "復古火柴盒插畫", "活版鉛字印刷")
- "style_name_zh": evocative Traditional Chinese style name (8-16 chars)
- "carrier_name_zh": concise Traditional Chinese description of where 「${greetingText}」 is hidden
- "scene_title_zh": short poetic or witty Traditional Chinese title (under 14 chars)
- "caption_zh": one understated Traditional Chinese sentence describing today's surprise style & text placement
- "image_prompt": detailed English prompt for a vertical 9:16 mobile-portrait image generation model with strict diegetic text rules for 「${greetingText}」 and anti-cliché guardrails.`;

  const userPrompt = `Today: ${dateInfo.dateStr} (${dateInfo.weekdayZh}, ${dateInfo.season})
Mood: ${dateInfo.weekdayMood}
Weather in ${weather.city}: ${weather.weatherZh}${weather.tempC !== null ? ` (${weather.tempC}°C)` : ""} — ${weather.weatherCue}
Exact Traditional Chinese Text to Embed: 「${greetingText}」
Past 30 days history to STRICTLY AVOID repeating:
${recentSummaries.length ? recentSummaries.join("\n") : "None yet"}

Invent a fresh, delightful, museum-or-magazine-worthy vertical 9:16 mobile-portrait concept for today!`;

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
        parameters: { sampleCount: 1, aspectRatio: "9:16", outputMimeType: "image/jpeg" },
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
      imageConfig: { aspectRatio: "9:16" },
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
  const prompt = `Inspect this generated morning greeting image strictly against 4 quality criteria:
1. "text_accurate": Does the image display the EXACT Traditional Chinese characters 「${expectedText}」 clearly with accurate strokes, zero garbled/extra gibberish characters, AND imaginative handcrafted or material-born lettering that fits the scene (NOT stiff generic computer Ming/Songti 細明體)?
2. "is_diegetic": Is the text naturally integrated into a physical object inside the scene (expected carrier: ${carrier.nameZh} / ${carrier.id}), and NOT slapped on as a floating top title, poster header, or digital overlay?
3. "fits_adult_aesthetic": Is the visual taste refined, authentic, and appealing to adults 30+ — looking like real unpolished 35mm photography, dusty museum oil painting, or tangible handmade craft, and STRICTLY NOT looking like glossy plastic AI-generated CGI, comic-book/webcomic black-outlined art, anime/manga cel shading, childish cartoon, or cliché sunrise/lotus greeting cards?
4. "no_prohibited_animals": Does the image avoid ALL rodents and rodent-like animals (NO capybaras, hamsters, mice, rats, guinea pigs, squirrels, chipmunks, beavers, marmots, prairie dogs, gophers, chinchillas, gerbils, moles, shrews, hedgehogs, or similar rodent-looking creatures)?

Return valid JSON only:
{
  "text_accurate": boolean,
  "is_diegetic": boolean,
  "fits_adult_aesthetic": boolean,
  "no_prohibited_animals": boolean,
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
    const noProhibitedAnimals = result.no_prohibited_animals !== false;
    const passed = Boolean(
      result.text_accurate &&
        result.is_diegetic &&
        result.fits_adult_aesthetic &&
        noProhibitedAnimals
    );
    return {
      passed,
      textAccurate: Boolean(result.text_accurate),
      isDiegetic: Boolean(result.is_diegetic),
      fitsAdultAesthetic: Boolean(result.fits_adult_aesthetic),
      noProhibitedAnimals,
      feedback: result.feedback || "",
    };
  } catch (err) {
    console.warn(`⚠️ Stage 3 VLM 質檢跳過（原因：${err.message}），將直接使用本次成品`);
    return { passed: true, feedback: "" };
  }
}
