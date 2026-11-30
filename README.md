# 每日 30+ 大人系質感早安圖 × LINE 自動推播機器人

專為 **30 歲以上受眾** 設計的每日早安圖自動生成與 LINE 推播工具：
* **告別老氣長輩圖與幼齡卡通**：內建 **8 種大人系質感風格**（35mm 底片街角咖啡、17 世紀古典油畫反差幽默、黏土微縮定格、雜誌感獨立漫畫 Risograph、日系生活雜誌靜物、現代木刻版畫、建築微縮模型屋、台味質感晨光）。
* **文字自然融入場景（Diegetic Typography）**：絕不在畫面上方壓標題大字，而是將「早安」自然融入玻璃白漆字、馬克杯身、吐司草莓果醬、起霧窗戶水霧、手帳鋼筆字、收據小卡等物理載體。
* **防重複 + 三階段品質把關**：自動記住最近產出的風格與載體避免重複，並透過 VLM 視覺模型檢查繁體中文筆畫正確性與質感，不滿意自動重畫。
* **雙運作模式隨時切換**：
  * **`BOT_MODE=prompt`（預設，完全 0 元）**：每天自動推播 2 則 LINE 氣泡（只扣 1 則免費額度），第 1 則是今日風格與天氣摘要，第 2 則是純淨的英文＋繁中融入提示詞，手機長按複製貼進你的 **Gemini Pro App** 即可 0 元生圖！
  * **`BOT_MODE=image`（全自動直出圖）**：若未來開通 Gemini API 按量計費，只要改這一個設定值，就會直接把成品早安圖自動送到你的 LINE。
* **零相依套件、免租伺服器**：純 Node.js 20+ 內建功能，搭配 **GitHub Actions 免費排程**，每天早上 07:00（台北時間）準時推送到你的 LINE！

---

## 10 分鐘快速設定教學

### 步驟 1：取得 Gemini API Key
1. 前往 [Google AI Studio API Key](https://aistudio.google.com/apikey) 登入並建立一組 API Key。
2. 記下 `GEMINI_API_KEY`。

### 步驟 2：建立自己的 LINE 推播機器人（免費方案每月 200 則，個人每天 1 張＝0 元）
1. 前往 [LINE Developers Console](https://developers.line.biz/console/) 用你的 LINE 帳號登入。
2. 建立一個 Provider（名稱隨意，例如 `MorningArt`），接著建立一個 **Messaging API Channel**。
3. 在該 Channel 的 **Messaging API** 分頁中：
   * 掃描頁面上的 **QR Code**，把這隻官方帳號加為你手機 LINE 的好友。
   * 拉到最下方找到 **Channel access token (long-lived)**，點 **Issue** 產生並複製下來（即 `LINE_CHANNEL_ACCESS_TOKEN`）。
4. 切回 **Basic settings** 分頁，拉到最下方找到 **Your user ID**（`U` 開頭的一串英文數字，即 `LINE_TARGET_ID`）— 不需要架 Webhook 就能直接取得自己的 User ID！

### 步驟 3：選擇免費 HTTPS 圖床（2 選 1）
LINE Messaging API 推播圖片時需要公開 HTTPS 網址：
* **方式 A（推薦，Private Repo 也能用）：ImgBB 免費圖床**
  1. 前往 [api.imgbb.com](https://api.imgbb.com/) 登入並取得免費 API Key（即 `IMGBB_API_KEY`）。
  2. 設定 `IMAGE_HOST=imgbb`。
* **方式 B（零額外帳號，僅限 Public Repo）：GitHub Raw**
  1. 若你的 GitHub 專案設為 **Public**，不需申請任何圖床帳號。
  2. 直接設定 `IMAGE_HOST=github_raw` 即可（會透過 GitHub Actions 內建的 `GITHUB_TOKEN` 自動上傳）。

---

## 本機測試（Windows / macOS / Linux，需 Node.js 20+）

1. 複製 `.env.example` 為 `.env`，並填入上面取得的金鑰。
2. 執行以下指令測試：

```bash
# 1. 不花任何 API 額度，預覽今日風格挑選與提示詞
npm run dry-run

# 2. 查看全部 8 種大人系風格 ID
node src/index.js --list-styles

# 3. 5 秒測試 LINE Token 與 User ID 是否連線成功
npm run test-line

# 4. 實際生成一張圖存到 output/ 資料夾（先不推播到 LINE）
npm run local-gen

# 5. 指定特定風格與文字測試
node src/index.js --skip-line --style=classical_oil_humor --text=早安

# 6. 完整跑一次：生圖 + 上傳圖床 + 推播到你的 LINE！
npm start
```

---

## 部署到 GitHub Actions（每天早上 07:00 全自動推播）

1. 將此專案推上你的 GitHub Repository（建議設為 **Private** 並搭配 `ImgBB`）。
2. 在 GitHub Repo 頁面進入 **Settings → Secrets and variables → Actions**：
   * 在 **Secrets** 分頁新增：
     * `GEMINI_API_KEY`
     * `LINE_CHANNEL_ACCESS_TOKEN`
     * `LINE_TARGET_ID`
     * `IMGBB_API_KEY`（若使用 ImgBB）
   * （選填）在 **Variables** 分頁可自訂：
     * `IMAGE_HOST`（預設 `imgbb`，可改 `github_raw` 或 `cloudinary`）
     * `GREETING_MODE`（預設 `simple` 固定「早安」；改 `contextual` 會依星期與天氣變換「週一早安」「週五早安」「雨天早安」）
     * `LINE_SEND_CAPTION`（預設 `false` 只送純圖方便直接轉傳；改 `true` 會在圖下方附上今日彩蛋風格說明）
3. 前往 GitHub 的 **Actions** 分頁 → 點選 **Daily Morning Art to LINE** → 按 **Run workflow** 馬上測試推播一次！
4. 之後每天台北時間早上 **07:00** 系統就會自動產出一張不重複風格的早安圖送到你的 LINE（若想改推播時間，修改 `.github/workflows/daily-morning.yml` 的 `cron` 即可，例如 `30 22 * * *` 為台北時間 06:30）。
