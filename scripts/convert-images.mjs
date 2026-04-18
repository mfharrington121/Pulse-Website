import sharp from "sharp";
import { readdirSync, statSync } from "fs";
import { join, extname, basename } from "path";

const assetsDir = new URL("../attached_assets/", import.meta.url).pathname;

const images = readdirSync(assetsDir).filter((f) => {
  const ext = extname(f).toLowerCase();
  return [".png", ".jpg", ".jpeg"].includes(ext);
});

let totalBefore = 0;
let totalAfter = 0;

for (const file of images) {
  const inputPath = join(assetsDir, file);
  const outputName = basename(file, extname(file)) + ".webp";
  const outputPath = join(assetsDir, outputName);

  const sizeBefore = statSync(inputPath).size;
  totalBefore += sizeBefore;

  await sharp(inputPath)
    .webp({ quality: 82 })
    .toFile(outputPath);

  const sizeAfter = statSync(outputPath).size;
  totalAfter += sizeAfter;

  const pct = Math.round((1 - sizeAfter / sizeBefore) * 100);
  console.log(`${file} → ${outputName}  ${(sizeBefore/1024).toFixed(0)}KB → ${(sizeAfter/1024).toFixed(0)}KB  (-${pct}%)`);
}

console.log(`\nTotal: ${(totalBefore/1024/1024).toFixed(1)}MB → ${(totalAfter/1024/1024).toFixed(1)}MB  (-${Math.round((1-totalAfter/totalBefore)*100)}%)`);
