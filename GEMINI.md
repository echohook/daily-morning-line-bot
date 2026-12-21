# Daily Morning LINE Bot — Workspace Rules

## Critical Rule for 08:30 Desktop Morning Art Workflow

When running the 08:30 scheduled automation in this workspace, `agent_permissions.access_grants` ONLY pre-approves these exact commands:
- `C:/Progra~1/Git/cmd/git.exe -C C:/Users/hook/.gemini/antigravity/scratch/daily-morning-line-bot pull --rebase --autostash origin main` (or `git -C C:/Users/hook/.gemini/antigravity/scratch/daily-morning-line-bot pull --rebase --autostash origin main`)
- `node C:/Users/hook/.gemini/antigravity/scratch/daily-morning-line-bot/src/local_plan.js`
- `node C:/Users/hook/.gemini/antigravity/scratch/daily-morning-line-bot/src/local_publish.js`

To guarantee 100% unattended execution without `permission check failed` auto-denials:

0. **Step 0 (Sync latest `main` from GitHub)**: Always run this exact command first with `BypassSandbox: true` (uses the space-free absolute `git.exe` path so it works even if `git` is not yet in the scheduled sidecar's inherited `PATH`):
   ```powershell
   C:/Progra~1/Git/cmd/git.exe -C C:/Users/hook/.gemini/antigravity/scratch/daily-morning-line-bot pull --rebase --autostash origin main
   ```

1. **Step 1 (`local_plan.js`)**: Run the exact bare command with `BypassSandbox: true`:
   ```powershell
   node C:/Users/hook/.gemini/antigravity/scratch/daily-morning-line-bot/src/local_plan.js
   ```
   - If `"status"` is `"already_done"`, stop immediately (both today's image and the 5-slot holiday buffer pool are complete).
   - If `"status"` is `"ready"`, generate today's artwork (`imagePrompt`) AND any items listed in `"bufferPlans"` (if non-empty, used to restock the holiday buffer pool after weekends/leave days).
   - If `"status"` is `"buffer_topup_only"`, today's LINE image was already sent (e.g. by the 08:45 cloud buffer while PC was off); only generate the items in `"bufferPlans"` to restock the buffer pool!

2. **Step 2 & 3 (Generate 9:16 Vertical Mobile Art & Verify Chinese Strokes)**:
   - Invoke `image-generator` with **vertical 9:16 mobile-portrait aspect ratio (`9:16`)** for today's `imagePrompt` (when `status === "ready"`) and for each item in `bufferPlans` (if any).
   - Inspect every generated image via `read_file` to verify: (a) the Traditional Chinese characters 「早安」 have 100% accurate strokes, are naturally embedded in the physical object with zero floating title banners, and use imaginative handcrafted or material-born lettering fitting the scene (NEVER stiff computer Ming/Songti 細明體); (b) ZERO rodents or rodent-like animals; AND (c) **ZERO AI-slop plastic gloss and ZERO comic-book / cartoon / anime black-outline look** (must look like authentic candid 35mm photography, dusty museum oil painting, or tangible physical craft). Retry `image-generator` once if any image fails these checks.

3. **Step 4 (`local_publish.js`) — NEVER pass `--image` or ANY CLI flags/quotes**:
   Even if the prompt mentions `--image "<saved_image_path>"`, **do NOT pass `--image` or any arguments** to `local_publish.js`.
   Instead:
   - **4a (Sandboxed `BypassSandbox: false`)**: Copy the verified image(s) into `output/`:
     - Today's artwork (when `status === "ready"`): `C:/Users/hook/.gemini/antigravity/scratch/daily-morning-line-bot/output/today_artwork.jpg` (or `.png`)
     - Each buffer top-up item (if `bufferPlans` is non-empty): `C:/Users/hook/.gemini/antigravity/scratch/daily-morning-line-bot/output/buffer_artwork_<slotIndex>.jpg` (matching `stagedFileName`, e.g. `buffer_artwork_1.jpg`, `buffer_artwork_2.jpg`)
   - **4b (Unsandboxed `BypassSandbox: true`)**: Run the exact argument-free command:
     ```powershell
     node C:/Users/hook/.gemini/antigravity/scratch/daily-morning-line-bot/src/local_publish.js
     ```
   `local_publish.js` automatically publishes `today_artwork.*` to LINE + `history.json` AND uploads any `buffer_artwork_*` into GitHub `data/buffer.json` for future weekends/holidays!

## Creative DNA (腦洞大開大人系美學)

All future generated morning artworks should embody the 11-pillar brain-expanding real-world tactile & surreal-comedy DNA encoded in `src/styles.js` & `src/gemini.js` (original every day, never copying past works; **strictly NO glossy AI-slop look and NO comic-book / anime / cartoon black outlines**):
1. **Epic Scale × Mundane Absurdity** (史詩場景／巨物 × 日常荒謬反差)
2. **Species & Role Swap** (動物／奇幻角色認真執行人類晨間儀式)
3. **Nested Micro-Worlds & Scale Inversion** (世界觀嵌套與極致比例反轉)
4. **Fine-Art, Practical Cinema & Tactile Craft Range** (全面去漫畫化與去 AI 塑膠感：以真實 35mm 紀實攝影、陳年美術館油畫、實景電影劇照、實體手作微縮模型、梵谷厚塗油畫畫架、單色靛藍橡皮章版畫、美術館濕畫法紙本水彩為主，嚴禁黑線條網漫／賽璐珞動漫風)
5. **Hyper-Tactile Imperfections & Anti-AI Realism** (追求真實生活的不完美與物理肌理：刮痕不鏽鋼桌、鐵皮牆、壁扇、自然膚質皺紋、日光燈混雜環境光、油畫陳舊亮光漆與龜裂、立體浮雕黏土推抹紋、木桌抓刻痕跡、35mm 底片顆粒，拒絕平滑油亮的 AI 塑膠棚拍感)
6. **Inventive Diegetic「早安」Carriers & Material-Born Typography** (把字體本身也當成腦洞 DNA：不限於固定幾種字體，自由依場景材質發想各種態樣——手捏立體浮雕黏土／樹枝盤繞字、生物機甲甲殼微縮水貼塗裝字、厚塗油畫立體顏料、機甲裝甲噴漆軍規字、木桌爪痕鑿刻、單色橡皮章手刻字、水彩暈染手繪、毛筆、鋼筆、油漆刷、空中翻炒食材、蒸氣雲霧、鑿刻石冰、撕紙拼貼、刺繡、陶瓷釉繪、復古招牌、立體展間字等，唯獨禁用死板細明體)
7. **Bio-Mecha & Macro Wildlife × Industrial Livery** (國家地理微距生態攝影 × 工業／航太／賽車舊化機甲裝甲塗裝混種：在清晨苔蘚露珠森林實景中，將真實甲蟲、蝸牛、寄居蟹、蜻蜓、陸龜等生物外殼無縫融入原創分色裝甲刻線、舊化掉漆與工業水貼標誌，嚴守無侵權原創設計)
8. **Sculptural Bas-Relief & Mixed-Media Poetic Surrealism** (立體浮雕黏土雕塑畫 × 異材質鉤織毛線拼貼：正視微距側光下的深青藍推抹渦旋天空與金橘同心日輪浮雕、盤結古木／自然神話雕塑與盛開陶土小花，搭配一抹鮮紅手工鉤織毛線角色停駐其間的詩意張力)
9. **The Element of "Unexpected Twist"（「意外」感發想核心）** (每張作品都盡可能帶入至少一種讓人看第二眼會心一笑的「意外」：尺寸的意外（巨物縮小進杯子／微物放大成摩天樓）、場景的意外（一本正經出現在極度錯置的空間）、行為的意外（威嚴或奇幻角色極度認真做荒謬晨間日常），或材質／物理邏輯的意外)
10. **Raw Candid Local Documentary × Absurd Cultural Crossover（台味／日常紀實抓拍 × 跨界亂入）** (以毫不修圖的 35mm 手持抓拍質感，在充滿鐵皮牆、壁扇、紅筷桶、刮痕不鏽鋼桌與自然混雜日光燈的台灣巷口小吃店／豆漿店／麵攤實景中，讓歷史、神話或跨界角色自然融入在地日常，零 AI 棚拍感)
11. **Old-Master Museum Oil Painting × Modern Everyday Anachronism & Oversized Prop（古典美術館油畫 × 現代穿越與巨物反差）** (以陳舊泛黃亮光漆與厚實筆觸的 17 世紀荷蘭／歐洲美術館油畫質感，描繪一本正經的古裝人物自然使用現代超市推車、結帳櫃檯、超商咖啡機或自助洗衣機，並搭配一個尺寸誇張反差的巨型早餐／食物道具)

## Prohibited Subjects (禁止出現的主角)

- **Strictly NO rodents or rodent-like animals** (嚴禁任何鼠類或外型似鼠的動物擔任早安圖主角或角色): capybara (水豚／水豚君), hamster (倉鼠), mouse / rat (老鼠), guinea pig (天竺鼠), chinchilla (龍貓／絨鼠), squirrel / chipmunk (松鼠／花栗鼠), beaver (河狸), marmot / prairie dog / gopher (土撥鼠／旱獺), gerbil (沙鼠), mole / shrew (鼴鼠／鼩鼱), hedgehog (刺蝟), or any visually similar rodent-like creature.
