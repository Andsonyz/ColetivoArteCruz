import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { prepareArchive } from "../scripts/archive.mjs";
const raw = JSON.parse(readFileSync("content/instagram-raw.json", "utf8"));
const editorial = JSON.parse(readFileSync("content/editorial.json", "utf8"));
test("cada publicação recuperada tem revisão, origem e imagem local preservada", () => {
  const archive = prepareArchive(raw, editorial);
  assert.equal(archive.length, 55);
  assert.ok(
    archive.every(
      (p) =>
        p.title &&
        p.summary &&
        p.metadata &&
        p.url.startsWith("https://www.instagram.com/"),
    ),
  );
  for (const post of raw) assert.ok(existsSync("public" + post.image));
});
test("data da postagem não é substituída pela data da atividade histórica", () => {
  const archive = prepareArchive(raw, editorial);
  const post = archive.find((p) => p.id === "DL5M8rOMbDE");
  assert.equal(post.isoDate, "2025-07-09");
  assert.match(post.summary, /2024/);
});
test("publicação duplicada ou sem revisão impede geração", () => {
  assert.throws(() => prepareArchive([raw[0], raw[0]], editorial), /duplicado/);
  assert.throws(() => prepareArchive([raw[0]], {}), /revisão/);
});
