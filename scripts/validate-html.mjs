import { HtmlValidate } from "html-validate";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import assert from "node:assert/strict";
import { load } from "cheerio";
const validator = new HtmlValidate({
  extends: ["html-validate:recommended"],
  rules: {
    "void-style": "off",
    "no-trailing-whitespace": "off",
    "long-title": "off",
    "svg-focusable": "off",
  },
});
const routes = JSON.parse(
  await readFile(".generated-build/routes.json", "utf8"),
);
let errors = 0;
for (const route of routes) {
  const $ = load(await readFile(`dist/${route.file}`, "utf8"));
  for (const element of $(
    'img[src],script[src],link[rel="stylesheet"]',
  ).toArray()) {
    const src = $(element).attr("src") || $(element).attr("href");
    if (src?.startsWith("/"))
      assert.ok(
        existsSync(`dist${src}`),
        `${route.path}: asset ausente ${src}`,
      );
  }
  const report = await validator.validateFile(`dist/${route.file}`);
  if (!report.valid) {
    console.error(
      route.path,
      JSON.stringify(report.results.flatMap((r) => r.messages)),
    );
    errors += report.errorCount;
  }
}
if (errors) process.exitCode = 1;
else console.log(`${routes.length} documentos HTML válidos.`);
