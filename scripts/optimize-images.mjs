import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const IMG_DIR = path.resolve("public/images");

async function main() {
  const files = fs
    .readdirSync(IMG_DIR)
    .filter((file) => /\.jpe?g$/i.test(file))
    .sort();

  let totalBefore = 0;
  let totalAfter = 0;

  for (const file of files) {
    const filePath = path.join(IMG_DIR, file);
    const inputBuffer = fs.readFileSync(filePath);
    const before = inputBuffer.length;
    totalBefore += before;

    const buffer = await sharp(inputBuffer)
      .resize({ width: 1600, withoutEnlargement: true })
      .jpeg({ quality: 80, mozjpeg: true })
      .toBuffer();

    if (buffer.length < before) {
      fs.writeFileSync(filePath, buffer);
      totalAfter += buffer.length;
    } else {
      totalAfter += before;
    }
  }

  console.log(
    `Optimized ${files.length} JPEGs: ${(totalBefore / (1024 * 1024)).toFixed(2)} MB -> ${(totalAfter / (1024 * 1024)).toFixed(2)} MB`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
