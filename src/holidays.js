/**
 * 台灣重大節日（農曆＋國曆）、國際節日（萬聖／感恩／聖誕等）與 24 節氣偵測引擎
 * - 農曆轉換：使用 Node.js 內建 ICU `u-ca-chinese` 日曆（萬年有效，零第三方套件）
 * - 24 節氣：使用精準天文太陽黃經公式計算台北時區精確日期（誤差 < 15 分鐘，萬年有效）
 */

// === 24 節氣定義（對應太陽黃經 0° ~ 345°，每 15° 一節氣）===
const SOLAR_TERMS = [
  {
    deg: 0,
    nameZh: "春分",
    preferredMediums: ["anime_cel", "ceramic_craft", "woodblock_print"],
    visualCue:
      "equinox balance of crisp spring morning light and gentle shadow, blooming cherry or plum blossoms outside a quiet sunlit window",
  },
  {
    deg: 15,
    nameZh: "清明",
    preferredMediums: ["woodblock_print", "film_photo", "anime_cel"],
    visualCue:
      "poetic misty spring rain morning in Taiwan, delicate willow branches, warm indoor tea and handmade green mugwort rice cake (草仔粿 / 青團) or spring roll on a ceramic plate",
  },
  {
    deg: 30,
    nameZh: "穀雨",
    preferredMediums: ["ceramic_craft", "film_photo", "stained_glass"],
    visualCue:
      "fresh spring rain droplets glistening on sunlit window glass, tender green tea leaves steeping in a handmade stoneware teapot",
  },
  {
    deg: 45,
    nameZh: "立夏",
    preferredMediums: ["anime_cel", "pixel_art", "film_photo"],
    visualCue:
      "bright vibrant early-summer morning sunshine, lush green maple leaves, crisp iced pour-over coffee with condensation droplets on glass",
  },
  {
    deg: 60,
    nameZh: "小滿",
    preferredMediums: ["woodblock_print", "ceramic_craft", "textile_papercut"],
    visualCue:
      "warm golden-green late spring morning, ripening grain and fresh seasonal fruit on a sunlit wooden table, breezy linen curtains",
  },
  {
    deg: 75,
    nameZh: "芒種",
    preferredMediums: ["film_photo", "risograph_comic", "woodblock_print"],
    visualCue:
      "early summer plum-rain morning light, warm indoor calm with freshly brewed tea and glass jar of green pickled plums",
  },
  {
    deg: 90,
    nameZh: "夏至",
    preferredMediums: ["pixel_art", "anime_cel", "stained_glass"],
    visualCue:
      "brilliant longest-day midsummer morning sunlight, crisp bamboo-blind shadow stripes, chilled iced coffee and fresh sliced watermelon on a sunlit veranda",
  },
  {
    deg: 105,
    nameZh: "小暑",
    preferredMediums: ["claymation", "film_photo", "pixel_art"],
    visualCue:
      "breezy midsummer morning with a retro mint-green tabletop fan, wind chime by the window, and frosty glass of iced cold-brew coffee",
  },
  {
    deg: 120,
    nameZh: "大暑",
    preferredMediums: ["claymation", "risograph_comic", "anime_cel"],
    visualCue:
      "refreshing summer-heat escape aesthetic: glistening shaved ice or chilled cold brew in crisp air-conditioned morning light, cool cerulean and cream tones",
  },
  {
    deg: 135,
    nameZh: "立秋",
    preferredMediums: ["woodblock_print", "ceramic_craft", "film_photo"],
    visualCue:
      "first subtle coolness of early autumn morning, clear high sky, warm amber sunlight falling across a wooden desk and freshly brewed oolong tea",
  },
  {
    deg: 150,
    nameZh: "處暑",
    preferredMediums: ["film_photo", "retro_graphic", "ceramic_craft"],
    visualCue:
      "crisp receding-heat morning breeze, warm golden window light across vintage vinyl records and a stoneware cup of black coffee",
  },
  {
    deg: 165,
    nameZh: "白露",
    preferredMediums: ["ceramic_craft", "anime_cel", "film_photo"],
    visualCue:
      "glistening morning dew droplets on green leaves and cool window glass, gentle mist and a warm steaming porcelain teacup",
  },
  {
    deg: 180,
    nameZh: "秋分",
    preferredMediums: ["woodblock_print", "textile_papercut", "retro_graphic"],
    visualCue:
      "golden autumn equinox light, warm persimmon and amber foliage tones, cozy sunlit reading corner with warm tea and crisp morning shadows",
  },
  {
    deg: 195,
    nameZh: "寒露",
    preferredMediums: ["ceramic_craft", "wool_felt", "oil_painting"],
    visualCue:
      "chilly clear autumn morning, golden chrysanthemum stems in a ceramic vase, warm steaming roasted oolong tea and knitted wool texture",
  },
  {
    deg: 210,
    nameZh: "霜降",
    preferredMediums: ["woodblock_print", "oil_painting", "wool_felt"],
    visualCue:
      "deep autumn crisp morning with rich crimson maple and ripe orange persimmons on a rustic wooden tray, cozy warm lighting",
  },
  {
    deg: 225,
    nameZh: "立冬",
    preferredMediums: ["wool_felt", "claymation", "oil_painting"],
    visualCue:
      "first cozy winter morning chill, warm rising steam from a hearty morning soup or hot ginger tea, soft wool scarf and warm amber indoor glow",
  },
  {
    deg: 240,
    nameZh: "小雪",
    preferredMediums: ["stained_glass", "wool_felt", "anime_cel"],
    visualCue:
      "crisp early-winter cool morning mist, cozy knit textures, steaming cinnamon latte on a sunlit wooden sill",
  },
  {
    deg: 255,
    nameZh: "大雪",
    preferredMediums: ["wool_felt", "stained_glass", "oil_painting"],
    visualCue:
      "deep cozy winter morning atmosphere, warm hearthside amber glow contrasted with frosty cool blue windowpane light",
  },
  {
    deg: 270,
    nameZh: "冬至",
    preferredMediums: ["claymation", "ceramic_craft", "wool_felt"],
    preferredCarriers: ["terrazzo_ceramic_cup", "ceramic_plate_glaze", "wooden_shop_sign", "miniature_sticky_note"],
    visualCue:
      "Taiwanese Winter Solstice warmth: a handmade stoneware bowl of steaming sweet red-bean soup with soft plump pink and white tangyuan (湯圓) bathed in warm golden morning light",
  },
  {
    deg: 285,
    nameZh: "小寒",
    preferredMediums: ["oil_painting", "wool_felt", "ceramic_craft"],
    visualCue:
      "crisp cold January morning, blooming winter plum blossoms in a ceramic bud vase, thick steaming hot coffee warming cold hands",
  },
  {
    deg: 300,
    nameZh: "大寒",
    preferredMediums: ["wool_felt", "woodblock_print", "oil_painting"],
    visualCue:
      "coldest winter morning coziness: steaming cedar hot-spring mist or warm knitted blanket beside a glowing hot mug of dark roast coffee",
  },
  {
    deg: 315,
    nameZh: "立春",
    preferredMediums: ["textile_papercut", "anime_cel", "ceramic_craft"],
    visualCue:
      "fresh beginning of spring: tender sprouting green buds, crisp golden morning light, revitalizing hopeful atmosphere",
  },
  {
    deg: 330,
    nameZh: "雨水",
    preferredMediums: ["film_photo", "anime_cel", "stained_glass"],
    visualCue:
      "gentle nourishing spring morning rain beads on warm café glass, cozy sheltered warmth inside with rising coffee steam",
  },
  {
    deg: 345,
    nameZh: "驚蟄",
    preferredMediums: ["woodblock_print", "risograph_comic", "textile_papercut"],
    visualCue:
      "awakening spring energy: bright morning sun after spring thunder, fresh green shoots and a small curious bird perched near a sunlit window",
  },
];

/**
 * Astronomical apparent solar longitude in degrees [0, 360) for a UTC Date.
 * Uses Jean Meeus compact formula (accurate within ~0.01°, plenty for exact solar term dates).
 */
export function getSolarLongitudeDeg(dateUtc) {
  const jd = dateUtc.getTime() / 86400000 + 2440587.5;
  const T = (jd - 2451545.0) / 36525.0;
  const L0 = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360;
  const M = (357.52911 + T * (35999.05029 - 0.0001537 * T)) * (Math.PI / 180);
  const C =
    (1.914602 - T * (0.004817 + 0.000014 * T)) * Math.sin(M) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * M) +
    0.000289 * Math.sin(3 * M);
  const trueLong = L0 + C;
  const omega = (125.04 - 1934.136 * T) * (Math.PI / 180);
  const apparent = trueLong - 0.00569 - 0.00478 * Math.sin(omega);
  return ((apparent % 360) + 360) % 360;
}

/**
 * Detect if the given Taipei date (YYYY-MM-DD) contains one of the 24 Solar Terms.
 */
export function detectSolarTerm(year, month, day) {
  // Start and end of this calendar day in Asia/Taipei (UTC+8)
  const startUtc = new Date(Date.UTC(year, month - 1, day, -8, 0, 0));
  const endUtc = new Date(Date.UTC(year, month - 1, day + 1, -8, 0, 0));

  const lonStart = getSolarLongitudeDeg(startUtc);
  const lonEnd = getSolarLongitudeDeg(endUtc);

  for (const term of SOLAR_TERMS) {
    const target = term.deg;
    const crossed =
      lonStart <= lonEnd
        ? lonStart <= target && target < lonEnd
        : lonStart <= target || target < lonEnd; // handles 359° -> 0° wrap at 春分
    if (crossed) {
      return {
        kind: "solar_term",
        kindZh: "24節氣",
        nameZh: term.nameZh,
        preferredMediums: term.preferredMediums,
        preferredCarriers: term.preferredCarriers || null,
        visualCue: term.visualCue,
        suggestedGreeting: "早安",
      };
    }
  }
  return null;
}

/**
 * Get Chinese lunar month/day for a given Taipei date (YYYY-MM-DD) using Node built-in ICU.
 */
export function getLunarDate(year, month, day) {
  // Use noon Taipei time (04:00 UTC) to avoid any DST/midnight edge cases
  const sampleUtc = new Date(Date.UTC(year, month - 1, day, 4, 0, 0));
  const fmt = new Intl.DateTimeFormat("en-US-u-ca-chinese", {
    timeZone: "Asia/Taipei",
    month: "numeric",
    day: "numeric",
  });
  const parts = Object.fromEntries(fmt.formatToParts(sampleUtc).map((p) => [p.type, p.value]));
  const rawMonth = parts.month || "";
  const isLeap = /bis/i.test(rawMonth);
  const lunarMonth = Number.parseInt(rawMonth.replace(/[^0-9]/g, ""), 10);
  const lunarDay = Number.parseInt(parts.day || "0", 10);
  return { lunarMonth, lunarDay, isLeap };
}

/**
 * Detect major Taiwanese lunar holidays (exact for any year).
 */
export function detectLunarHoliday(year, month, day) {
  const { lunarMonth, lunarDay, isLeap } = getLunarDate(year, month, day);
  if (isLeap) return null;

  // Check if tomorrow is Lunar 1/1 -> today is 除夕 (handles both 29-day and 30-day 臘月!)
  const tomorrow = new Date(Date.UTC(year, month - 1, day + 1, 4, 0, 0));
  const tLunar = getLunarDate(
    tomorrow.getUTCFullYear(),
    tomorrow.getUTCMonth() + 1,
    tomorrow.getUTCDate()
  );
  if (!tLunar.isLeap && tLunar.lunarMonth === 1 && tLunar.lunarDay === 1) {
    return {
      kind: "holiday",
      kindZh: "農曆重大節日",
      nameZh: "除夕",
      preferredMediums: ["textile_papercut", "woodblock_print", "ceramic_craft"],
      visualCue:
        "refined modern Taiwanese Lunar New Year's Eve morning: understated deep vermilion and matte gold paper-cut window art, fresh kumquat branch in stoneware vase, warm cozy reunion preparation atmosphere — tasteful museum-grade aesthetic, never gaudy",
      suggestedGreeting: "早安",
    };
  }

  if (lunarMonth === 1 && lunarDay === 1) {
    return {
      kind: "holiday",
      kindZh: "農曆重大節日",
      nameZh: "農曆春節（大年初一）",
      preferredMediums: ["woodblock_print", "textile_papercut", "ceramic_craft"],
      visualCue:
        "sophisticated modern Lunar New Year morning for adults 30+: artisan matte cinnabar-red and gold foil woodblock or hand-embroidered motif, fresh mandarin oranges with green leaves, hot oolong tea, and refined festive warmth without tacky clichés",
      suggestedGreeting: "新年早安",
    };
  }

  if (lunarMonth === 1 && lunarDay >= 2 && lunarDay <= 5) {
    return {
      kind: "holiday",
      kindZh: "農曆春節連假",
      nameZh: `大年初${["", "", "二", "三", "四", "五"][lunarDay]}`,
      preferredMediums: ["ceramic_craft", "claymation", "anime_cel", "woodblock_print"],
      visualCue:
        "relaxed Taiwanese Lunar New Year holiday morning: sunlit tea table with tangerines, handmade pineapple cake or nougat, warm unhurried family holiday atmosphere",
      suggestedGreeting: "早安",
    };
  }

  if (lunarMonth === 1 && lunarDay === 15) {
    return {
      kind: "holiday",
      kindZh: "農曆傳統節日",
      nameZh: "元宵節",
      preferredMediums: ["stained_glass", "claymation", "anime_cel"],
      visualCue:
        "Taiwanese Lantern Festival morning: warm glowing handcrafted paper lantern beside a sunlit window and a ceramic bowl of steaming sweet sesame tangyuan (元宵湯圓)",
      suggestedGreeting: "早安",
    };
  }

  if (lunarMonth === 5 && lunarDay === 5) {
    return {
      kind: "holiday",
      kindZh: "農曆重大節日",
      nameZh: "端午節",
      preferredMediums: ["claymation", "woodblock_print", "ceramic_craft"],
      preferredCarriers: ["ceramic_plate_glaze", "wooden_shop_sign", "linen_noren_curtain", "miniature_sticky_note"],
      visualCue:
        "refined Taiwanese Dragon Boat Festival morning: aromatic bamboo-leaf wrapped zongzi (粽子) tied with cotton twine on a handmade ceramic plate beside a small sprig of mugwort (艾草) and warm tea in early summer sunlight",
      suggestedGreeting: "端午早安",
    };
  }

  if (lunarMonth === 7 && lunarDay === 7) {
    return {
      kind: "holiday",
      kindZh: "農曆傳統節日",
      nameZh: "七夕",
      preferredMediums: ["anime_cel", "stained_glass", "textile_papercut"],
      preferredCarriers: ["stained_glass_pane", "papercut_cutout_letters", "foggy_window_condensation"],
      visualCue:
        "poetic understated Qixi late-summer morning: delicate starlight-inspired glass reflection, soft indigo and warm dawn gold tones, quiet romantic elegance for adults",
      suggestedGreeting: "早安",
    };
  }

  if (lunarMonth === 8 && lunarDay === 15) {
    return {
      kind: "holiday",
      kindZh: "農曆重大節日",
      nameZh: "中秋節",
      preferredMediums: ["claymation", "woodblock_print", "ceramic_craft"],
      preferredCarriers: ["ceramic_plate_glaze", "terrazzo_ceramic_cup", "wooden_shop_sign", "linen_noren_curtain"],
      visualCue:
        "sophisticated Taiwanese Mid-Autumn Festival morning: artisan flaky golden salted-egg-yolk pastry (蛋黃酥) and fresh green pomelo (柚子) on a stoneware plate with hot roasted oolong tea, subtle full-moon aesthetic and cozy autumn light",
      suggestedGreeting: "中秋早安",
    };
  }

  if (lunarMonth === 9 && lunarDay === 9) {
    return {
      kind: "holiday",
      kindZh: "農曆傳統節日",
      nameZh: "重陽節",
      preferredMediums: ["woodblock_print", "ceramic_craft", "film_photo"],
      visualCue:
        "crisp autumn Double Ninth Festival morning: golden chrysanthemums in a minimal stoneware vase, steaming mountain tea, tranquil autumn mountain mist in the distance",
      suggestedGreeting: "早安",
    };
  }

  return null;
}

/**
 * Helper: find the Nth weekday (0=Sun..6=Sat) of a month (1-based).
 */
function isNthWeekdayOfMonth(year, month, day, targetWeekday, nth) {
  const d = new Date(Date.UTC(year, month - 1, day));
  if (d.getUTCDay() !== targetWeekday) return false;
  return Math.floor((day - 1) / 7) + 1 === nth;
}

/**
 * Detect fixed & floating Gregorian holidays (Taiwan + major international holidays).
 */
export function detectGregorianHoliday(year, month, day) {
  const md = `${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const fixedMap = {
    "01-01": {
      kind: "holiday",
      kindZh: "國定節日",
      nameZh: "元旦",
      preferredMediums: ["retro_graphic", "film_photo", "anime_cel"],
      visualCue:
        "crisp hopeful first sunrise of the brand-new year: fresh open linen journal on a sunlit oak desk, steaming pour-over coffee, clean modernist renewal aesthetic",
      suggestedGreeting: "新年早安",
    },
    "02-14": {
      kind: "holiday",
      kindZh: "國際節日",
      nameZh: "西洋情人節",
      preferredMediums: ["film_photo", "ceramic_craft", "textile_papercut"],
      visualCue:
        "understated grown-up Valentine's morning for 30+: two artisan ceramic cups of coffee on a sunlit wooden table, a single deep-burgundy ranunculus or piece of dark craft chocolate — refined and never cheesy",
      suggestedGreeting: "早安",
    },
    "04-04": {
      kind: "holiday",
      kindZh: "台灣節日",
      nameZh: "兒童節",
      preferredMediums: ["brick_build", "claymation", "pixel_art"],
      visualCue:
        "nostalgic inner-child whimsy for adults 30+: playful handcrafted wooden toys, vintage tin robot, or intricate miniature brick café bathed in warm spring morning light",
      suggestedGreeting: "早安",
    },
    "05-01": {
      kind: "holiday",
      kindZh: "國定節日",
      nameZh: "勞動節",
      preferredMediums: ["risograph_comic", "oil_painting", "ink_cartoon"],
      visualCue:
        "relatable well-deserved Labor Day morning off for 30+ working adults: alarm clock switched off, cozy unhurried breakfast and triumphant coffee moment with dry adult humor",
      suggestedGreeting: "早安",
    },
    "08-08": {
      kind: "holiday",
      kindZh: "台灣節日",
      nameZh: "父親節",
      preferredMediums: ["retro_graphic", "oil_painting", "film_photo"],
      visualCue:
        "refined Taiwan Father's Day morning: classic mechanical watch, tortoiseshell glasses, vintage vinyl record or rich black espresso on warm walnut wood in golden sunlight",
      suggestedGreeting: "早安",
    },
    "10-10": {
      kind: "holiday",
      kindZh: "台灣國定節日",
      nameZh: "雙十節",
      preferredMediums: ["tilt_shift", "film_photo", "pixel_art"],
      visualCue:
        "crisp bright October morning over sunlit Taipei neighborhood rooftops, clear autumn blue sky and warm cheerful holiday morning stillness",
      suggestedGreeting: "早安",
    },
    "10-31": {
      kind: "holiday",
      kindZh: "國際節日",
      nameZh: "萬聖節",
      preferredMediums: ["oil_painting", "claymation", "risograph_comic"],
      visualCue:
        "witty refined grown-up Halloween morning: a dignified black cat wearing a subtle vintage felt witch hat beside heirloom autumn pumpkins, warm amber candlelight, and steaming spiced pumpkin coffee — charmingly spooky and artistic, never cheap",
      suggestedGreeting: "早安",
    },
    "12-24": {
      kind: "holiday",
      kindZh: "國際節日",
      nameZh: "平安夜",
      preferredMediums: ["stained_glass", "wool_felt", "brick_build"],
      visualCue:
        "cozy magical Christmas Eve morning: warm glowing evergreen pine boughs, subtle brass ornaments, cinnamon-spiced hot cocoa and twinkling morning window frost",
      suggestedGreeting: "早安",
    },
    "12-25": {
      kind: "holiday",
      kindZh: "國際節日",
      nameZh: "聖誕節",
      preferredMediums: ["stained_glass", "wool_felt", "claymation", "brick_build"],
      preferredCarriers: ["stained_glass_pane", "wooden_shop_sign", "brick_tile_sign", "linen_embroidery_stitch", "miniature_sticky_note"],
      visualCue:
        "refined Nordic-meets-Japanese Christmas morning for adults 30+: handcrafted felt pine tree, warm spiced gingerbread or panettone, glowing stained-glass or wool textures in soft winter golden light — warm editorial elegance",
      suggestedGreeting: "聖誕早安",
    },
    "12-31": {
      kind: "holiday",
      kindZh: "歲末節日",
      nameZh: "跨年夜",
      preferredMediums: ["pixel_art", "anime_cel", "retro_graphic"],
      visualCue:
        "reflective, serene final morning of the year: crisp winter sunlight over a quiet city skyline, warm steaming mug beside the final page of a desk calendar, quiet gratitude for the year",
      suggestedGreeting: "早安",
    },
  };

  if (fixedMap[md]) return fixedMap[md];

  // Mother's Day: 2nd Sunday of May
  if (month === 5 && isNthWeekdayOfMonth(year, month, day, 0, 2)) {
    return {
      kind: "holiday",
      kindZh: "國際節日",
      nameZh: "母親節",
      preferredMediums: ["textile_papercut", "ceramic_craft", "film_photo"],
      visualCue:
        "gentle tasteful Mother's Day morning: understated muted-peach carnations in a handmade ceramic pitcher on a sunlit linen breakfast table with warm tea",
      suggestedGreeting: "早安",
    };
  }

  // Thanksgiving: 4th Thursday of November
  if (month === 11 && isNthWeekdayOfMonth(year, month, day, 4, 4)) {
    return {
      kind: "holiday",
      kindZh: "國際節日",
      nameZh: "感恩節",
      preferredMediums: ["claymation", "wool_felt", "oil_painting"],
      visualCue:
        "warm golden autumn Thanksgiving morning: handcrafted miniature apple or pumpkin pie cooling by a sunlit window, amber maple leaves, cinnamon sticks, and rich harvest warmth",
      suggestedGreeting: "早安",
    };
  }

  return null;
}

/**
 * Main resolver for a Taipei date string "YYYY-MM-DD".
 * Priority: Major Lunar Holiday > Major Gregorian Holiday > 24 Solar Terms.
 * (Note: 清明節 is naturally detected via the 清明 solar term unless overridden by 兒童節 on 4/4,
 *  and if 清明 falls on 4/4 we combine/prioritize 清明節!)
 */
export function detectSpecialOccasion(dateStr) {
  const [year, month, day] = dateStr.split("-").map((n) => Number.parseInt(n, 10));
  if (!year || !month || !day) return null;

  const lunar = detectLunarHoliday(year, month, day);
  if (lunar) return lunar;

  const solarTerm = detectSolarTerm(year, month, day);
  // 清明節 and 冬至 are major Taiwanese cultural holidays — prioritize them over generic dates
  if (solarTerm && (solarTerm.nameZh === "清明" || solarTerm.nameZh === "冬至")) {
    return {
      ...solarTerm,
      kind: "holiday",
      kindZh: "台灣重要節氣節日",
      nameZh: solarTerm.nameZh === "清明" ? "清明節" : "冬至",
    };
  }

  const gregorian = detectGregorianHoliday(year, month, day);
  if (gregorian) return gregorian;

  if (solarTerm) return solarTerm;

  return null;
}
