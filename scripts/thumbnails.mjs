import { readdir } from "node:fs/promises";
import sharp from "sharp";
const dir = new URL("../public/products/", import.meta.url);
for (const file of await readdir(dir)) {
  if (!/^\d+\.webp$/.test(file)) continue;
  for (const width of [320, 640]) {
    const output = file.replace(".webp", "-" + width + ".webp");
    await sharp(decodeURIComponent(new URL(file, dir).pathname))
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(decodeURIComponent(new URL(output, dir).pathname));
  }
}
