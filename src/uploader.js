/**
 * Upload generated image to a public HTTPS host so LINE Messaging API can fetch it.
 * Supported providers:
 *   - "imgbb"      (recommended; works with Private GitHub repos, free API key)
 *   - "cloudinary" (works with Private GitHub repos, free tier)
 *   - "github_raw" (zero extra accounts; commits to Public GitHub repo via GitHub API)
 */
export async function uploadImage(config, image, filename) {
  switch (config.imageHost) {
    case "imgbb":
      return uploadToImgBB(config, image, filename);
    case "cloudinary":
      return uploadToCloudinary(config, image, filename);
    case "github_raw":
      return uploadToGitHubRaw(config, image, filename);
    default:
      throw new Error(
        `不支援的 IMAGE_HOST="${config.imageHost}"。請設定為 imgbb、cloudinary 或 github_raw。`
      );
  }
}

async function uploadToImgBB(config, image, filename) {
  if (!config.imgbbApiKey) {
    throw new Error("缺少 IMGBB_API_KEY，請至 https://api.imgbb.com/ 免費申請並設定於 .env 或 GitHub Secrets。");
  }

  const form = new URLSearchParams();
  form.set("key", config.imgbbApiKey);
  form.set("image", image.base64);
  form.set("name", filename.replace(/\.[^.]+$/, ""));

  const res = await fetch("https://api.imgbb.com/1/upload", {
    method: "POST",
    body: form,
    signal: AbortSignal.timeout(30000),
  });
  const data = await res.json();
  if (!res.ok || !data?.success || !data?.data?.url) {
    throw new Error(`ImgBB 上傳失敗: ${JSON.stringify(data).slice(0, 300)}`);
  }

  return {
    originalUrl: data.data.url,
    previewUrl: data.data.medium?.url || data.data.display_url || data.data.url,
  };
}

async function uploadToCloudinary(config, image, filename) {
  if (!config.cloudinaryCloudName || !config.cloudinaryUploadPreset) {
    throw new Error("使用 cloudinary 時必須設定 CLOUDINARY_CLOUD_NAME 與 CLOUDINARY_UPLOAD_PRESET。");
  }

  const form = new FormData();
  form.append("file", `data:${image.mimeType};base64,${image.base64}`);
  form.append("upload_preset", config.cloudinaryUploadPreset);
  form.append("public_id", filename.replace(/\.[^.]+$/, ""));

  const url = `https://api.cloudinary.com/v1_1/${encodeURIComponent(
    config.cloudinaryCloudName
  )}/image/upload`;
  const res = await fetch(url, {
    method: "POST",
    body: form,
    signal: AbortSignal.timeout(30000),
  });
  const data = await res.json();
  if (!res.ok || !data?.secure_url) {
    throw new Error(`Cloudinary 上傳失敗: ${JSON.stringify(data).slice(0, 300)}`);
  }

  return {
    originalUrl: data.secure_url,
    previewUrl: data.secure_url,
  };
}

async function uploadToGitHubRaw(config, image, filename) {
  if (!config.githubRepository || !config.githubToken) {
    throw new Error("使用 github_raw 時必須設定 GITHUB_REPOSITORY（格式 owner/repo）與 GITHUB_TOKEN。");
  }

  const repoPath = `generated/${filename}`;
  const apiUrl = `https://api.github.com/repos/${config.githubRepository}/contents/${repoPath}`;
  const headers = {
    Authorization: `Bearer ${config.githubToken}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  // Check if file already exists (to supply sha for overwrite if re-run on same day)
  let existingSha;
  const checkRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(config.githubBranch)}`, {
    headers,
    signal: AbortSignal.timeout(15000),
  });
  if (checkRes.ok) {
    const existing = await checkRes.json();
    existingSha = existing.sha;
  }

  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message: `chore: add daily morning image ${filename}`,
      content: image.base64,
      branch: config.githubBranch,
      ...(existingSha ? { sha: existingSha } : {}),
    }),
    signal: AbortSignal.timeout(30000),
  });

  if (!putRes.ok) {
    const errText = await putRes.text().catch(() => "");
    throw new Error(`GitHub 上傳圖片失敗 HTTP ${putRes.status}: ${errText.slice(0, 300)}`);
  }

  const rawUrl = `https://raw.githubusercontent.com/${config.githubRepository}/${config.githubBranch}/${repoPath}`;

  // Wait briefly until GitHub Raw CDN serves HTTP 200 (ensures LINE can fetch it)
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const headRes = await fetch(rawUrl, { method: "HEAD", signal: AbortSignal.timeout(8000) }).catch(
      () => null
    );
    if (headRes?.ok) {
      return { originalUrl: rawUrl, previewUrl: rawUrl };
    }
    await new Promise((r) => setTimeout(r, 1500));
  }

  return { originalUrl: rawUrl, previewUrl: rawUrl };
}
