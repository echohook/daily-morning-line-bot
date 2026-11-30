import fs from "node:fs";
import path from "node:path";

/**
 * 30+ 大人系質感早安圖風格池（6 大視覺媒材 × 10 種鮮明風格）
 * 系統強制不同媒材大類輪替（連續至少 4 天不重複同媒材），且避免每天都只出現咖啡題材。
 */
export const ADULT_STYLES = [
  // === 1. photo（寫實底片攝影）===
  {
    id: "editorial_film_cafe",
    medium: "photo",
    mediumZh: "底片攝影",
    nameZh: "35mm 底片街角咖啡光影",
    artDirection:
      "Authentic 35mm Kodak Portra 400 film photography, Japanese lifestyle magazine editorial aesthetic (Kinfolk / POPEYE / BRUTUS), subtle film grain, golden morning sunlight casting delicate foliage shadows across glass and wood, refined understated tones.",
    sceneSeeds: [
      {
        theme: "urban_architecture",
        scene:
          "street-level view looking through the sunlit glass window of a quiet Tokyo or Taipei indie coffee shop as a barista pours steaming pour-over coffee inside",
        carriers: ["cafe_window_paint_marker", "sunlit_counter_shadow"],
      },
      {
        theme: "plants_home",
        scene:
          "quiet sunlit bookstore entrance in early morning light with warm amber interior lamps, potted olive trees outside, and a vintage wooden chalkboard sign",
        carriers: ["cafe_window_paint_marker", "tabletop_chalkboard"],
      },
    ],
    compatibleCarriers: [
      "cafe_window_paint_marker",
      "sunlit_counter_shadow",
      "tabletop_chalkboard",
    ],
  },
  {
    id: "taiwan_retro_morning",
    medium: "photo",
    mediumZh: "底片攝影",
    nameZh: "35mm 底片台味質感晨間",
    artDirection:
      "Cinematic 35mm analog film photography (inspired by Edward Yang gentle morning light and modern Taiwanese lifestyle magazines), nostalgic yet refined aesthetic, vintage window iron grilles, terrazzo tiles, soft natural morning light — tasteful and artistic, never tacky.",
    sceneSeeds: [
      {
        theme: "plants_home",
        scene:
          "early morning sunlight filtering through vintage Taiwanese decorative iron window grilles onto a warm terrazzo windowsill with potted ferns and a handmade ceramic teacup",
        carriers: ["terrazzo_ceramic_cup", "desk_sticky_note"],
      },
      {
        theme: "food_craft",
        scene:
          "a cozy sunlit corner of a modern-retro Taipei breakfast counter with warm wood, steam rising from a freshly cooked egg pancake plate, and a minimalist menu card",
        carriers: ["cafe_receipt_line", "tabletop_chalkboard"],
      },
    ],
    compatibleCarriers: [
      "terrazzo_ceramic_cup",
      "desk_sticky_note",
      "cafe_receipt_line",
      "tabletop_chalkboard",
    ],
  },

  // === 2. fine_art（古典油畫／版畫藝術）===
  {
    id: "classical_oil_humor",
    medium: "fine_art",
    mediumZh: "古典藝術／版畫",
    nameZh: "17 世紀古典油畫 × 擬人化動物反差幽默",
    artDirection:
      "Authentic 17th-century Dutch Golden Age classical oil painting on canvas (inspired by Rembrandt and Vermeer), rich visible impasto brushstrokes, subtle aged canvas weave, dramatic warm morning chiaroscuro window lighting, deep olive-umber and warm ochre museum palette. Zero cartoon elements; deadpan fine-art wit for adults 30+.",
    sceneSeeds: [
      {
        theme: "animal_wit",
        scene:
          "a dignified, sleep-deprived grey British Shorthair cat in a rumpled brown tweed blazer and loosened knitted tie holding a steaming ceramic mug with deadpan 'before my first coffee' eyes",
        carriers: ["curved_ceramic_mug"],
      },
      {
        theme: "animal_wit",
        scene:
          "a solemn, exhausted Shiba Inu in a vintage tailored wool coat sitting at an antique wooden desk in morning window light beside a small aged cream letter card and brass spectacles",
        carriers: ["vintage_handwritten_note", "curved_ceramic_mug"],
      },
      {
        theme: "animal_wit",
        scene:
          "a regal, half-awake capybara dressed in a velvet morning robe sitting beside a vintage linen hardcover book and an antique brass alarm clock in chiaroscuro sunrise light",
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
    id: "woodblock_modern_ukiyo",
    medium: "fine_art",
    mediumZh: "古典藝術／版畫",
    nameZh: "現代浮世繪木刻版畫 × 都市晨間",
    artDirection:
      "Modern Japanese woodblock print (shin-hanga / contemporary printmaking) aesthetic on textured handmade washi paper, crisp carved woodgrain texture, restrained indigo, warm persimmon, moss green, and cream inks. Sophisticated gallery-print quality with modern everyday charm.",
    sceneSeeds: [
      {
        theme: "commute_city",
        scene:
          "a tranquil modern Taipei or Kyoto alleyway corner at dawn with warm lantern light glowing from a corner bakery, a cyclist gliding past under morning trees, and a hanging linen noren curtain",
        carriers: ["linen_noren_curtain", "wooden_shop_sign"],
      },
      {
        theme: "animal_wit",
        scene:
          "a serene open-air cedar hot spring at sunrise in crisp mountain mist where a relaxed capybara balances a folded white towel on its head beside a small wooden bathhouse plaque",
        carriers: ["wooden_shop_sign"],
      },
    ],
    compatibleCarriers: ["linen_noren_curtain", "wooden_shop_sign"],
  },

  // === 3. miniature_3d（手工立體微縮定格）===
  {
    id: "claymation_miniature",
    medium: "miniature_3d",
    mediumZh: "立體微縮模型",
    nameZh: "手工黏土微縮定格攝影",
    artDirection:
      "Handcrafted miniature stop-motion claymation diorama photography (inspired by Japanese miniature craft and Aardman stop-motion), visible tactile fingerprint textures on polymer clay, warm morning natural window light, macro lens shallow depth of field, cozy high-craft tactile charm.",
    sceneSeeds: [
      {
        theme: "food_craft",
        scene:
          "two tiny handcrafted clay bear figures in striped morning pajamas standing on a ceramic plate with a thick golden slice of Japanese shokupan toast and a tiny jar of ruby-red strawberry jam",
        carriers: ["toast_strawberry_jam", "toast_scorch_mark"],
      },
      {
        theme: "animal_wit",
        scene:
          "a tiny handmade polymer-clay dachshund wearing miniature round glasses sitting on a wooden kitchen counter beside a freshly toasted baguette slice and a tiny yellow sticky note",
        carriers: ["miniature_sticky_note", "toast_scorch_mark"],
      },
      {
        theme: "food_craft",
        scene:
          "tiny handcrafted clay chef figures working on a sunlit breakfast plate beside a sunny-side-up fried egg and a warm ceramic cup of latte with velvety microfoam",
        carriers: ["latte_cocoa_foam", "miniature_sticky_note"],
      },
    ],
    compatibleCarriers: [
      "toast_strawberry_jam",
      "toast_scorch_mark",
      "latte_cocoa_foam",
      "miniature_sticky_note",
    ],
  },
  {
    id: "isometric_diorama",
    medium: "miniature_3d",
    mediumZh: "立體微縮模型",
    nameZh: "精緻等角建築微縮模型屋（Isometric Diorama）",
    artDirection:
      "Ultra-detailed isometric miniature architectural diorama cutaway (like a handcrafted Japanese architectural scale model / museum tilt-shift miniature), warm golden morning interior lighting, crisp matte textures, rich storytelling details, refined color grading for design-loving adults.",
    sceneSeeds: [
      {
        theme: "urban_architecture",
        scene:
          "a cutaway miniature model of a cozy two-story vintage vinyl-record shop and upstairs loft opening at sunrise, warm amber glow inside, tiny plants on the balcony, and a hanging wooden sign by the glass entrance",
        carriers: ["wooden_shop_sign", "cafe_window_paint_marker"],
      },
      {
        theme: "plants_home",
        scene:
          "a cutaway sunlit rooftop greenhouse apartment studio with shelves of succulents, a lazy cat stretching on a rug, and a tiny wooden flip calendar on the workbench",
        carriers: ["flip_desk_calendar", "tabletop_chalkboard"],
      },
    ],
    compatibleCarriers: [
      "wooden_shop_sign",
      "cafe_window_paint_marker",
      "flip_desk_calendar",
      "tabletop_chalkboard",
    ],
  },

  // === 4. comic（獨立漫畫／歐漫雜誌插畫）===
  {
    id: "risograph_indie_comic",
    medium: "comic",
    mediumZh: "獨立漫畫／插畫",
    nameZh: "雜誌感獨立漫畫 × Risograph 孔版印刷",
    artDirection:
      "Stylish modern Japanese indie comic / magazine column illustration with authentic Risograph print texture, crisp expressive ink linework, slight halftone grain, tasteful muted mid-century palette (warm cream, sage teal, ochre yellow, terracotta). Relatable witty everyday adult humor — zero childish kawaii clichés.",
    sceneSeeds: [
      {
        theme: "everyday_humor",
        scene:
          "a cozy slightly messy apartment bedroom where a sleepy adult is rolled up like a burrito in a duvet reaching lazily for a ringing vintage alarm clock while a smug tuxedo cat sits by the misty sunlit window",
        carriers: ["foggy_window_condensation", "desk_sticky_note"],
      },
      {
        theme: "everyday_humor",
        scene:
          "a quiet morning home-office desk bathed in golden diagonal light where a half-awake adult stares blankly at a laptop screen next to a vintage wooden flip desk calendar",
        carriers: ["flip_desk_calendar", "desk_sticky_note"],
      },
    ],
    compatibleCarriers: [
      "foggy_window_condensation",
      "desk_sticky_note",
      "flip_desk_calendar",
    ],
  },
  {
    id: "ligne_claire_euro_comic",
    medium: "comic",
    mediumZh: "獨立漫畫／插畫",
    nameZh: "法式清線漫畫（Ligne Claire 復古歐漫風）",
    artDirection:
      "Classic European Ligne Claire editorial comic illustration (inspired by Moebius, Hergé, and The New Yorker magazine covers), ultra-clean uniform black ink outlines, flat luminous retro color fills, crisp geometric morning shadows, witty sophisticated urban storytelling for adults 30+.",
    sceneSeeds: [
      {
        theme: "commute_city",
        scene:
          "an elevated city commuter train platform bathed in crisp golden morning light where an anthropomorphic Shiba Inu in a tailored trench coat holds a folded morning newspaper waiting for the train",
        carriers: ["newspaper_corner", "station_led_sign"],
      },
      {
        theme: "urban_architecture",
        scene:
          "a charming sunlit European-meets-Taipei street corner florist shop opening at 7:30 AM, buckets of eucalyptus and tulips on the sidewalk, a cyclist passing by, and a crisp shop awning sign",
        carriers: ["wooden_shop_sign", "tabletop_chalkboard"],
      },
    ],
    compatibleCarriers: [
      "newspaper_corner",
      "station_led_sign",
      "wooden_shop_sign",
      "tabletop_chalkboard",
    ],
  },

  // === 5. pixel_retro（復古溫暖像素藝術）===
  {
    id: "cozy_pixel_art",
    medium: "pixel_retro",
    mediumZh: "像素藝術",
    nameZh: "精緻 16-bit 溫暖晨間像素藝術（Pixel Art）",
    artDirection:
      "Masterful high-resolution 16-bit / 32-bit retro Japanese pixel art illustration (inspired by studio-grade cozy indie game backgrounds like Coffee Talk or A Short Hike), crisp intentional pixel clusters, glowing dithered golden sunrise gradients, nostalgic yet ultra-refined atmospheric lighting.",
    sceneSeeds: [
      {
        theme: "commute_city",
        scene:
          "a nostalgic pixel-art morning train carriage interior looking out the wide windows over glowing sunlit city rooftops and a distant river, with a warm glowing amber LED destination banner above the train door",
        carriers: ["station_led_sign"],
      },
      {
        theme: "plants_home",
        scene:
          "a cozy pixel-art rooftop apartment balcony at sunrise filled with potted monstera and hanging vines, a calico cat sitting on the wooden railing, and a glowing warm retro tabletop sign beside a teacup",
        carriers: ["wooden_shop_sign", "foggy_window_condensation"],
      },
    ],
    compatibleCarriers: [
      "station_led_sign",
      "wooden_shop_sign",
      "foggy_window_condensation",
    ],
  },

  // === 6. craft_tactile（實體手作工藝：刺繡／立體紙雕）===
  {
    id: "embroidery_papercut_craft",
    medium: "craft_tactile",
    mediumZh: "織物刺繡／紙雕手作",
    nameZh: "手工亞麻刺繡／立體紙雕工藝風",
    artDirection:
      "Photorealistic macro studio photograph of tactile handmade textile & craft art — natural woven oatmeal linen fabric stretched inside a warm beechwood embroidery hoop, intricate raised cotton thread stitches with visible fiber texture, bathed in soft natural morning window sunlight. Refined artisan craft aesthetic for adults 30+.",
    sceneSeeds: [
      {
        theme: "animal_wit",
        scene:
          "an artisan beechwood embroidery hoop resting on a sunlit oak table, featuring finely hand-stitched threads depicting a sleepy stretching ginger cat beside delicate olive branches on textured oatmeal linen",
        carriers: ["linen_embroidery_stitch"],
      },
      {
        theme: "plants_home",
        scene:
          "an intricate multi-layered handmade paper-cut shadow-box light craft (warm cream, sage, and golden ochre textured cardstock layers) glowing softly with warm morning LED light, depicting sunlit apartment windows, houseplants, and a soaring morning bird",
        carriers: ["papercut_cutout_letters"],
      },
    ],
    compatibleCarriers: ["linen_embroidery_stitch", "papercut_cutout_letters"],
  },
];

/**
 * 場景物理文字載體庫（確保「早安」自然融入物理世界，而非浮在畫面上的標題字）
 */
export const DIEGETIC_CARRIERS = {
  cafe_window_paint_marker: {
    id: "cafe_window_paint_marker",
    nameZh: "玻璃窗手寫白漆字",
    promptInstruction:
      "neatly hand-lettered directly on the sunlit glass windowpane in matte white artisan paint-marker, catching morning light and casting a soft subtle shadow behind the glass",
  },
  sunlit_counter_shadow: {
    id: "sunlit_counter_shadow",
    nameZh: "陽光穿過玻璃投射在桌面的字影",
    promptInstruction:
      "written in crisp white paint on the sunny glass window so that both the glass lettering and its natural warm sunlight shadow onto the wooden counter are visible",
  },
  cafe_receipt_line: {
    id: "cafe_receipt_line",
    nameZh: "早餐店溫熱收據／點餐小卡",
    promptInstruction:
      "cleanly printed in dark charcoal ink on a minimalist textured cream order card / receipt resting naturally on the wooden counter",
  },
  tabletop_chalkboard: {
    id: "tabletop_chalkboard",
    nameZh: "復古木框迷你小黑板",
    promptInstruction:
      "written neatly in crisp white chalk handwriting on a small dark-slate wooden chalkboard sign resting naturally in the foreground",
  },
  terrazzo_ceramic_cup: {
    id: "terrazzo_ceramic_cup",
    nameZh: "老宅窗台手工陶瓷杯釉字",
    promptInstruction:
      "neatly glazed in understated dark cobalt calligraphy onto the front of a handmade ceramic teacup resting on the sunlit terrazzo windowsill",
  },
  curved_ceramic_mug: {
    id: "curved_ceramic_mug",
    nameZh: "溫熱陶瓷馬克杯身印刷",
    promptInstruction:
      "printed directly onto the curved front surface of the cream-white ceramic mug in clean, understated dark-charcoal Ming/serif typography, curving naturally with the mug's cylindrical surface and oil-paint lighting",
  },
  vintage_handwritten_note: {
    id: "vintage_handwritten_note",
    nameZh: "古典木桌上的手寫信箋小卡",
    promptInstruction:
      "written in neat dark fountain-pen calligraphy on a small aged cream card propped on the wooden desk, rendered in the same authentic brushwork",
  },
  antique_book_cover: {
    id: "antique_book_cover",
    nameZh: "復古精裝書封面燙印",
    promptInstruction:
      "subtly gold-foil embossed onto the linen cover of a vintage hardcover book resting on the wooden desk",
  },
  linen_noren_curtain: {
    id: "linen_noren_curtain",
    nameZh: "門口亞麻暖簾布面印字",
    promptInstruction:
      "dyed cleanly onto the hanging indigo-or-cream linen noren doorway curtain, following the gentle natural folds of the fabric",
  },
  wooden_shop_sign: {
    id: "wooden_shop_sign",
    nameZh: "溫潤木頭小招牌／木牌",
    promptInstruction:
      "carved or neatly painted onto a charming small hanging wooden plaque integrated naturally into the scene architecture",
  },
  toast_strawberry_jam: {
    id: "toast_strawberry_jam",
    nameZh: "厚片吐司上的亮面草莓果醬字",
    promptInstruction:
      "carefully painted in glossy ruby-red strawberry jam (with tiny real jam seeds and light reflections) right across the toasted golden surface of the thick shokupan bread",
  },
  toast_scorch_mark: {
    id: "toast_scorch_mark",
    nameZh: "現烤吐司的微焦壓紋",
    promptInstruction:
      "gently branded as a crisp golden-brown toasted press mark directly onto the warm fluffy surface of the freshly toasted bread slice",
  },
  latte_cocoa_foam: {
    id: "latte_cocoa_foam",
    nameZh: "拿鐵奶泡上的可可粉拉花字",
    promptInstruction:
      "cleanly dusted in rich dark cocoa powder onto the smooth velvety microfoam surface of the steaming latte viewed at a clear readable angle",
  },
  miniature_sticky_note: {
    id: "miniature_sticky_note",
    nameZh: "微縮場景裡的小黃便利貼",
    promptInstruction:
      "handwritten in crisp dark ink on a tiny pale-butter-yellow sticky note stuck naturally inside the miniature scene",
  },
  foggy_window_condensation: {
    id: "foggy_window_condensation",
    nameZh: "起霧晨間窗戶上的水霧手寫字",
    promptInstruction:
      "clearly traced in the misty morning condensation on the sunlit glass windowpane, with warm golden light glowing through the wiped-clear strokes and tiny water droplets around the edges",
  },
  desk_sticky_note: {
    id: "desk_sticky_note",
    nameZh: "書桌／窗邊的柔和便利貼",
    promptInstruction:
      "neatly handwritten in dark ink on a small cream-yellow sticky note stuck naturally on the edge of the desk, nightstand, or window frame",
  },
  flip_desk_calendar: {
    id: "flip_desk_calendar",
    nameZh: "復古翻頁桌曆今日一頁",
    promptInstruction:
      "cleanly printed on the front page of a charming minimalist wooden flip desk calendar sitting naturally in the scene",
  },
  newspaper_corner: {
    id: "newspaper_corner",
    nameZh: "晨間報紙版頭印刷",
    promptInstruction:
      "cleanly printed in classic dark serif ink on the folded front corner of the morning newspaper held by the character",
  },
  station_led_sign: {
    id: "station_led_sign",
    nameZh: "電車／車站復古橘光 LED 跑馬燈",
    promptInstruction:
      "glowing cleanly in crisp warm amber dot-matrix LED characters on the retro commuter train / station destination display board inside the scene",
  },
  linen_embroidery_stitch: {
    id: "linen_embroidery_stitch",
    nameZh: "亞麻布面手工立體刺繡針線字",
    promptInstruction:
      "meticulously hand-embroidered in raised dark forest-green or terracotta satin-stitch cotton thread directly onto the woven oatmeal linen fabric inside the wooden hoop, with visible individual thread texture and tiny shadows",
  },
  papercut_cutout_letters: {
    id: "papercut_cutout_letters",
    nameZh: "立體紙雕光影盒鏤空剪紙字",
    promptInstruction:
      "delicately precision-cut as clean silhouette paper-cut typography into one of the warm backlit textured cardstock layers inside the shadow-box diorama, casting crisp layered micro-shadows",
  },
};

const STYLE_BY_ID = new Map(ADULT_STYLES.map((s) => [s.id, s]));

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

function resolveRecordMedium(record) {
  if (record?.medium) return record.medium;
  const known = STYLE_BY_ID.get(record?.styleId);
  if (known) return known.medium;
  // Backward compatibility for legacy style IDs (e.g. kinfolk_still_life was photographic)
  if (record?.styleId === "kinfolk_still_life") return "photo";
  return null;
}

/**
 * Multi-layer anti-repeat selector:
 *   1. Hard Medium Family cooldown (last 4 runs never share the same visual medium!)
 *   2. Hard Style ID cooldown (last 7 runs never repeat exact style)
 *   3. Subject Theme cooldown (avoid repeating last 2 runs' subject themes)
 *   4. Diegetic Text Carrier cooldown (avoid repeating last 5 runs' carriers)
 */
export function selectStyleAndCarrier(history, options = {}) {
  const { forcedStyleId = null, randomFn = Math.random } = options;
  const records = history?.records || [];

  const recentMediums = new Set(records.slice(-4).map(resolveRecordMedium).filter(Boolean));
  const lastMedium = records.length > 0 ? resolveRecordMedium(records[records.length - 1]) : null;
  const recentStyleIds = new Set(records.slice(-7).map((r) => r.styleId));
  const recentThemes = new Set(records.slice(-2).map((r) => r.theme).filter(Boolean));
  const recentCarrierIds = new Set(records.slice(-5).map((r) => r.carrierId));

  let chosenStyle = null;
  if (forcedStyleId) {
    chosenStyle = ADULT_STYLES.find((s) => s.id === forcedStyleId);
    if (!chosenStyle) {
      const validIds = ADULT_STYLES.map((s) => s.id).join(", ");
      throw new Error(`找不到風格 "${forcedStyleId}"。可用風格：${validIds}`);
    }
  } else {
    // Priority 1: Fresh medium (not in last 4) AND fresh style (not in last 7)
    let pool = ADULT_STYLES.filter(
      (s) => !recentMediums.has(s.medium) && !recentStyleIds.has(s.id)
    );
    // Priority 2: Fresh medium (not in last 4)
    if (pool.length === 0) {
      pool = ADULT_STYLES.filter((s) => !recentMediums.has(s.medium));
    }
    // Priority 3: Different from immediately preceding medium AND fresh style
    if (pool.length === 0 && lastMedium) {
      pool = ADULT_STYLES.filter((s) => s.medium !== lastMedium && !recentStyleIds.has(s.id));
    }
    // Priority 4: Any style different from immediately preceding medium
    if (pool.length === 0 && lastMedium) {
      pool = ADULT_STYLES.filter((s) => s.medium !== lastMedium);
    }
    if (pool.length === 0) pool = ADULT_STYLES;

    // Prefer styles that have at least one sceneSeed with a fresh subject theme
    const themeFreshStyles = pool.filter((s) =>
      s.sceneSeeds.some((seedObj) => !recentThemes.has(seedObj.theme))
    );
    const finalStylePool = themeFreshStyles.length > 0 ? themeFreshStyles : pool;
    chosenStyle = finalStylePool[Math.floor(randomFn() * finalStylePool.length)];
  }

  // Pick sceneSeed preferring fresh subject theme AND fresh carrier
  let seedPool = chosenStyle.sceneSeeds.filter(
    (seedObj) =>
      !recentThemes.has(seedObj.theme) &&
      seedObj.carriers.some((id) => !recentCarrierIds.has(id))
  );
  if (seedPool.length === 0) {
    seedPool = chosenStyle.sceneSeeds.filter((seedObj) => !recentThemes.has(seedObj.theme));
  }
  if (seedPool.length === 0) {
    seedPool = chosenStyle.sceneSeeds.filter((seedObj) =>
      seedObj.carriers.some((id) => !recentCarrierIds.has(id))
    );
  }
  if (seedPool.length === 0) seedPool = chosenStyle.sceneSeeds;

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
    theme: chosenSeedObj.theme,
  };
}
