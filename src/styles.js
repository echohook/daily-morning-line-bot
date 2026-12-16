import fs from "node:fs";
import path from "node:path";

/**
 * 30+ 大人系質感早安圖風格池（15 大截然不同視覺媒材，連續 12 天以上絕不重複同媒材！）
 * 再搭配每週 2~3 次「AI 原創驚喜日（Wildcard Mode）」，達成連發一整年天天猜不到明天畫風。
 */
export const ADULT_STYLES = [
  {
    id: "editorial_film_cafe",
    medium: "film_photo",
    mediumZh: "35mm 底片攝影",
    nameZh: "35mm 底片街角晨光攝影",
    artDirection:
      "Authentic 35mm Kodak Portra 400 film photography, Japanese lifestyle magazine editorial aesthetic (Kinfolk / POPEYE / BRUTUS), subtle film grain, golden morning sunlight casting delicate shadows across glass and wood, refined understated tones paired with dry deadpan surreal or observational humor.",
    sceneSeeds: [
      {
        theme: "urban_architecture",
        scene:
          "street-level view looking through the sunlit glass window of a quiet Tokyo or Taipei indie coffee shop where a solemn French bulldog wearing a tiny knitted vest sits upright on a wooden barstool beside an untouched espresso, staring judgmentally out at rushing commuters like a weary executive after an early board meeting",
        carriers: ["cafe_window_paint_marker", "sunlit_counter_shadow"],
      },
      {
        theme: "plants_home",
        scene:
          "early morning sunlight filtering through vintage Taiwanese decorative iron window grilles onto a warm terrazzo windowsill where a plump calico cat lies dramatically sprawled flat on its back across a sunlit newspaper with utterly blank eyes, ignoring a handmade ceramic teacup and potted ferns beside it",
        carriers: ["terrazzo_ceramic_cup", "desk_sticky_note"],
      },
      {
        theme: "everyday_humor",
        scene:
          "right down the center of a sunlit Taiwanese traditional morning vegetable market lined with bok choy, tomatoes, and hanging red plastic bags, a solemn medieval knight in full polished silver plate armor carefully squeezes a cantaloupe with armored gauntlets while a smiling local fruit vendor hands over a paper bag beside a hanging wooden stall sign",
        carriers: ["wooden_shop_sign", "street_signpost"],
      },
      {
        theme: "animal_wit",
        scene:
          "sunlit golden-hour 35mm street photograph of a stately snow-white alpaca wearing vintage tortoiseshell reading glasses sitting calmly in the passenger seat of a parked 1970s mint-green European station wagon under leafy morning trees, politely waiting right above the car's front vintage license plate",
        carriers: ["vintage_license_plate", "street_signpost"],
      },
      {
        theme: "food_craft",
        scene:
          "elevated 45-degree editorial surrealist macro photograph of a thick white porcelain breakfast bowl on a weathered oak table in golden morning window light; inside the swirling golden miso soup, a miniature wooden gondolier calmly paddles a tiny gondola past floating tofu icebergs and green-onion lily pads",
        carriers: ["ceramic_plate_glaze", "curved_ceramic_mug"],
      },
      {
        theme: "everyday_humor",
        scene:
          "sunlit morning courtyard of a historic temple park where four ancient weathered stone statues sit dead-seriously around a wooden park table playing a heated game of Chinese chess with steaming teacups, one statue stroking its stone chin in deep strategic agony beside a tiny red embroidered tabletop pennant flag",
        carriers: ["tabletop_pennant_flag", "wooden_shop_sign"],
      },
      {
        theme: "animal_wit",
        scene:
          "sunlit contemporary white-cube art museum gallery photographed on 35mm film, where a solemn golden retriever wearing a miniature museum security badge sits upright staring in deep philosophical awe at an empty gilded picture frame while curious visitors watch behind velvet stanchions beside minimalist 3D gallery wall letters",
        carriers: ["gallery_wall_3d_letters"],
      },
      {
        theme: "food_craft",
        scene:
          "cinematic high-speed morning street-kitchen photograph in golden steam and dramatic wok flames where a dead-serious orange-and-white cat master chef in a crisp white toque and apron tosses sizzling golden noodles, eggs, and scallions high into the air so the mid-air tossed ingredients playfully form clear Traditional Chinese characters",
        carriers: ["midair_wok_steam_food", "wooden_shop_sign"],
      },
      {
        theme: "animal_wit",
        scene:
          "National-Geographic-grade golden-hour macro wildlife photograph on a mossy, dew-drenched forest floor with warm sunlit bokeh and fallen autumn leaves, where a wild hermit crab crawls solemnly across wet bark wearing an intricate weathered white, cobalt-blue, and ochre-yellow aerospace-capsule armor shell complete with micro panel lines, chipped paint wear, and crisp technical livery markings",
        carriers: ["bio_mecha_livery_decal"],
      },
      {
        theme: "plants_home",
        scene:
          "razor-sharp morning macro wildlife photograph of a real garden snail gliding peacefully along a sunlit mossy cedar branch beside sparkling dewdrops, its spiral shell seamlessly styled as weathered vintage racing-car and bullet-train enameled metal paneling with micro-rivets, worn racing stripes, and crisp industrial livery decals",
        carriers: ["bio_mecha_livery_decal"],
      },
    ],
    compatibleCarriers: [
      "cafe_window_paint_marker",
      "sunlit_counter_shadow",
      "terrazzo_ceramic_cup",
      "desk_sticky_note",
      "wooden_shop_sign",
      "street_signpost",
      "vintage_license_plate",
      "ceramic_plate_glaze",
      "curved_ceramic_mug",
      "tabletop_pennant_flag",
      "gallery_wall_3d_letters",
      "midair_wok_steam_food",
      "bio_mecha_livery_decal",
    ],
  },
  {
    id: "classical_oil_humor",
    medium: "oil_painting",
    mediumZh: "古典油畫",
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
          "a solemn 17th-century nobleman Shiba Inu in a tailored wool coat and brass spectacles sitting dramatically at an antique wooden desk in Rembrandt window light, resting its chin heavily on a stack of unopened morning letters beside a small aged cream card as if contemplating the meaning of waking up early",
        carriers: ["vintage_handwritten_note", "antique_book_cover"],
      },
      {
        theme: "everyday_humor",
        scene:
          "a dramatic chiaroscuro museum oil portrait of a deeply exhausted raccoon covering one half of its face with its paw in sheer morning despair while gripping a steaming dark ceramic coffee mug with the other paw",
        carriers: ["curved_ceramic_mug", "vintage_handwritten_note"],
      },
      {
        theme: "animal_wit",
        scene:
          "a richly textured Rembrandt-lit antique wooden library where a solemn spectacled owl sits behind a massive leather-bound hardcover book propped open on a study desk beside an amber reading lamp and a steaming porcelain cup",
        carriers: ["antique_book_cover", "vintage_handwritten_note"],
      },
      {
        theme: "everyday_humor",
        scene:
          "a dramatic chiaroscuro 17th-century Dutch oil painting of a solemn antique brass-helmet deep-sea diver sitting quietly at a sunlit oak breakfast table delicately watering a single tiny potted succulent with a silver teaspoon beside a miniature embroidered tabletop pennant",
        carriers: ["tabletop_pennant_flag", "vintage_handwritten_note"],
      },
      {
        theme: "animal_wit",
        scene:
          "sunlit cluttered painter's studio photograph featuring a wooden easel holding a fresh, swirling Van-Gogh-inspired thick palette-knife impasto oil painting of a wide-eyed nocturnal owl gazing at golden morning swirls, surrounded by paint-stained brushes, wooden palette, and squeezed cadmium-yellow oil paint tubes",
        carriers: ["impasto_oil_paint_strokes", "vintage_handwritten_note"],
      },
    ],
    compatibleCarriers: [
      "curved_ceramic_mug",
      "vintage_handwritten_note",
      "antique_book_cover",
      "tabletop_pennant_flag",
      "impasto_oil_paint_strokes",
    ],
  },
  {
    id: "claymation_miniature",
    medium: "claymation",
    mediumZh: "手工黏土微縮",
    nameZh: "手工黏土微縮定格攝影",
    artDirection:
      "Handcrafted miniature stop-motion claymation diorama photography (inspired by Japanese miniature craft and Aardman stop-motion), visible tactile fingerprint textures on polymer clay, warm morning natural window light, macro lens shallow depth of field, deadpan tactile visual wit.",
    sceneSeeds: [
      {
        theme: "food_craft",
        scene:
          "two tiny handcrafted polymer-clay bear figures in striped morning pajamas looking utterly solemn like mountain climbers as they heroically push an oversized roasted coffee bean up a steep golden slice of Japanese shokupan toast on a ceramic plate beside a tiny jar of ruby-red strawberry jam",
        carriers: ["toast_strawberry_jam", "toast_scorch_mark"],
      },
      {
        theme: "animal_wit",
        scene:
          "a tiny handmade polymer-clay dachshund wearing miniature round spectacles and a lopsided bathrobe sitting wide-eyed on a wooden kitchen counter, solemnly trying to prop its sleepy eyelids open beside a freshly toasted baguette slice and a tiny yellow sticky note",
        carriers: ["miniature_sticky_note", "toast_scorch_mark"],
      },
      {
        theme: "everyday_humor",
        scene:
          "a sunny Antarctic miniature stop-motion diorama where one smug handcrafted clay penguin wearing cool dark sunglasses reclines lazily in a striped beach chair under a tiny red-and-white umbrella sipping orange juice while dozens of obedient clay penguins stand shivering in neat rows behind it beside a carved wooden sign",
        carriers: ["wooden_shop_sign", "miniature_sticky_note"],
      },
      {
        theme: "food_craft",
        scene:
          "a bustling stop-motion claymation breakfast construction site bathed in golden sunlight where tiny hard-hat clay calico cats operate miniature yellow tower cranes and wooden scaffolding to hoist a giant pat of melting butter onto a ten-story pancake skyscraper beside a vintage glass syrup bottle",
        carriers: ["beverage_bottle_label", "miniature_sticky_note"],
      },
      {
        theme: "plants_home",
        scene:
          "a poetic museum-grade 3D bas-relief mixed-media clay art panel photographed straight-on in warm raking side-light, featuring thick finger-smeared slate-teal clay sky swirls and a concentric marigold-amber rising sun behind a giant gnarled driftwood-clay mountain turtle blooming with hand-pinched terracotta clay blossoms, while a tiny vivid vermilion crocheted-yarn cat sits serenely on a curling sculpted branch gazing up at the sunrise",
        carriers: ["clay_bas_relief_sculpture"],
      },
    ],
    compatibleCarriers: [
      "toast_strawberry_jam",
      "toast_scorch_mark",
      "miniature_sticky_note",
      "wooden_shop_sign",
      "beverage_bottle_label",
      "clay_bas_relief_sculpture",
    ],
  },
  {
    id: "risograph_indie_comic",
    medium: "risograph_comic",
    mediumZh: "孔版印刷漫畫",
    nameZh: "日系雜誌感獨立漫畫 × Risograph 孔版印刷",
    artDirection:
      "Stylish modern Japanese indie comic / magazine column illustration with authentic Risograph print texture, crisp expressive ink linework, slight halftone grain, tasteful muted mid-century palette (warm cream, sage teal, ochre yellow, terracotta). Relatable witty everyday adult humor — zero childish kawaii clichés.",
    sceneSeeds: [
      {
        theme: "everyday_humor",
        scene:
          "a cozy slightly messy apartment bedroom where a sleepy adult is rolled tightly like a sushi burrito in a duvet reaching one dramatic arm toward a ringing vintage alarm clock while a smug tuxedo cat watches judgmentally from the misty sunlit window",
        carriers: ["foggy_window_condensation", "desk_sticky_note"],
      },
      {
        theme: "everyday_humor",
        scene:
          "a quiet morning home-office desk bathed in golden diagonal light where a half-awake adult absent-mindedly starts pouring steaming coffee onto the bottom of an upside-down ceramic mug while a deadpan potted cactus and a vintage wooden flip desk calendar witness the tragedy",
        carriers: ["flip_desk_calendar", "desk_sticky_note"],
      },
      {
        theme: "commute_city",
        scene:
          "inside the front cabin of a sunlit morning commuter car, a remarkably focused tabby cat sits upright in the driver's seat gripping the steering wheel with one paw while casually holding a chilled morning coffee can in the other, beside a small note stuck to the dashboard",
        carriers: ["desk_sticky_note", "foggy_window_condensation"],
      },
    ],
    compatibleCarriers: [
      "foggy_window_condensation",
      "desk_sticky_note",
      "flip_desk_calendar",
    ],
  },
  {
    id: "new_yorker_cartoon",
    medium: "ink_cartoon",
    mediumZh: "鋼筆淡彩諷刺漫畫",
    nameZh: "《紐約客》雜誌風格鋼筆單格幽默漫畫",
    artDirection:
      "Sophisticated New Yorker magazine editorial single-panel cartoon, loose expressive fountain-pen ink hatching with subtle warm sepia and muted watercolor wash on textured cream cotton paper. Dry, intelligent 30+ urban wit — never cartoonish or juvenile.",
    sceneSeeds: [
      {
        theme: "commute_city",
        scene:
          "an elevated city commuter platform at 7:45 AM where a dignified gentleman-dog in a trench coat checks his wristwatch with raised eyebrows while holding a folded morning newspaper, surrounded by equally groggy commuters clutching oversized coffee cups",
        carriers: ["newspaper_corner", "station_led_sign"],
      },
      {
        theme: "everyday_humor",
        scene:
          "two sleepy office coworkers in smart-casual attire standing silently in front of a vintage office espresso machine like pilgrims awaiting sunrise, with a small note stuck to the machine",
        carriers: ["desk_sticky_note", "tabletop_chalkboard"],
      },
      {
        theme: "animal_wit",
        scene:
          "an underwater editorial ink-and-watercolor cartoon where a colossal great white shark opens its jaw wide in a dramatic morning yawn, while a tiny deadpan clownfish hovers calmly right inside the shark's mouth holding a minuscule morning newspaper",
        carriers: ["newspaper_corner", "sketchbook_page_corner"],
      },
      {
        theme: "plants_home",
        scene:
          "an airy, poetic wet-on-wet watercolor illustration on textured cotton paper with delicate indigo and warm ochre pigment bleeds, where a curious red fox, a gentle blue tapir, and a tiny pond heron gather quietly by a morning puddle beneath drifting autumn leaves",
        carriers: ["watercolor_pigment_wash", "sketchbook_page_corner"],
      },
    ],
    compatibleCarriers: [
      "newspaper_corner",
      "station_led_sign",
      "desk_sticky_note",
      "tabletop_chalkboard",
      "sketchbook_page_corner",
      "watercolor_pigment_wash",
    ],
  },
  {
    id: "anime_90s_cel",
    medium: "anime_cel",
    mediumZh: "90年代賽璐珞動畫",
    nameZh: "90 年代手繪賽璐珞動畫影格",
    artDirection:
      "Nostalgic 1990s theatrical Japanese hand-painted cel animation film still (Studio Ghibli / Makoto Shinkai painterly gouache backgrounds, subtle 35mm cel halation glow, crisp delicate hand-inked lines), epic golden-hour morning cinema lighting juxtaposed with deadpan everyday morning comedy for adults.",
    sceneSeeds: [
      {
        theme: "commute_city",
        scene:
          "interior of a retro coastal commuter train bathed in dramatic golden morning sunlight streaming across plush green seats, where a solemnly suited office worker and a plump orange tabby cat sitting side-by-side both stare out the misty train windowpane with identically blank, half-asleep expressions",
        carriers: ["foggy_window_condensation", "station_led_sign"],
      },
      {
        theme: "food_craft",
        scene:
          "a sunlit apartment kitchen counter lit like an epic anime showdown at dawn, where a groggy adult in rumpled pajamas and a wide-eyed cat both crouch tensely in deadpan focus staring down a vintage pop-up toaster waiting for the toast to spring up beside a small kitchen chalkboard",
        carriers: ["tabletop_chalkboard", "toast_scorch_mark"],
      },
      {
        theme: "everyday_humor",
        scene:
          "a sunlit rooftop hotel swimming pool overlooking a shimmering morning skyline, where a solemn 18th-century powdered-wig classical orchestra violinist floats serenely on a giant inflatable pink flamingo playing a morning sonata while two pelicans listen attentively beside a poolside wooden plaque",
        carriers: ["wooden_shop_sign", "tabletop_chalkboard"],
      },
      {
        theme: "urban_architecture",
        scene:
          "a colossal weathered vintage brass diving-bell submarine resting improbably atop a misty green mountain ridge at glowing golden sunrise, its top hatch open as a sleepy lighthouse keeper leans out holding a steaming tin mug beside a wooden trail signpost",
        carriers: ["wooden_shop_sign", "street_signpost"],
      },
      {
        theme: "urban_architecture",
        scene:
          "an epic golden-hour steampunk theatrical cel-animation wide shot of a majestic brass-and-canvas airship gliding serenely over a sunlit misty harbor city with flocks of seagulls and dramatic warm sunbeams illuminating bold calligraphy painted along its curved hull",
        carriers: ["airship_hull_calligraphy", "station_led_sign"],
      },
      {
        theme: "urban_architecture",
        scene:
          "a monumental sunlit industrial sci-fi hangar bay packed with steel catwalks, overhead yellow cranes, and tiny engineers sipping morning coffee on a maintenance gantry beside an original towering cobalt-and-white articulated giant mecha undergoing morning pre-flight checks with crisp aerospace markings stenciled on its shoulder armor",
        carriers: ["mecha_armor_stencil", "station_led_sign"],
      },
    ],
    compatibleCarriers: [
      "foggy_window_condensation",
      "station_led_sign",
      "tabletop_chalkboard",
      "toast_scorch_mark",
      "wooden_shop_sign",
      "street_signpost",
      "airship_hull_calligraphy",
      "mecha_armor_stencil",
    ],
  },
  {
    id: "needle_felt_crochet",
    medium: "wool_felt",
    mediumZh: "羊毛氈／毛線手作",
    nameZh: "手工羊毛氈／毛線鉤織微縮攝影",
    artDirection:
      "Macro studio photograph of handcrafted Japanese needle-felted wool and fine crochet miniatures, soft fuzzy merino wool fibers catching warm morning backlight, tactile wooden table surface, cozy shallow depth of field, refined craft-book aesthetic paired with adorable deadpan adult humor.",
    sceneSeeds: [
      {
        theme: "animal_wit",
        scene:
          "a handmade needle-felted wool chubby polar bear with messy bedhead fluff wearing a tiny crooked office shirt and loosened knit necktie, hugging a steaming miniature espresso cup nearly as big as its own face with utterly blank half-asleep eyes beside a small wooden plaque",
        carriers: ["wooden_shop_sign", "miniature_sticky_note"],
      },
      {
        theme: "food_craft",
        scene:
          "a whimsical knitted yarn breakfast set on a wooden tray where a tiny sleepy felted frog in a miniature knit bathrobe sits dramatically slumped against a giant crocheted croissant as if defeated by morning, beside a little linen coaster with stitched lettering",
        carriers: ["linen_embroidery_stitch", "miniature_sticky_note"],
      },
      {
        theme: "animal_wit",
        scene:
          "a handcrafted sunrise pasture diorama where a cheerful felted border collie and a whole crowd of fluffy merino-wool sheep lean eagerly over a miniature rustic wooden fence peering straight at the camera with wide curious eyes",
        carriers: ["wooden_fence_plank", "wooden_shop_sign"],
      },
      {
        theme: "plants_home",
        scene:
          "a tactile mixed-media bas-relief wall sculpture combining thick smeared ocean-teal clay waves, concentric glowing amber sun ridges, and gnarled sculpted clay branches blooming with pressed orange flowers, where a vivid hand-crocheted crimson-yarn barn owl perches quietly on a curved branch watching the dawn",
        carriers: ["clay_bas_relief_sculpture", "linen_embroidery_stitch"],
      },
    ],
    compatibleCarriers: [
      "wooden_shop_sign",
      "miniature_sticky_note",
      "linen_embroidery_stitch",
      "wooden_fence_plank",
      "clay_bas_relief_sculpture",
    ],
  },
  {
    id: "brick_miniature",
    medium: "brick_build",
    mediumZh: "大人系積木微縮",
    nameZh: "精緻大人系積木微縮建築場景",
    artDirection:
      "Crisp macro studio photograph of an intricate adult collector's interlocking plastic brick diorama (museum-grade architectural MOC build), subtle realistic plastic sheen and micro-bevels, warm golden morning side light casting long miniature shadows, deadpan architectural storytelling.",
    sceneSeeds: [
      {
        theme: "urban_architecture",
        scene:
          "a detailed miniature brick-built corner café opening in golden sunrise light, where five neatly suited brick minifigures queue solemnly like pilgrims outside the tiny espresso bar while the first customer raises both tiny arms in triumph holding a microscopic coffee cup beneath a crisp printed brick shop sign",
        carriers: ["brick_tile_sign", "wooden_shop_sign"],
      },
      {
        theme: "plants_home",
        scene:
          "a minimalist brick-built sunlit home desk diorama with a tiny brick espresso cup, miniature potted monstera, articulated desk lamp, and a tiny brick cat sitting squarely on top of the miniature laptop keyboard while a bewildered brick minifigure stares helplessly beside a smooth printed tile plaque",
        carriers: ["brick_tile_sign"],
      },
      {
        theme: "everyday_humor",
        scene:
          "an atmospheric sci-fi desert-planet miniature brick diorama bathed in warm twin-sunrise light, where a solemn obsidian-armored space-opera dark lord in a black brick cape sits cross-legged calmly reading a tiny hardcover book surrounded by two cute miniature brick teddy bears and a printed brick plaque",
        carriers: ["brick_tile_sign", "antique_book_cover"],
      },
      {
        theme: "everyday_humor",
        scene:
          "sunlit cluttered model-maker's wooden workbench bathed in dramatic golden window beams, where a bold low-poly faceted geometric resin sculpture of a fierce miniature armored lynx poses heroically amid tiny wrenches, paint jars, and soldering tools right behind fresh claw-carved lettering etched into the scarred timber bench",
        carriers: ["workbench_claw_carving", "brick_tile_sign"],
      },
    ],
    compatibleCarriers: [
      "brick_tile_sign",
      "wooden_shop_sign",
      "antique_book_cover",
      "workbench_claw_carving",
    ],
  },
  {
    id: "vinyl_swiss_graphic",
    medium: "retro_graphic",
    mediumZh: "復古黑膠／平面設計",
    nameZh: "復古黑膠唱片／包浩斯質感物件攝影",
    artDirection:
      "High-design editorial macro photograph blending mid-century Swiss / Japanese graphic design with tactile vintage analog objects (turntable vinyl record, vintage brass typewriter, or spiral artist sketchbook), warm golden morning window stripes across wood, razor-sharp modernist taste paired with surreal visual wit.",
    sceneSeeds: [
      {
        theme: "everyday_humor",
        scene:
          "overhead 45-degree shot of a classic walnut turntable spinning a matte black vinyl record in diagonal morning window sunlight, while a deadpan ginger cat's fluffy paw reaches into frame to gently press pause on the tonearm as if refusing to let the morning begin, framing the minimalist warm cream-and-terracotta center record label",
        carriers: ["vinyl_record_label"],
      },
      {
        theme: "urban_architecture",
        scene:
          "a vintage brass mechanical typewriter on a sunlit oak desk with a fresh sheet of textured cream cotton paper rolled into the platen, while a curious tortoiseshell cat casually rests one furry paw right onto the brass keys beside a steaming espresso cup, casting crisp morning shadows",
        carriers: ["typewriter_paper_sheet"],
      },
      {
        theme: "animal_wit",
        scene:
          "overhead editorial photograph of an open textured spiral sketchbook on a sunlit studio desk where a flock of hand-sketched graphite-and-ink origami cranes lift off the flat paper page in three-dimensional flight carrying a tiny steaming porcelain teacup toward the golden window light",
        carriers: ["sketchbook_page_corner"],
      },
    ],
    compatibleCarriers: [
      "vinyl_record_label",
      "typewriter_paper_sheet",
      "sketchbook_page_corner",
    ],
  },
  {
    id: "ceramic_pottery_art",
    medium: "ceramic_craft",
    mediumZh: "手工陶藝釉下彩",
    nameZh: "手工陶藝／青花釉下彩微距美學",
    artDirection:
      "Refined Japanese gallery craft photography (inspired by Mashiko / Hasami pottery studios), tactile speckled stoneware clay, delicate hand-brushed cobalt-blue sometsuke and iron-brown underglaze painting, bathed in crisp directional morning window light on raw flax linen and pale cedar wood. Museum-grade ceramic craft paired with dry, unexpected everyday humor.",
    sceneSeeds: [
      {
        theme: "food_craft",
        scene:
          "overhead 45-degree macro studio photograph of an artisan Japanese blue-and-white porcelain breakfast plate and a matching handmade speckled ceramic teacup on raw flax linen and pale cedar wood; at first glance the cobalt-blue brush painting on the plate looks like an elegant classical mountain-and-cloud landscape, but on closer look the central ink-brush illustration humorously depicts a chubby Shiba Inu lying sprawled upside-down on its back kicking off a tangled quilt with utterly blank, half-asleep eyes",
        carriers: ["terrazzo_ceramic_cup", "ceramic_plate_glaze"],
      },
      {
        theme: "plants_home",
        scene:
          "a hand-thrown speckled Mashiko stoneware breakfast plate and a small vase with a single morning camellia bud on a sunlit pale wooden table, where the delicate traditional iron-brown ceramic brushwork painted across the plate humorously depicts a dignified samurai cat solemnly balancing a towering stack of buttered toast on its head",
        carriers: ["ceramic_plate_glaze"],
      },
      {
        theme: "animal_wit",
        scene:
          "a serene Japanese ceramic-studio morning scene featuring a handmade celadon teacup beside an artisan stoneware plate whose cobalt-blue brushwork depicts a tiny chubby frog sitting proudly atop a lotus leaf staring straight up at a giant glistening drop of morning dew",
        carriers: ["terrazzo_ceramic_cup", "ceramic_plate_glaze"],
      },
    ],
    compatibleCarriers: ["terrazzo_ceramic_cup", "ceramic_plate_glaze"],
  },
  {
    id: "woodblock_modern_ukiyo",
    medium: "woodblock_print",
    mediumZh: "現代木刻版畫",
    nameZh: "現代浮世繪木刻版畫 × 都市晨間",
    artDirection:
      "Modern Japanese woodblock print (shin-hanga / contemporary printmaking) aesthetic on textured handmade washi paper, crisp carved woodgrain texture, restrained indigo, warm persimmon, moss green, and cream inks. Sophisticated gallery-print quality paired with deadpan historical-meets-modern morning humor.",
    sceneSeeds: [
      {
        theme: "commute_city",
        scene:
          "a refined modern shin-hanga woodblock print of a morning alleyway corner bakery at dawn, where a solemn Edo samurai in crisp indigo hakama bows deeply and reverently before a steaming plate of golden buttered toast, a sunny-side-up egg, and hot black coffee served beneath a hanging linen noren curtain and small wooden shop sign",
        carriers: ["linen_noren_curtain", "wooden_shop_sign"],
      },
      {
        theme: "animal_wit",
        scene:
          "a serene open-air cedar hot spring at sunrise in crisp mountain mist rendered in modern woodblock print, where a deadpan chubby Shiba Inu effortlessly balances both a folded white towel and a steaming miniature coffee cup stacked on top of its head while two startled macaques stare in awe beside a small wooden bathhouse plaque",
        carriers: ["wooden_shop_sign"],
      },
      {
        theme: "plants_home",
        scene:
          "a dramatic minimalist ink-and-woodblock composition on handmade washi paper showing a dignified red-crowned crane standing calmly in misty shallow morning water beneath a graceful silhouetted plum branch and glowing pale rising sun, beside a hanging linen noren banner edge",
        carriers: ["linen_noren_curtain", "wooden_shop_sign"],
      },
      {
        theme: "animal_wit",
        scene:
          "a steaming snow-dusted mountain outdoor hot spring rendered in modern Japanese woodblock print where a serene group of red octopuses soak blissfully with neatly folded white cotton bath towels balanced atop their heads amid floating golden yuzu citrus and a carved granite hot-spring boulder",
        carriers: ["carved_onsen_boulder", "wooden_shop_sign"],
      },
      {
        theme: "animal_wit",
        scene:
          "a charming monochrome Prussian-indigo handmade linocut rubber-stamp relief print on textured warm cream paper showing three scarf-wearing winter cats merrily pushing a floral wooden sled beneath snowy pine branches and a tiny cabin chimney",
        carriers: ["linocut_rubber_stamp"],
      },
    ],
    compatibleCarriers: [
      "linen_noren_curtain",
      "wooden_shop_sign",
      "carved_onsen_boulder",
      "linocut_rubber_stamp",
    ],
  },
  {
    id: "cozy_pixel_art",
    medium: "pixel_art",
    mediumZh: "16-bit 像素藝術",
    nameZh: "精緻 16-bit 溫暖晨間像素藝術（Pixel Art）",
    artDirection:
      "Masterful high-resolution 16-bit / 32-bit retro Japanese pixel art illustration (inspired by studio-grade cozy indie game backgrounds like Coffee Talk or A Short Hike), crisp intentional pixel clusters, glowing dithered golden sunrise gradients, nostalgic atmospheric lighting with dry playful RPG-life humor.",
    sceneSeeds: [
      {
        theme: "commute_city",
        scene:
          "a nostalgic pixel-art morning train carriage interior looking out wide windows over glowing sunlit city rooftops, where every commuter seated in the car is a different groggy animal in office attire (a suited Shiba Inu, a trench-coat cat, a spectacled bear) clutching steaming coffee cups beneath a warm glowing amber LED destination banner above the train door",
        carriers: ["station_led_sign"],
      },
      {
        theme: "plants_home",
        scene:
          "a cozy pixel-art sunlit bedroom desk at sunrise where a tiny orange cat wearing a crooked necktie holds up a glowing steaming coffee mug like a legendary RPG healing potion while bravely facing off against a giant ringing vintage twin-bell alarm clock on the wooden desk beside a retro wooden plaque and misty window",
        carriers: ["wooden_shop_sign", "foggy_window_condensation"],
      },
      {
        theme: "urban_architecture",
        scene:
          "a luminous 16-bit pixel-art industrial warehouse interior bathed in dramatic shafts of morning sunlight from high skylights, where a colossal 30-foot glowing beckoning lucky cat mech stands solemnly raising one giant paw while a tiny human worker looks up holding a coffee cup beneath an amber LED overhead sign",
        carriers: ["station_led_sign", "wooden_shop_sign"],
      },
      {
        theme: "everyday_humor",
        scene:
          "an illuminated cozy pixel-art arcade claw machine whose glass cabinet miraculously contains a tranquil sunlit Japanese koi pond and mossy waterfall, while the descending steel claw gently hoists a deadpan straw-hat frog who calmly keeps reading a tiny folded morning newspaper beside a wooden dock plaque",
        carriers: ["wooden_shop_sign", "station_led_sign"],
      },
    ],
    compatibleCarriers: [
      "station_led_sign",
      "wooden_shop_sign",
      "foggy_window_condensation",
    ],
  },
  {
    id: "embroidery_papercut",
    medium: "textile_papercut",
    mediumZh: "織物刺繡／立體紙雕",
    nameZh: "手工亞麻刺繡／立體紙雕光影盒",
    artDirection:
      "Photorealistic macro studio photograph of tactile handmade textile, layered paper-cut craft, or clever flat-lay tactile object art — visible fiber weave, delicate hand-stitched threads, backlit cardstock shadows, or sculptural everyday materials, bathed in crisp natural morning light with dry understated visual humor.",
    sceneSeeds: [
      {
        theme: "animal_wit",
        scene:
          "an artisan beechwood embroidery hoop resting on a sunlit oak table, featuring exquisite traditional French hand-stitched cotton threads on oatmeal linen that humorously depict a chubby ginger cat tightly cocooned like a sushi roll inside a patterned duvet with only its utterly blank, unamused eyes peeking out beside delicate olive branches",
        carriers: ["linen_embroidery_stitch"],
      },
      {
        theme: "plants_home",
        scene:
          "an intricate multi-layered handmade paper-cut shadow-box light craft (warm cream, sage, and golden ochre textured cardstock layers) glowing softly with morning light, depicting sunlit apartment windows, houseplants, and in dry visual contrast a tiny dramatic silhouette of a sleepy resident reaching heroically across the room toward a giant steaming coffee pot",
        carriers: ["papercut_cutout_letters"],
      },
      {
        theme: "animal_wit",
        scene:
          "a razor-sharp studio flat-lay craft artwork arranged on matte charcoal paper where dozens of vintage brass keys, pocket-watch gears, and dried autumn leaves align seamlessly into the silhouette of a dignified morning rooster crowing in warm golden side-light beside a tactile cut-paper note",
        carriers: ["papercut_cutout_letters", "miniature_sticky_note"],
      },
      {
        theme: "animal_wit",
        scene:
          "a hyper-tactile sunlit craft-desk macro photograph of an intricate handcrafted corrugated-cardboard sculpture of a wide-eyed woodland fox surrounded by cardboard scraps, craft scissors, and a glue gun while a real human hand gently adjusts its cardboard ear beside a miniature hand-brushed corrugated-cardboard easel sign",
        carriers: ["cardboard_craft_sign"],
      },
    ],
    compatibleCarriers: [
      "linen_embroidery_stitch",
      "papercut_cutout_letters",
      "miniature_sticky_note",
      "cardboard_craft_sign",
    ],
  },
  {
    id: "stained_glass_mosaic",
    medium: "stained_glass",
    mediumZh: "彩繪玻璃／馬賽克",
    nameZh: "復古彩繪玻璃 × 晨光馬賽克拼貼",
    artDirection:
      "Luminous architectural photograph of artisan leaded stained-glass art or classical mosaic tilework (Tiffany / Japanese Taisho-roman frosted stained glass aesthetic) with textured amber, warm honey gold, sage green, seafoam blue, and milky-white glass panes glowing brilliantly in golden morning sunlight. Solemn cathedral-grade craftsmanship paired with dry playful adult humor.",
    sceneSeeds: [
      {
        theme: "urban_architecture",
        scene:
          "an arched antique Taisho-roman leaded stained-glass window inside a quiet retro wooden café photographed straight-on as morning sunlight illuminates the glass; with deadpan cathedral-grade solemnity and radiant golden halo sunbeams, the centerpiece grandly venerates a sleek gooseneck pour-over coffee kettle floating in glory above a glowing slice of buttered toast and a steaming mug, flanked by symmetrical coffee beans and botanical leaves",
        carriers: ["stained_glass_pane"],
      },
      {
        theme: "plants_home",
        scene:
          "a sunlit artisan terrazzo and ceramic-tile entryway floor of a quiet boutique bakery where classical Roman-style colored ceramic mosaic tiles solemnly depict a regal chubby cat enthroned on a velvet cushion waiting imperiously beside a freshly baked croissant",
        carriers: ["mosaic_tile_inlay"],
      },
    ],
    compatibleCarriers: ["stained_glass_pane", "mosaic_tile_inlay"],
  },
  {
    id: "tilt_shift_city",
    medium: "tilt_shift",
    mediumZh: "移軸微縮城市攝影",
    nameZh: "移軸微縮城市攝影（Tilt-Shift Miniature）",
    artDirection:
      "Authentic architectural tilt-shift macro photography looking down at a real sunlit Taipei or Tokyo neighborhood at sunrise so real buildings, trees, and tiny commuters look like an impossibly crisp miniature toy world, warm golden shadows, rich cinematic color grading with wry urban surreal storytelling.",
    sceneSeeds: [
      {
        theme: "commute_city",
        scene:
          "high-angle tilt-shift morning photograph of a sunlit tree-lined urban intersection where tiny commuters sprint frantically toward a cream vintage streetcar at the corner, while on the sunlit apartment rooftop in the foreground a plump orange cat lounges belly-up in glorious slow-motion indifference beside a retro rooftop painted sign",
        carriers: ["rooftop_painted_sign", "wooden_shop_sign"],
      },
      {
        theme: "urban_architecture",
        scene:
          "tilt-shift aerial perspective of a sunlit brick café plaza at 7:30 AM where an absurdly neat, ruler-straight queue of tiny miniature office workers snakes around the entire block toward a single minuscule sidewalk espresso cart beside a retro architectural rooftop sign",
        carriers: ["rooftop_painted_sign"],
      },
      {
        theme: "everyday_humor",
        scene:
          "cinematic sunlit downtown street scene photographed in crisp architectural realism where a crystal-clear life-sized carved ice sculpture of a vintage commuter bicycle with a steaming coffee cup in its wire basket rests calmly on a frosted ice pedestal at a quiet morning crosswalk while warm sunrise light gleams through the translucent ice",
        carriers: ["ice_sculpted_pedestal", "street_signpost"],
      },
      {
        theme: "animal_wit",
        scene:
          "golden-hour low-angle street macro photograph where a giant overturned retro glass milk bottle resting on a sunlit suburban curb pours out a foaming miniature turquoise ocean wave across the asphalt, while a tiny sunglasses-wearing corgi surfs the crest with heroic balance right beside the bottle's vintage printed label",
        carriers: ["beverage_bottle_label", "street_signpost"],
      },
    ],
    compatibleCarriers: [
      "rooftop_painted_sign",
      "wooden_shop_sign",
      "ice_sculpted_pedestal",
      "street_signpost",
      "beverage_bottle_label",
    ],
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
      "expressively hand-lettered in relaxed artisan brush-pen / paint-marker handwriting directly on the sunlit glass windowpane in matte white paint, catching morning light and casting a soft subtle shadow behind the glass",
  },
  sunlit_counter_shadow: {
    id: "sunlit_counter_shadow",
    nameZh: "陽光穿過玻璃投射在桌面的字影",
    promptInstruction:
      "written in fluid casual brush-marker handwriting in crisp white paint on the sunny glass window so that both the glass lettering and its natural warm sunlight shadow onto the wooden counter are visible",
  },
  tabletop_chalkboard: {
    id: "tabletop_chalkboard",
    nameZh: "復古木框迷你小黑板",
    promptInstruction:
      "written in lively, charming hand-drawn white chalk script (with natural chalk dust texture) on a small dark-slate wooden chalkboard sign resting naturally in the foreground",
  },
  terrazzo_ceramic_cup: {
    id: "terrazzo_ceramic_cup",
    nameZh: "手工陶瓷杯釉下彩字",
    promptInstruction:
      "hand-brushed in expressive cobalt-blue Chinese running-script brush calligraphy directly onto the front of the handmade ceramic teacup, following the glaze sheen and gentle curve of the cup",
  },
  ceramic_plate_glaze: {
    id: "ceramic_plate_glaze",
    nameZh: "手工陶盤邊緣釉繪字",
    promptInstruction:
      "delicately hand-brushed in fluid cobalt-blue or dark iron-brown Chinese brush calligraphy along the warm speckled rim of the handmade stoneware plate or saucer, baked seamlessly beneath the ceramic glaze",
  },
  curved_ceramic_mug: {
    id: "curved_ceramic_mug",
    nameZh: "溫熱陶瓷馬克杯身印刷",
    promptInstruction:
      "rendered directly onto the curved front surface of the ceramic mug in expressive dark-charcoal fountain-pen handwriting or warm vintage brush-lettering (never stiff computer Ming font), curving naturally with the mug's cylindrical surface and lighting",
  },
  vintage_handwritten_note: {
    id: "vintage_handwritten_note",
    nameZh: "古典木桌上的手寫信箋小卡",
    promptInstruction:
      "written in graceful, expressive dark fountain-pen cursive-Kaishu handwriting (steel-nib ink variation) on a small aged cream card propped on the wooden desk, rendered in the same authentic brushwork",
  },
  antique_book_cover: {
    id: "antique_book_cover",
    nameZh: "復古精裝書封面燙印",
    promptInstruction:
      "gold-foil embossed in refined vintage woodblock calligraphy or bold retro hand-drawn book-cover lettering onto the cloth or leather cover of the hardcover book in the scene",
  },
  linen_noren_curtain: {
    id: "linen_noren_curtain",
    nameZh: "門口亞麻暖簾布面印字",
    promptInstruction:
      "dyed cleanly in bold, spirited Japanese/Chinese ink-brush calligraphy onto the hanging indigo-or-cream linen noren doorway curtain, following the gentle natural folds of the fabric",
  },
  wooden_shop_sign: {
    id: "wooden_shop_sign",
    nameZh: "溫潤木頭小招牌／木牌",
    promptInstruction:
      "carved or hand-painted in warm retro Taiwanese signboard lettering or expressive brush calligraphy onto a charming small hanging wooden plaque integrated naturally into the scene architecture",
  },
  toast_strawberry_jam: {
    id: "toast_strawberry_jam",
    nameZh: "厚片吐司上的亮面草莓果醬字",
    promptInstruction:
      "playfully piped in warm rounded hand-scripted strokes of glossy ruby-red strawberry jam (with tiny real jam seeds and light reflections) right across the toasted golden surface of the thick shokupan bread",
  },
  toast_scorch_mark: {
    id: "toast_scorch_mark",
    nameZh: "現烤吐司的微焦壓紋",
    promptInstruction:
      "gently branded in playful rounded retro café lettering as a crisp golden-brown toasted press mark directly onto the warm fluffy surface of the freshly toasted bread slice",
  },
  miniature_sticky_note: {
    id: "miniature_sticky_note",
    nameZh: "微縮場景裡的小黃便利貼",
    promptInstruction:
      "handwritten in charming casual dark fountain-pen handwriting on a tiny pale-butter-yellow sticky note stuck naturally inside the miniature scene",
  },
  foggy_window_condensation: {
    id: "foggy_window_condensation",
    nameZh: "起霧晨間窗戶上的水霧手寫字",
    promptInstruction:
      "spontaneously finger-traced in relaxed rounded handwriting through the misty morning condensation on the sunlit glass windowpane, with warm golden light glowing through the wiped-clear strokes and tiny water droplets around the edges",
  },
  desk_sticky_note: {
    id: "desk_sticky_note",
    nameZh: "書桌／機器旁的柔和便利貼",
    promptInstruction:
      "neatly handwritten in expressive dark fountain-pen or fine felt-tip handwriting on a small cream-yellow sticky note stuck naturally inside the scene",
  },
  flip_desk_calendar: {
    id: "flip_desk_calendar",
    nameZh: "復古翻頁桌曆今日一頁",
    promptInstruction:
      "printed in bold retro mid-century rounded display lettering or warm hand-drawn brush typography on the front page of a charming minimalist wooden flip desk calendar sitting naturally in the scene",
  },
  newspaper_corner: {
    id: "newspaper_corner",
    nameZh: "晨間報紙版頭印刷",
    promptInstruction:
      "printed in classic bold vintage letterpress brush-masthead or retro Taiwanese newspaper display lettering on the folded front corner of the morning newspaper held by the character",
  },
  station_led_sign: {
    id: "station_led_sign",
    nameZh: "電車／車站復古橘光 LED 跑馬燈",
    promptInstruction:
      "glowing cleanly in crisp warm amber dot-matrix pixel LED characters on the retro commuter train / station destination display board inside the scene",
  },
  linen_embroidery_stitch: {
    id: "linen_embroidery_stitch",
    nameZh: "亞麻布面手工立體刺繡針線字",
    promptInstruction:
      "meticulously hand-embroidered in organic handwritten-style raised dark forest-green or terracotta satin-stitch cotton thread directly onto the woven oatmeal linen fabric, with visible individual thread texture and tiny shadows",
  },
  papercut_cutout_letters: {
    id: "papercut_cutout_letters",
    nameZh: "立體紙雕光影盒鏤空剪紙字",
    promptInstruction:
      "delicately precision-cut as artistic folk-craft / expressive brush-style paper-cut silhouette typography into one of the warm backlit textured cardstock layers inside the shadow-box diorama, casting crisp layered micro-shadows",
  },
  brick_tile_sign: {
    id: "brick_tile_sign",
    nameZh: "積木平滑印刷招牌磚",
    promptInstruction:
      "crisply pad-printed in bold rounded retro toy-collector display lettering onto a smooth matte cream brick tile mounted naturally on the miniature building façade or desk stand",
  },
  vinyl_record_label: {
    id: "vinyl_record_label",
    nameZh: "黑膠唱片中央紙標印刷",
    promptInstruction:
      "typeset in stylish retro 1970s geometric modernist or bold hand-brushed album-art lettering on the warm terracotta-and-cream circular paper center label of the spinning vinyl record, following the record's perspective",
  },
  typewriter_paper_sheet: {
    id: "typewriter_paper_sheet",
    nameZh: "復古打字機捲入的棉紙字跡",
    promptInstruction:
      "crisply inked in tactile vintage typewriter / expressive fountain-pen manuscript lettering onto the center of the textured cream cotton paper sheet rolled into the vintage brass typewriter, showing authentic subtle ink texture",
  },
  stained_glass_pane: {
    id: "stained_glass_pane",
    nameZh: "彩繪玻璃鑲嵌透光字",
    promptInstruction:
      "crafted elegantly in vintage Taisho-roman brush-script or hand-lettered dark kiln enamel right inside a sunlit milky-white or amber stained-glass window panel so golden morning sunlight glows cleanly behind the strokes",
  },
  mosaic_tile_inlay: {
    id: "mosaic_tile_inlay",
    nameZh: "復古手工馬賽克拼貼地磚字",
    promptInstruction:
      "artistically inlaid in contrasting deep-indigo geometric ceramic mosaic tiles set seamlessly into the sunlit cream terrazzo floor, following exact floor perspective",
  },
  rooftop_painted_sign: {
    id: "rooftop_painted_sign",
    nameZh: "微縮建築屋頂／街角復古塗漆看板",
    promptInstruction:
      "hand-painted in bold retro Taiwanese street-sign brush lettering onto a small sunlit vintage cream-and-terracotta architectural sign / rooftop terrace plaque inside the miniature tilt-shift city scene",
  },
  vintage_license_plate: {
    id: "vintage_license_plate",
    nameZh: "復古老車金屬車牌",
    promptInstruction:
      "embossed in bold vintage stamped metal lettering directly onto the classic front bumper license plate of the parked vintage car, catching authentic metallic morning reflections",
  },
  wooden_fence_plank: {
    id: "wooden_fence_plank",
    nameZh: "牧場木柵欄手寫木牌",
    promptInstruction:
      "hand-painted in warm rustic white brush-handwriting across the weathered horizontal wooden fence plank right in front of the animals, showing natural woodgrain beneath the paint",
  },
  sketchbook_page_corner: {
    id: "sketchbook_page_corner",
    nameZh: "素描本手寫鋼筆落款",
    promptInstruction:
      "handwritten in effortless, artistic dark fountain-pen ink script directly on the lower blank margin of the textured cotton sketchbook page, matching the ink strokes of the drawing",
  },
  street_signpost: {
    id: "street_signpost",
    nameZh: "街角復古金屬路牌",
    promptInstruction:
      "hand-lettered in crisp retro Taiwanese enameled signboard typography onto a classic weathered street signpost or market alley sign in the foreground, catching natural golden morning light",
  },
  ice_sculpted_pedestal: {
    id: "ice_sculpted_pedestal",
    nameZh: "透明冰雕底座鑿刻字",
    promptInstruction:
      "deeply chiseled in bold, tactile sculpted block-brush lettering directly into the frosted translucent front face of the carved ice pedestal beneath the sculpture, catching crisp sunrise refractions",
  },
  tabletop_pennant_flag: {
    id: "tabletop_pennant_flag",
    nameZh: "復古桌上迷你手繪毛筆小旗",
    promptInstruction:
      "boldly hand-brushed in sweeping, expressive flowing Chinese ink-brush calligraphy (dynamic thick-to-thin brush strokes, energetic taper and subtle dry-brush texture — strictly NOT stiff computer Ming/Songti font) in warm gold paint onto a small standing crimson cloth pennant flag mounted on a tiny brass pole right in the middle of the table",
  },
  carved_onsen_boulder: {
    id: "carved_onsen_boulder",
    nameZh: "溫泉庭園天然巨石刻字",
    promptInstruction:
      "boldly carved in deep weathered stone-chiseled brush calligraphy directly into the mossy dark granite boulder beside the steaming water, catching crisp morning sunlight",
  },
  beverage_bottle_label: {
    id: "beverage_bottle_label",
    nameZh: "復古瓶裝飲料品牌標籤",
    promptInstruction:
      "printed in clean, characterful retro Japanese/Taiwanese brush-display brand typography right on the curved paper wrap-around label of the vintage glass or plastic bottle in the scene",
  },
  airship_hull_calligraphy: {
    id: "airship_hull_calligraphy",
    nameZh: "巨型飛船／交通工具船身大字",
    promptInstruction:
      "painted in sweeping, monumental dark sepia ink-brush calligraphy directly across the curved sunlit canvas hull of the giant airship, following its exact ribbing and golden-hour light falloff",
  },
  gallery_wall_3d_letters: {
    id: "gallery_wall_3d_letters",
    nameZh: "美術館白牆立體展間字",
    promptInstruction:
      "mounted cleanly as crisp architectural 3D matte-yellow or brushed-brass dimensional gallery exhibition letters directly on the sunlit white museum wall, casting subtle realistic drop shadows",
  },
  cardboard_craft_sign: {
    id: "cardboard_craft_sign",
    nameZh: "手作瓦楞紙板立牌手寫字",
    promptInstruction:
      "hand-brushed in lively, warm dark-espresso marker calligraphy onto a handmade corrugated cardboard mini easel sign resting on the craft desk, showing authentic cardboard ridges and torn edges",
  },
  midair_wok_steam_food: {
    id: "midair_wok_steam_food",
    nameZh: "空中翻騰食材／蒸氣拼字",
    promptInstruction:
      "cleverly and legibly formed in mid-air by the dynamically tossed golden fried food, sizzling shrimp, and scallions rising out of the blazing wok, with unmistakable crisp Traditional Chinese stroke structure",
  },
  impasto_oil_paint_strokes: {
    id: "impasto_oil_paint_strokes",
    nameZh: "畫布厚塗刮刀立體油畫顏料字",
    promptInstruction:
      "sculpted in thick, raised cadmium-yellow impasto oil paint ridges directly onto the painted canvas on the easel using a palette knife, with palpable 3D paint peaks catching sunlit highlights and tiny shadows",
  },
  mecha_armor_stencil: {
    id: "mecha_armor_stencil",
    nameZh: "巨型機甲裝甲板工業噴漆軍規字",
    promptInstruction:
      "crisply stenciled in clean white industrial aerospace/military decal typography directly across the matte cobalt-blue shoulder armor plate of the giant mecha, following the armor's panel seams and subtle weathering",
  },
  workbench_claw_carving: {
    id: "workbench_claw_carving",
    nameZh: "模型工坊木桌深深抓刻／鑿刻字",
    promptInstruction:
      "deeply gouged and claw-carved directly into the scarred, weathered timber surface of the foreground wooden workbench, catching dramatic warm raking morning sunlight inside the carved grooves",
  },
  linocut_rubber_stamp: {
    id: "linocut_rubber_stamp",
    nameZh: "單色靛藍橡皮章／凸版手刻字",
    promptInstruction:
      "boldly hand-carved in charming organic relief-stamp lettering right into the monochrome indigo linocut print block, showing authentic hand-cut edges and tactile ink grain on cream paper",
  },
  watercolor_pigment_wash: {
    id: "watercolor_pigment_wash",
    nameZh: "濕畫法水彩暈染手繪字",
    promptInstruction:
      "gracefully hand-painted in expressive translucent cobalt-and-ochre wet-on-wet watercolor brush lettering directly onto the textured cold-press cotton paper, with organic pigment granulation and soft bled edges",
  },
  bio_mecha_livery_decal: {
    id: "bio_mecha_livery_decal",
    nameZh: "生物機甲甲殼工業水貼塗裝字",
    promptInstruction:
      "applied crisply as a miniature weathered industrial aerospace/racing waterslide livery decal (clean bold stencil or retro racing-team lettering with tiny realistic paint chips and dew reflections — strictly NOT stiff computer Ming/Songti font) curving naturally across the painted armor shell or carapace paneling",
  },
  clay_bas_relief_sculpture: {
    id: "clay_bas_relief_sculpture",
    nameZh: "手捏立體浮雕黏土／樹枝盤繞字",
    promptInstruction:
      "physically sculpted in raised hand-rolled marigold-amber or earthy terracotta polymer-clay relief strokes (showing authentic finger-pressed ridges, palette-knife clay texture, and organic sculptural curves casting crisp raking side-light shadows directly onto the smeared teal clay panel — strictly NOT flat printed text or stiff computer Ming/Songti font)",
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

export function saveHistory(historyPath, history, maxRecords = 90) {
  fs.mkdirSync(path.dirname(historyPath), { recursive: true });
  const trimmed = {
    records: (history.records || []).slice(-maxRecords),
  };
  fs.writeFileSync(historyPath, JSON.stringify(trimmed, null, 2) + "\n", "utf8");
}

function resolveRecordMedium(record) {
  if (!record) return null;
  if (record.medium) {
    // Normalize legacy medium names to new 15-medium family names
    if (record.medium === "photo") return "film_photo";
    if (record.medium === "fine_art") return "oil_painting";
    if (record.medium === "miniature_3d") return "claymation";
    if (record.medium === "comic") return "risograph_comic";
    if (record.medium === "pixel_retro") return "pixel_art";
    if (record.medium === "craft_tactile") return "textile_papercut";
    return record.medium;
  }
  const known = STYLE_BY_ID.get(record.styleId);
  if (known) return known.medium;
  if (record.styleId === "kinfolk_still_life" || record.styleId === "taiwan_retro_morning") {
    return "film_photo";
  }
  return null;
}

/**
 * Decide whether today should trigger an AI Wildcard Day (~every 3rd day, never back-to-back).
 */
export function shouldTriggerWildcard(history, options = {}) {
  const {
    forcedWildcard = false,
    forcedStyleId = null,
    occasion = null,
    wildcardEnabled = true,
    randomFn = Math.random,
  } = options;
  if (forcedStyleId) return false;
  if (forcedWildcard) return true;
  // On holidays or 24 solar terms, prioritize tailored seasonal mediums instead of random wildcards
  if (occasion) return false;
  if (!wildcardEnabled) return false;

  const records = history?.records || [];
  const lastWasWildcard = Boolean(records.length > 0 && records[records.length - 1]?.isWildcard);
  if (lastWasWildcard) return false;

  // Trigger roughly 1 in 3 days (or guaranteed if last 3 days had no wildcard)
  const recentThree = records.slice(-3);
  if (recentThree.length >= 3 && recentThree.every((r) => !r.isWildcard)) {
    return true;
  }
  return randomFn() < 0.3;
}

/**
 * Multi-layer anti-repeat selector across 15 distinct visual mediums:
 *   1. Hard Medium Family cooldown (last 12 runs never repeat the same visual medium!)
 *   2. Subject Theme cooldown (avoid repeating last 2 runs' themes)
 *   3. Diegetic Text Carrier cooldown (avoid repeating last 8 runs' carriers)
 */
export function selectStyleAndCarrier(history, options = {}) {
  const {
    forcedStyleId = null,
    preferredMediums = null,
    preferredCarriers = null,
    randomFn = Math.random,
  } = options;
  const records = history?.records || [];

  const recentMediums = new Set(records.slice(-12).map(resolveRecordMedium).filter(Boolean));
  const lastMedium = records.length > 0 ? resolveRecordMedium(records[records.length - 1]) : null;
  const recentThemes = new Set(records.slice(-2).map((r) => r.theme).filter(Boolean));
  const recentCarrierIds = new Set(records.slice(-8).map((r) => r.carrierId));

  let chosenStyle = null;
  if (forcedStyleId) {
    chosenStyle = ADULT_STYLES.find((s) => s.id === forcedStyleId);
    if (!chosenStyle) {
      const validIds = ADULT_STYLES.map((s) => s.id).join(", ");
      throw new Error(`找不到風格 "${forcedStyleId}"。可用風格：${validIds}`);
    }
  } else if (Array.isArray(preferredMediums) && preferredMediums.length > 0) {
    // Holiday / 24 Solar Term mode: prioritize mediums crafted to fit the occasion,
    // while still avoiding the immediately preceding medium if possible.
    const preferredSet = new Set(preferredMediums);
    const matching = ADULT_STYLES.filter((s) => preferredSet.has(s.medium));
    let pool = matching.filter((s) => !recentMediums.has(s.medium));
    if (pool.length === 0 && lastMedium) {
      pool = matching.filter((s) => s.medium !== lastMedium);
    }
    if (pool.length === 0) pool = matching.length > 0 ? matching : ADULT_STYLES;
    chosenStyle = pool[Math.floor(randomFn() * pool.length)];
  } else {
    let pool = ADULT_STYLES.filter((s) => !recentMediums.has(s.medium));
    if (pool.length === 0 && lastMedium) {
      pool = ADULT_STYLES.filter((s) => s.medium !== lastMedium);
    }
    if (pool.length === 0) pool = ADULT_STYLES;

    const themeFreshStyles = pool.filter((s) =>
      s.sceneSeeds.some((seedObj) => !recentThemes.has(seedObj.theme))
    );
    const finalStylePool = themeFreshStyles.length > 0 ? themeFreshStyles : pool;
    chosenStyle = finalStylePool[Math.floor(randomFn() * finalStylePool.length)];
  }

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

  // If a holiday/solar term specifies preferredCarriers, intersect with style's compatible carriers
  // (or use occasion's preferredCarriers directly) so e.g. Winter Solstice never gets strawberry toast!
  let baseCarrierIds = chosenSeedObj.carriers;
  if (Array.isArray(preferredCarriers) && preferredCarriers.length > 0) {
    const styleSet = new Set(chosenStyle.compatibleCarriers);
    const matched = preferredCarriers.filter((id) => styleSet.has(id) && DIEGETIC_CARRIERS[id]);
    baseCarrierIds = matched.length > 0 ? matched : preferredCarriers.filter((id) => DIEGETIC_CARRIERS[id]);
  }

  const compatibleCarriers = baseCarrierIds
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
