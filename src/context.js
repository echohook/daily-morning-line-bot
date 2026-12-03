const WEEKDAY_MOODS = [
  { zh: "週日", mood: "unhurried slow Sunday morning, cozy rest and quiet coffee" },
  { zh: "週一", mood: "relatable Monday morning needing strong coffee, gentle understated wit" },
  { zh: "週二", mood: "calm productive Tuesday morning, crisp focused light" },
  { zh: "週三", mood: "midweek Wednesday breather, warm reassuring coffee break vibe" },
  { zh: "週四", mood: "almost-Friday Thursday optimism, bright breezy morning energy" },
  { zh: "週五", mood: "cheerful Friday anticipation, light-hearted weekend-is-near mood" },
  { zh: "週六", mood: "relaxed lazy Saturday morning, slow sunlight and unhurried breakfast" },
];

/**
 * Map WMO weather code from Open-Meteo into human-readable atmospheric cues.
 */
export function describeWeatherCode(code) {
  if (code === 0) return { zh: "晴朗", cue: "crisp bright golden morning sunlight and clear skies", isRainy: false };
  if (code >= 1 && code <= 3) return { zh: "多雲時晴", cue: "soft diffused morning sunlight breaking through gentle clouds", isRainy: false };
  if (code === 45 || code === 48) return { zh: "微霧", cue: "poetic soft morning mist and gentle window condensation", isRainy: false };
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return { zh: "下雨", cue: "cozy morning raindrops on window glass, warm dry indoor shelter feeling", isRainy: true };
  }
  if (code >= 95) return { zh: "雷雨", cue: "dramatic moody rainy morning outside contrasted with cozy warm indoor light", isRainy: true };
  return { zh: "微涼舒適", cue: "gentle natural morning daylight", isRainy: false };
}

/**
 * Get current date/weekday in Asia/Taipei (UTC+8).
 */
export function getTaipeiDateInfo(now = new Date()) {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Taipei",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const parts = Object.fromEntries(
    formatter.formatToParts(now).map((p) => [p.type, p.value])
  );
  const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const dayIndex = weekdayMap[parts.weekday] ?? now.getDay();
  const dateStr = `${parts.year}-${parts.month}-${parts.day}`;
  const month = Number.parseInt(parts.month, 10);
  const hour = Number.parseInt(parts.hour || "0", 10);
  const minute = Number.parseInt(parts.minute || "0", 10);

  let season = "spring";
  if (month >= 6 && month <= 8) season = "summer";
  else if (month >= 9 && month <= 11) season = "autumn";
  else if (month === 12 || month <= 2) season = "winter";

  return {
    dateStr,
    dayIndex,
    hour,
    minute,
    weekdayZh: WEEKDAY_MOODS[dayIndex].zh,
    weekdayMood: WEEKDAY_MOODS[dayIndex].mood,
    season,
  };
}

/**
 * Fetch free live weather from Open-Meteo (no API key needed). Gracefully degrades if offline.
 */
export async function fetchWeather(lat, lon, city = "台北") {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(
      lat
    )}&longitude=${encodeURIComponent(
      lon
    )}&current=temperature_2m,weather_code&timezone=Asia%2FTaipei`;
    const res = await fetch(url, { signal: AbortSignal.timeout(6000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const code = data?.current?.weather_code;
    const temp = data?.current?.temperature_2m;
    const info = describeWeatherCode(code);
    return {
      city,
      tempC: typeof temp === "number" ? Math.round(temp) : null,
      weatherZh: info.zh,
      weatherCue: info.cue,
      isRainy: info.isRainy,
    };
  } catch {
    return {
      city,
      tempC: null,
      weatherZh: "晨光",
      weatherCue: "warm crisp golden morning sunlight",
      isRainy: false,
    };
  }
}

/**
 * Decide concise Traditional Chinese greeting text (2–4 chars keep AI calligraphy crisp and accurate).
 */
export function resolveGreetingText({ greetingMode, customText, dateInfo, weather }) {
  if (customText && customText.trim()) return customText.trim();
  if (greetingMode !== "contextual") return "早安";

  if (weather?.isRainy) return "雨天早安";
  if (dateInfo.dayIndex === 1) return "週一早安";
  if (dateInfo.dayIndex === 5) return "週五早安";
  if (dateInfo.dayIndex === 0 || dateInfo.dayIndex === 6) return "週末早安";
  return "早安";
}
