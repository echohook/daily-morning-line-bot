import fs from "node:fs";
import path from "node:path";

/**
 * 30+ 大人系質感早安圖風格池（剔除幼齡童書卡通與老氣風景花海）
 */
export const ADULT_STYLES = [
  {
    id: "editorial_film_cafe",
    nameZh: "35mm 底片街角咖啡光影",
    artDirection:
      "Authentic 35mm Kodak Portra 400 film photography, Japanese lifestyle magazine editorial aesthetic (Kinfolk / POPEYE / BRUTUS), subtle film grain, golden morning sunlight casting delicate foliage shadows across glass and wood, refined understated tones.",
    sceneSeeds: [
      {
        scene:
          "street-level view looking through the sunlit glass window of a quiet Tokyo or Taipei indie coffee shop as a barista pours steaming pour-over coffee inside",
        carriers: ["cafe_window_paint_marker", "sunlit_counter_shadow"],
      },
      {
        scene:
          "sunlit corner table of a vintage kissaten café with morning light hitting a glass carafe of iced black coffee, a linen napkin, and a small café order card",
        carriers: ["cafe_receipt_line", "tabletop_chalkboard"],
      },
      {
        scene:
          "quiet sunlit bookstore-café entrance in early morning light with warm amber interior lamps, potted olive trees, and a small wooden sign outside",
        carriers: ["cafe_window_paint_marker", "tabletop_chalkboard"],
      },
    ],
    compatibleCarriers: [
      "cafe_window_paint_marker",
      "sunlit_counter_shadow",
      "cafe_receipt_line",
      "tabletop_chalkboard",
    ],
  },
  {
    id: "classical_oil_humor",
    nameZh: "17 世紀古典油畫 × 大人系反差幽默",
    artDirection:
      "Authentic 17th-century Dutch Golden Age classical oil painting on canvas (inspired by Rembrandt and Vermeer), rich visible impasto brushstrokes, subtle aged canvas weave, dramatic warm morning chiaroscuro window lighting, deep olive-umber and warm ochre museum palette. Zero cartoon elements; deadpan fine-art wit for adults 30+.",
    sceneSeeds: [
      {
        scene:
          "a dignified, sleep-deprived grey British Shorthair cat in a rumpled brown tweed blazer and loosened knitted tie holding a steaming ceramic coffee mug with deadpan 'before my first coffee' eyes",
        carriers: ["curved_ceramic_mug"],
      },
      {
        scene:
          "a solemn, exhausted Shiba Inu in a vintage tailored wool coat sitting at an antique wooden desk in morning window light beside a small cream letter card and a warm mug of black coffee",
        carriers: ["curved_ceramic_mug", "vintage_handwritten_note"],
      },
      {
        scene:
          "a regal, half-awake capybara dressed in a velvet morning robe sitting beside a vintage linen hardcover book, a brass alarm clock, and a porcelain coffee cup in chiaroscuro sunrise light",
        carriers: ["antique_book_cover", "vintage_handwritten_note"],
      },
    ],
    compatibleCarriers: [
      "curved_ceramic_mug",
      "vintage_handwritten_note",
      "antique_book_cover",
    ],
  },
  {
    id: "claymation_miniature",
    nameZh: "手工黏土微縮定格攝影",
    artDirection:
      "Handcrafted miniature stop-motion claymation diorama photography (inspired by Japanese miniature craft and Aardman stop-motion), visible tactile fingerprint textures on polymer clay, warm morning natural window light, macro lens shallow depth of field, cozy high-craft tactile charm.",
    sceneSeeds: [
      {
        scene:
          "two tiny handcrafted clay bear figures in striped morning pajamas standing on a ceramic plate with a thick golden slice of Japanese shokupan toast beside a miniature steaming coffee cup",
        carriers: ["toast_strawberry_jam", "toast_scorch_mark"],
      },
      {
        scene:
          "a tiny clay barista carefully operating a miniature brass espresso machine on a sunlit wooden kitchen table beside a steaming ceramic latte mug and a cork coaster",
        carriers: ["latte_cocoa_foam", "miniature_sticky_note"],
      },
      {
        scene:
          "a miniature clay office worker sitting beside a warm ceramic latte mug watching steam rise while a tiny clay cat stretches next to a small cork coaster on a sunlit wooden desk",
        carriers: ["latte_cocoa_foam", "miniature_sticky_note"],
      },
    ],
    compatibleCarriers: [
      "toast_strawberry_jam",
      "latte_cocoa_foam",
      "miniature_sticky_note",
      "toast_scorch_mark",
    ],
  },
  {
    id: "risograph_indie_comic",
    nameZh: "雜誌感獨立漫畫 × Risograph 孔版印刷",
    artDirection:
      "Stylish modern Japanese indie comic / magazine column illustration with authentic Risograph print texture, crisp expressive ink linework, slight halftone grain, tasteful muted mid-century palette (warm cream, sage teal, ochre yellow, terracotta). Relatable witty everyday adult humor — zero childish kawaii clichés.",
    sceneSeeds: [
      {
        scene:
          "a cozy slightly messy apartment bedroom where a sleepy adult is rolled up like a burrito in a duvet reaching lazily for a ringing vintage alarm clock while a smug tuxedo cat sits by the misty sunlit window",
        carriers: ["foggy_window_condensation", "desk_sticky_note"],
      },
      {
        scene:
          "a quiet early morning apartment study desk bathed in golden diagonal light with a steaming black coffee mug, a vintage wooden flip calendar, and a half-awake adult stretching",
        carriers: ["flip_desk_calendar", "desk_sticky_note"],
      },
      {
        scene:
          "a sunlit neighborhood café counter where a sleepy adult in a trench coat sits with a hot coffee and a folded morning newspaper beside the misty street window",
        carriers: ["newspaper_corner", "foggy_window_condensation"],
      },
    ],
    compatibleCarriers: [
      "foggy_window_condensation",
      "desk_sticky_note",
      "flip_desk_calendar",
      "newspaper_corner",
    ],
  },
  {
    id: "kinfolk_still_life",
    nameZh: "日系生活雜誌晨光靜物攝影",
    artDirection:
      "High-craft Japanese lifestyle editorial still-life photography (Kinfolk / &Premium / Casa BRUTUS), medium-format film aesthetic, clean architectural morning sunlight, long crisp shadows across natural oak wood, ceramic tableware, linen, and matte paper. Calm, aspirational, grown-up beauty.",
    sceneSeeds: [
      {
        scene:
          "overhead 45-degree morning oak desk scene with a stoneware mug of steaming coffee, a brass fountain pen, reading glasses, and an open linen-bound notebook bathed in crisp Venetian blind sunlight",
        carriers: ["notebook_fountain_pen", "sunlit_wall_shadow"],
      },
      {
        scene:
          "minimalist oak breakfast tray by a sunny apartment window with a handmade ceramic latte cup, a small cotton-paper card in a brass clip, and crisp morning shadows",
        carriers: ["latte_cocoa_foam", "sunlit_wall_shadow"],
      },
      {
        scene:
          "a quiet ceramic dripper pouring amber coffee into a glass server on a warm walnut counter beside a minimalist cream café card as bright diagonal sunbeams cross the wall",
        carriers: ["cafe_receipt_line", "sunlit_wall_shadow"],
      },
    ],
    compatibleCarriers: [
      "notebook_fountain_pen",
      "sunlit_wall_shadow",
      "latte_cocoa_foam",
      "cafe_receipt_line",
    ],
  },
  {
    id: "woodblock_modern_ukiyo",
    nameZh: "現代木刻版畫 × 都市晨間小品",
    artDirection:
      "Modern Japanese woodblock print (shin-hanga / contemporary printmaking) aesthetic on textured handmade washi paper, subtle woodgrain texture, restrained indigo, warm persimmon, moss green, and cream inks. Sophisticated artistic flair with subtle modern everyday life details.",
    sceneSeeds: [
      {
        scene:
          "a tranquil modern Taipei or Kyoto alleyway corner at dawn with warm light glowing from a small neighborhood coffee stand, a hanging wooden shop plaque, and a cyclist passing under morning trees",
        carriers: ["wooden_shop_sign", "linen_noren_curtain"],
      },
      {
        scene:
          "a serene window view from a tatami-and-wood study overlooking morning rooftops with a steaming handmade ceramic mug and a lounging cat on the wooden sill",
        carriers: ["curved_ceramic_mug"],
      },
      {
        scene:
          "a stylish modern artisan bakery storefront at sunrise with wooden sliding doors, hanging linen noren curtain, and warm golden morning sky reflections",
        carriers: ["linen_noren_curtain", "wooden_shop_sign"],
      },
    ],
    compatibleCarriers: [
      "linen_noren_curtain",
      "wooden_shop_sign",
      "curved_ceramic_mug",
    ],
  },
  {
    id: "isometric_diorama_pixel",
    nameZh: "精緻建築微縮模型屋（Isometric Diorama）",
    artDirection:
      "Ultra-detailed isometric miniature architectural diorama cutaway (like a handcrafted museum architectural model / cozy tilt-shift miniature), warm golden morning interior lighting, crisp matte textures, rich storytelling details, refined color grading for design-loving adults.",
    sceneSeeds: [
      {
        scene:
          "a cutaway miniature model of a cozy two-story vintage vinyl-record coffee shop opening at sunrise, warm amber glow inside, tiny plants on the balcony, and a hanging wooden sign by the glass entrance",
        carriers: ["wooden_shop_sign", "cafe_window_paint_marker"],
      },
      {
        scene:
          "a charming corner Taiwanese-Japanese breakfast and coffee kiosk cutaway bathed in crisp early morning light with miniature stools, steaming kettle, and a mini chalkboard on the counter",
        carriers: ["tabletop_chalkboard", "wooden_shop_sign"],
      },
    ],
    compatibleCarriers: [
      "wooden_shop_sign",
      "cafe_window_paint_marker",
      "tabletop_chalkboard",
    ],
  },
  {
    id: "taiwan_retro_morning",
    nameZh: "35mm 底片台味質感晨間",
    artDirection:
      "Cinematic 35mm analog film photography (inspired by Edward Yang / Hou Hsiao-hsien gentle morning light and modern Taiwanese lifestyle magazines), nostalgic yet refined aesthetic, warm morning steam, vintage window iron grilles, terrazzo tiles, soft natural colors — tasteful and artistic, never tacky.",
    sceneSeeds: [
      {
        scene:
          "early morning sunlight filtering through vintage Taiwanese decorative iron window grilles onto a warm terrazzo windowsill with a steaming handmade ceramic mug of black coffee and potted ferns",
        carriers: ["terrazzo_sunlight_shadow"],
      },
      {
        scene:
          "a cozy sunlit corner of a modern-retro Taipei breakfast café with warm wooden counter, morning steam rising from a hot sandwich plate, and a small tabletop chalkboard beside the window",
        carriers: ["tabletop_chalkboard", "cafe_receipt_line"],
      },
      {
        scene:
          "quiet tree-lined Taipei residential lane at 7:30 AM seen through a warm wooden café window with morning dew and dappled sunlight on retro ceramic tiles",
        carriers: ["cafe_window_paint_marker"],
      },
    ],
    compatibleCarriers: [
      "cafe_window_paint_marker",
      "terrazzo_sunlight_shadow",
      "tabletop_chalkboard",
      "cafe_receipt_line",
    ],
  },
];

/**
 * 場景物理文字載體庫（確保「早安」自然融入物理世界，而非浮在畫面上的標題字）
 */
export const DIEGETIC_CARRIERS = {
  cafe_window_paint_marker: {
    id: "cafe_window_paint_marker",
    nameZh: "咖啡店玻璃窗手寫白漆字",
    promptInstruction:
      "neatly hand-lettered directly on the sunlit glass windowpane in matte white artisan paint-marker (like a real indie café window), catching morning light and casting a soft subtle shadow behind the glass",
  },
  sunlit_counter_shadow: {
    id: "sunlit_counter_shadow",
    nameZh: "陽光穿過玻璃投射在桌面的字影",
    promptInstruction:
      "written in crisp white paint on the sunny glass window so that both the glass lettering and its natural warm sunlight shadow onto the wooden counter are visible",
  },
  cafe_receipt_line: {
    id: "cafe_receipt_line",
    nameZh: "咖啡廳溫熱收據／點餐小卡",
    promptInstruction:
      "cleanly printed in dark charcoal ink on a minimalist textured cream café order card / receipt resting naturally beside the coffee saucer on the wooden table",
  },
  tabletop_chalkboard: {
    id: "tabletop_chalkboard",
    nameZh: "復古木框迷你小黑板",
    promptInstruction:
      "written neatly in crisp white chalk handwriting on a small dark-slate tabletop wooden chalkboard sign resting naturally in the foreground",
  },
  curved_ceramic_mug: {
    id: "curved_ceramic_mug",
    nameZh: "溫熱陶瓷馬克杯身印刷",
    promptInstruction:
      "printed directly onto the curved front surface of the cream-white ceramic coffee mug in clean, understated dark-charcoal Ming/serif typography, curving naturally with the mug's cylindrical surface and lighting",
  },
  vintage_handwritten_note: {
    id: "vintage_handwritten_note",
    nameZh: "古典木桌上的手寫信箋小卡",
    promptInstruction:
      "written in neat dark fountain-pen calligraphy on a small aged cream card propped beside the coffee cup on the wooden desk, painted in the same oil brushstrokes",
  },
  antique_book_cover: {
    id: "antique_book_cover",
    nameZh: "復古精裝書封面燙印",
    promptInstruction:
      "subtly gold-foil embossed onto the linen cover of a vintage hardcover book resting on the wooden desk beside the morning coffee",
  },
  toast_strawberry_jam: {
    id: "toast_strawberry_jam",
    nameZh: "厚片吐司上的亮面草莓果醬字",
    promptInstruction:
      "carefully painted in glossy ruby-red strawberry jam (with tiny real jam seeds and light reflections) right across the toasted golden surface of the thick shokupan bread",
  },
  toast_scorch_mark: {
    id: "toast_scorch_mark",
    nameZh: "現烤厚片吐司的微焦壓紋",
    promptInstruction:
      "gently branded as a crisp golden-brown toasted press mark directly onto the warm fluffy surface of the freshly toasted bread slice beside a melting pat of butter",
  },
  latte_cocoa_foam: {
    id: "latte_cocoa_foam",
    nameZh: "拿鐵奶泡上的可可粉拉花字",
    promptInstruction:
      "cleanly dusted in rich dark cocoa powder onto the smooth velvety microfoam surface of the steaming latte in the ceramic cup viewed at a clear angle",
  },
  miniature_sticky_note: {
    id: "miniature_sticky_note",
    nameZh: "微縮場景裡的小黃便利貼",
    promptInstruction:
      "handwritten in crisp dark ink on a tiny pale-butter-yellow sticky note stuck naturally onto the espresso machine or cork coaster in the miniature scene",
  },
  foggy_window_condensation: {
    id: "foggy_window_condensation",
    nameZh: "起霧晨間窗戶上的手寫水霧字",
    promptInstruction:
      "clearly traced in the misty morning condensation on the sunlit glass windowpane, with warm golden morning light glowing through the wiped-clear strokes and tiny water droplets around the edges",
  },
  desk_sticky_note: {
    id: "desk_sticky_note",
    nameZh: "書桌／床頭的柔和便利貼",
    promptInstruction:
      "neatly handwritten in dark ink on a small cream-yellow sticky note stuck on the edge of the nightstand mirror or laptop beside the alarm clock",
  },
  flip_desk_calendar: {
    id: "flip_desk_calendar",
    nameZh: "復古翻頁桌曆今日一頁",
    promptInstruction:
      "cleanly printed on the front page of a charming minimalist wooden flip desk calendar sitting on the sunlit table",
  },
  newspaper_corner: {
    id: "newspaper_corner",
    nameZh: "晨間報紙／雜誌內頁印刷",
    promptInstruction:
      "printed cleanly on the folded front corner of a morning Japanese/Taiwanese newspaper resting beside the coffee cup",
  },
  notebook_fountain_pen: {
    id: "notebook_fountain_pen",
    nameZh: "攤開的手帳鋼筆手寫字",
    promptInstruction:
      "written neatly in dark blue-black fountain pen ink on the open cream paper page of a linen-bound morning journal next to a resting brass fountain pen",
  },
  sunlit_wall_shadow: {
    id: "sunlit_wall_shadow",
    nameZh: "桌上手寫立牌與晨光長影",
    promptInstruction:
      "printed cleanly in refined charcoal typography on a small thick cotton-paper card standing in a minimalist brass clip holder on the sunlit oak desk",
  },
  linen_noren_curtain: {
    id: "linen_noren_curtain",
    nameZh: "門口亞麻暖簾布面印字",
    promptInstruction:
      "dyed cleanly onto the hanging indigo-or-cream linen noren doorway curtain of the morning shop, following the gentle natural folds of the fabric",
  },
  wooden_shop_sign: {
    id: "wooden_shop_sign",
    nameZh: "店門口溫潤木頭小招牌",
    promptInstruction:
      "carved or neatly painted onto a charming small hanging wooden plaque beside the sunlit shop entrance",
  },
  terrazzo_sunlight_shadow: {
    id: "terrazzo_sunlight_shadow",
    nameZh: "老宅窗台手工陶瓷杯／小木牌",
    promptInstruction:
      "neatly glazed in understated dark cobalt calligraphy onto the front of a handmade ceramic coffee cup resting on the sunlit terrazzo windowsill",
  },
};

export function loadHistory(historyPath) {
  if (!fs.existsSync(historyPath)) {
    return { records: [] };
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(historyPath, "utf8"));
    return Array.isArray(parsed?.records) ? parsed : { records: [] };
  } catch {
    return { records: [] };
  }
}

export function saveHistory(historyPath, history, maxRecords = 60) {
  fs.mkdirSync(path.dirname(historyPath), { recursive: true });
  const trimmed = {
    records: (history.records || []).slice(-maxRecords),
  };
  fs.writeFileSync(historyPath, JSON.stringify(trimmed, null, 2) + "\n", "utf8");
}

/**
 * Pick a style + compatible diegetic carrier avoiding recent repetitions.
 */
export function selectStyleAndCarrier(history, options = {}) {
  const { forcedStyleId = null, randomFn = Math.random } = options;
  const records = history?.records || [];

  const recentStyleIds = new Set(records.slice(-5).map((r) => r.styleId));
  const recentCarrierIds = new Set(records.slice(-5).map((r) => r.carrierId));

  let chosenStyle = null;
  if (forcedStyleId) {
    chosenStyle = ADULT_STYLES.find((s) => s.id === forcedStyleId);
    if (!chosenStyle) {
      const validIds = ADULT_STYLES.map((s) => s.id).join(", ");
      throw new Error(`找不到風格 "${forcedStyleId}"。可用風格：${validIds}`);
    }
  } else {
    const freshStyles = ADULT_STYLES.filter((s) => !recentStyleIds.has(s.id));
    const pool = freshStyles.length > 0 ? freshStyles : ADULT_STYLES;
    chosenStyle = pool[Math.floor(randomFn() * pool.length)];
  }

  const freshSeedCandidates = chosenStyle.sceneSeeds.filter((seedObj) =>
    seedObj.carriers.some((id) => !recentCarrierIds.has(id))
  );
  const seedPool =
    freshSeedCandidates.length > 0 ? freshSeedCandidates : chosenStyle.sceneSeeds;
  const chosenSeedObj = seedPool[Math.floor(randomFn() * seedPool.length)];

  const compatibleCarriers = chosenSeedObj.carriers
    .map((id) => DIEGETIC_CARRIERS[id])
    .filter(Boolean);
  const freshCarriers = compatibleCarriers.filter((c) => !recentCarrierIds.has(c.id));
  const carrierPool = freshCarriers.length > 0 ? freshCarriers : compatibleCarriers;
  const chosenCarrier = carrierPool[Math.floor(randomFn() * carrierPool.length)];

  return {
    style: chosenStyle,
    carrier: chosenCarrier,
    sceneSeed: chosenSeedObj.scene,
  };
}
