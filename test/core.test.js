import test from "node:test";
import assert from "node:assert/strict";
import { ADULT_STYLES, DIEGETIC_CARRIERS, selectStyleAndCarrier } from "../src/styles.js";
import { describeWeatherCode, getTaipeiDateInfo, resolveGreetingText } from "../src/context.js";
import { buildBaseImagePrompt } from "../src/gemini.js";
import { buildLinePushPayload, buildPromptPushPayload } from "../src/line.js";
import { parseCliArgs } from "../src/config.js";

test("all styles and scene seeds reference valid diegetic carriers", () => {
  assert.ok(ADULT_STYLES.length >= 6);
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

test("5 consecutive days always produce 5 completely different visual mediums", () => {
  const history = {
    records: [
      { date: "2026-11-30", styleId: "editorial_film_cafe", carrierId: "cafe_receipt_line" },
      { date: "2026-11-30", styleId: "kinfolk_still_life", carrierId: "sunlit_wall_shadow" },
    ],
  };

  const pickedMediums = [];
  for (let day = 1; day <= 5; day += 1) {
    const pick = selectStyleAndCarrier(history);
    // First run after two photo styles must NEVER be photo
    if (day === 1) {
      assert.notEqual(pick.style.medium, "photo");
    }
    pickedMediums.push(pick.style.medium);
    history.records.push({
      date: `2026-12-0${day}`,
      medium: pick.style.medium,
      theme: pick.theme,
      styleId: pick.style.id,
      carrierId: pick.carrier.id,
    });
  }

  // All 5 consecutive runs must use 5 distinct medium families!
  assert.equal(new Set(pickedMediums).size, 5, `Expected 5 distinct mediums, got: ${pickedMediums.join(", ")}`);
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
    brief: { imagePrompt: "A 1:1 editorial photo with 早安 on glass" },
  });
  assert.equal(promptPayload.to, "U12345");
  assert.equal(promptPayload.messages.length, 2);
  assert.match(promptPayload.messages[0].text, /今日早安圖靈感/);
  assert.match(promptPayload.messages[1].text, /請幫我生成一張 1:1 正方形圖片/);
});

test("CLI args parser and weather code mapper work correctly", () => {
  const parsed = parseCliArgs(["--dry-run", "--style=claymation_miniature", "--text", "週五早安"]);
  assert.equal(parsed.dryRun, true);
  assert.equal(parsed.styleId, "claymation_miniature");
  assert.equal(parsed.customText, "週五早安");

  assert.equal(describeWeatherCode(61).isRainy, true);
  assert.equal(describeWeatherCode(0).isRainy, false);
});
