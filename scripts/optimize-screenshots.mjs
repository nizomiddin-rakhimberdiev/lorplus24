// Re-encodes docs/screenshots/*.png as palette PNGs (~4x smaller, visually identical for UI shots).
import sharp from "sharp";
import { readdirSync, writeFileSync } from "node:fs";
const dir = "docs/screenshots";
for (const f of readdirSync(dir).filter((f) => f.endsWith(".png"))) {
  const p = `${dir}/${f}`;
  writeFileSync(p, await sharp(p).png({ palette: true, quality: 85, effort: 8 }).toBuffer());
}
