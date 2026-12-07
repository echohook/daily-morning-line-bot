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

2. **Step 2 & 3 (Generate & Verify Chinese Strokes)**:
   - Invoke `image-generator` for today's `imagePrompt` (when `status === "ready"`) and for each item in `bufferPlans` (if any).
   - Inspect every generated image via `read_file` to verify the Traditional Chinese characters 「早安」 have 100% accurate strokes and are naturally embedded in the physical object with zero floating title banners. Retry `image-generator` once if any image has garbled or floating text.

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
