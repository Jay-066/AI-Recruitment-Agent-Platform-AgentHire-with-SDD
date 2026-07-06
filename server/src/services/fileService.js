const fs = require("fs/promises");
const path = require("path");

async function ensureUploadDir() {
  const dir = path.join(process.cwd(), "uploads", "resumes");
  await fs.mkdir(dir, { recursive: true });
  return dir;
}

async function saveUpload(file) {
  const dir = await ensureUploadDir();
  const target = path.join(dir, file.filename);
  return target;
}

module.exports = { ensureUploadDir, saveUpload };
