import test from "node:test";
import assert from "node:assert/strict";
import {
  ADULT_STYLES,
  DIEGETIC_CARRIERS,
  selectStyleAndCarrier,
  shouldTriggerWildcard,
} from "../src/styles.js";
import { describeWeatherCode, getTaipeiDateInfo, resolveGreetingText } from "../src/context.js";
import { buildBaseImagePrompt } from "../src/gemini.js";
import { buildEvergreenBufferPrompt } from "../src/buffer.js";
import { buildLinePushPayload, buildPromptPushPayload } from "../src/line.js";
import { parseCliArgs } from "../src/config.js";
import { detectSpecialOccasion } from "../src/holidays.js";

test("all 15 styles have unique medium families and valid diegetic carriers", () => {
  assert.equal(ADULT_STYLES.length, 15);
  const mediums = new Set(ADULT_STYLES.map((s) => s.medium));
  assert.equal(mediums.size, 15, "Every preset style should represent a distinct medium family");
  for (const style of ADULT_STYLES) {
    assert.ok(style.compatibleCarriers.length > 0, `${style.id} needs carriers`);
    for (const carrierId of style.compatibleCarriers) {
      assert.ok(DIEGETIC_CARRIERS[carrierId], `Missing carrier ${carrierId} for ${style.id}`);
    }
    for (const seedObj of style.sceneSeeds) {
      assert.ok(typeof seedObj.scene === "string" && seedObj.scene.length > 10);
      assert.ok(seedObj.carriers.length > 0);
      for (const carrierId of seedObj.carriers) {
        assert.ok(DIEGETIC_CARRIERS[carrierId], `Missing seed carrier ${carrierId} for ${style.id}`);
      }
    }
  }
});

test("12 consecutive days always produce 12 completely different visual mediums", () => {
  const history = {
    records: [
      { date: "2026-11-30", styleId: "editorial_film_cafe", carrierId: "cafe_receipt_line" },
      { date: "2026-11-30", styleId: "kinfolk_still_life", carrierId: "sunlit_wall_shadow" },
      { date: "2026-11-30", medium: "miniature_3d", styleId: "claymation_miniature", carrierId: "toast_strawberry_jam" },
    ],
  };

  const pickedMediums = [];
  for (let day = 1; day <= 12; day += 1) {
    const pick = selectStyleAndCarrier(history);
    if (day === 1) {
      assert.notEqual(pick.style.medium, "film_photo");
      assert.notEqual(pick.style.medium, "claymation");
    }
    pickedMediums.push(pick.style.medium);
    history.records.push({
      date: `2026-12-${String(day).padStart(2, "0")}`,
      medium: pick.style.medium,
      theme: pick.theme,
      styleId: pick.style.id,
      carrierId: pick.carrier.id,
    });
  }

  assert.equal(
    new Set(pickedMediums).size,
    12,
    `Expected 12 distinct mediums across 12 consecutive days, got: ${pickedMediums.join(", ")}`
  );
});

test("wildcard trigger avoids back-to-back days and triggers after 3 preset days", () => {
  assert.equal(
    shouldTriggerWildcard({ records: [{ isWildcard: true }] }, { randomFn: () => 0 }),
    false
  );
  assert.equal(
    shouldTriggerWildcard(
      { records: [{ isWildcard: false }, { isWildcard: false }, { isWildcard: false }] },
      { randomFn: () => 0.99 }
    ),
    true
  );
  assert.equal(
    shouldTriggerWildcard({ records: [{ isWildcard: true }] }, { forcedWildcard: true }),
    true
  );
  assert.equal(
    shouldTriggerWildcard({ records: [] }, { forcedWildcard: true, forcedStyleId: "cozy_pixel_art" }),
    false
  );
});

test("forcedStyleId picks exact style and throws on invalid style", () => {
  const { style } = selectStyleAndCarrier(
    { records: [] },
    { forcedStyleId: "classical_oil_humor" }
  );
  assert.equal(style.id, "classical_oil_humor");

  assert.throws(() => {
    selectStyleAndCarrier({ records: [] }, { forcedStyleId: "nonexistent_style" });
  });
});

test("greeting resolution respects simple vs contextual modes and custom overrides", () => {
  const monday = { dayIndex: 1, weekdayZh: "週一" };
  const friday = { dayIndex: 5, weekdayZh: "週五" };
  const sunny = { isRainy: false };
  const rainy = { isRainy: true };

  assert.equal(
    resolveGreetingText({ greetingMode: "simple", customText: null, dateInfo: monday, weather: rainy }),
    "早安"
  );
  assert.equal(
    resolveGreetingText({ greetingMode: "contextual", customText: null, dateInfo: friday, weather: sunny }),
    "週五早安"
  );
  assert.equal(
    resolveGreetingText({ greetingMode: "contextual", customText: null, dateInfo: monday, weather: rainy }),
    "雨天早安"
  );
  assert.equal(
    resolveGreetingText({ greetingMode: "simple", customText: "週一加油", dateInfo: monday, weather: sunny }),
    "週一加油"
  );
});

test("base prompt enforces diegetic text and anti-cliche guardrails", () => {
  const style = ADULT_STYLES[0];
  const carrier = DIEGETIC_CARRIERS[style.compatibleCarriers[0]];
  const dateInfo = getTaipeiDateInfo(new Date("2026-11-30T00:00:00Z"));
  const weather = { city: "台北", weatherZh: "晴朗", weatherCue: "golden sunlight", isRainy: false };

  const prompt = buildBaseImagePrompt({
    style,
    carrier,
    sceneSeed: style.sceneSeeds[0].scene,
    dateInfo,
    weather,
    greetingText: "早安",
  });

  assert.match(prompt, /「早安」/);
  assert.match(prompt, /Do NOT place any floating title/i);
  assert.match(prompt, /30\+/);
  assert.match(prompt, /Strictly NO rodents or rodent-like animals/i);
});

test("preset scene seeds and prompt builders strictly ban rodents and rodent-like animals", () => {
  const bannedPattern =
    /\b(capybara|hamster|mouse|mice|rat|rats|rodent|squirrel|chipmunk|beaver|marmot|guinea pig|chinchilla|gerbil|mole|gopher|prairie dog|shrew|hedgehog)s?\b/i;

  for (const style of ADULT_STYLES) {
    for (const seedObj of style.sceneSeeds) {
      assert.doesNotMatch(
        seedObj.scene,
        bannedPattern,
        `Found prohibited rodent-like animal in ${style.id}: ${seedObj.scene}`
      );
    }
  }

  const style = ADULT_STYLES[0];
  const carrier = DIEGETIC_CARRIERS[style.compatibleCarriers[0]];
  const bufferPrompt = buildEvergreenBufferPrompt({
    style,
    carrier,
    sceneSeed: style.sceneSeeds[0].scene,
    season: "winter",
    greetingText: "早安",
  });
  assert.match(bufferPrompt, /Strictly NO rodents or rodent-like animals/i);
});

test("LINE payload builder formats image-only and image+caption payloads", () => {
  const pureImage = buildLinePushPayload({
    targetId: "U12345",
    originalUrl: "https://example.com/a.jpg",
    previewUrl: "https://example.com/a_preview.jpg",
  });
  assert.equal(pureImage.to, "U12345");
  assert.equal(pureImage.messages.length, 1);
  assert.equal(pureImage.messages[0].type, "image");

  const withCaption = buildLinePushPayload({
    targetId: "U12345",
    originalUrl: "https://example.com/a.jpg",
    captionText: "今日風格：古典油畫",
  });
  assert.equal(withCaption.messages.length, 2);
  assert.equal(withCaption.messages[1].type, "text");

  const promptPayload = buildPromptPushPayload({
    targetId: "U12345",
    dateInfo: { dateStr: "2026-11-30", weekdayZh: "週一" },
    weather: { city: "台北", weatherZh: "晴朗", tempC: 26 },
    style: ADULT_STYLES[0],
    carrier: DIEGETIC_CARRIERS[ADULT_STYLES[0].compatibleCarriers[0]],
    brief: { imagePrompt: "A 9:16 vertical editorial photo with 早安 on glass" },
  });
  assert.equal(promptPayload.to, "U12345");
  assert.equal(promptPayload.messages.length, 2);
  assert.match(promptPayload.messages[0].text, /今日早安圖靈感/);
  assert.match(promptPayload.messages[1].text, /請幫我生成一張 9:16 手機直式全螢幕圖片/);
});

test("CLI args parser and weather code mapper work correctly", () => {
  const parsed = parseCliArgs(["--dry-run", "--style=claymation_miniature", "--text", "週五早安"]);
  assert.equal(parsed.dryRun, true);
  assert.equal(parsed.styleId, "claymation_miniature");
  assert.equal(parsed.customText, "週五早安");

  assert.equal(describeWeatherCode(61).isRainy, true);
  assert.equal(describeWeatherCode(0).isRainy, false);
});

test("detects Taiwan lunar holidays, 24 solar terms, and international holidays accurately", () => {
  // 2026 & 2028 Lunar holidays
  assert.equal(detectSpecialOccasion("2026-02-16")?.nameZh, "除夕");
  assert.equal(detectSpecialOccasion("2026-02-17")?.nameZh, "農曆春節（大年初一）");
  assert.equal(detectSpecialOccasion("2026-06-19")?.nameZh, "端午節");
  assert.equal(detectSpecialOccasion("2026-09-25")?.nameZh, "中秋節");
  assert.equal(detectSpecialOccasion("2028-01-25")?.nameZh, "除夕");
  assert.equal(detectSpecialOccasion("2028-01-26")?.nameZh, "農曆春節（大年初一）");

  // 24 Solar terms (Taipei timezone)
  assert.equal(detectSpecialOccasion("2026-04-05")?.nameZh, "清明節");
  assert.equal(detectSpecialOccasion("2026-12-07")?.nameZh, "大雪");
  assert.equal(detectSpecialOccasion("2026-12-22")?.nameZh, "冬至");

  // International & Taiwan Gregorian holidays
  assert.equal(detectSpecialOccasion("2026-10-31")?.nameZh, "萬聖節");
  assert.equal(detectSpecialOccasion("2026-11-26")?.nameZh, "感恩節");
  assert.equal(detectSpecialOccasion("2026-12-25")?.nameZh, "聖誕節");

  // Regular weekday returns null
  assert.equal(detectSpecialOccasion("2026-11-30"), null);

  // Holiday locks into tailored preferredMediums & preferredCarriers & disables random wildcard
  const xmas = detectSpecialOccasion("2026-12-25");
  const pick = selectStyleAndCarrier(
    { records: [] },
    { preferredMediums: xmas.preferredMediums, preferredCarriers: xmas.preferredCarriers }
  );
  assert.ok(xmas.preferredMediums.includes(pick.style.medium));
  assert.ok(xmas.preferredCarriers.includes(pick.carrier.id));
  assert.equal(shouldTriggerWildcard({ records: [] }, { occasion: xmas, randomFn: () => 0 }), false);
});
