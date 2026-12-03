import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC_DIR = path.resolve("videos/frames");
const OUT_DIR = path.resolve("public/frames");

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const files = fs
    .readdirSync(SRC_DIR)
    .filter((file) => file.endsWith(".webp"))
    .sort();

  let totalSrcBytes = 0;
  let totalOutBytes = 0;

  const CONCURRENCY = 6;
  let cursor = 0;

  async function worker() {
    while (cursor < files.length) {
      const idx = cursor++;
      const file = files[idx];
      const srcPath = path.join(SRC_DIR, file);
      const outPath = path.join(OUT_DIR, file);

      totalSrcBytes += fs.statSync(srcPath).size;
      await sharp(srcPath)
        .resize(1440, 810, { fit: "cover" })
        .webp({ quality: 68, effort: 5 })
        .toFile(outPath);
      totalOutBytes += fs.statSync(outPath).size;
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

  const srcMB = (totalSrcBytes / (1024 * 1024)).toFixed(2);
  const outMB = (totalOutBytes / (1024 * 1024)).toFixed(2);
  const avgKB = (totalOutBytes / files.length / 1024).toFixed(1);
  console.log(
    `Optimized ${files.length} frames: ${srcMB} MB -> ${outMB} MB (avg ${avgKB} KB/frame)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
