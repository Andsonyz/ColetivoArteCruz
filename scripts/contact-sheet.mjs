import sharp from "sharp";
import { readFile, mkdir } from "node:fs/promises";
const posts = JSON.parse(await readFile("content/instagram-raw.json", "utf8"));
const width = 1000,
  cell = 200,
  height = Math.ceil(posts.length / 5) * 170;
const layers = [];
for (const [i, p] of posts.entries()) {
  const x = (i % 5) * cell,
    y = Math.floor(i / 5) * 170;
  layers.push({
    input: await sharp("public" + p.image)
      .resize(200, 140, { fit: "cover" })
      .toBuffer(),
    left: x,
    top: y,
  });
  layers.push({
    input: Buffer.from(
      `<svg width="200" height="30"><rect width="200" height="30" fill="white"/><text x="5" y="20" font-size="15">${p.id}</text></svg>`,
    ),
    left: x,
    top: y + 140,
  });
}
await mkdir("reports", { recursive: true });
await sharp({ create: { width, height, channels: 3, background: "white" } })
  .composite(layers)
  .png()
  .toFile("reports/acervo-contato.png");
