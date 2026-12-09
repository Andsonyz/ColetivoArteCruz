import { preview } from "vite";
import { chromium } from "@playwright/test";
import lighthouse from "lighthouse";
import { mkdir, writeFile } from "node:fs/promises";
const server = await preview({ preview: { port: 4175, strictPort: true } });
const browser = await chromium.launch({
  headless: true,
  args: ["--remote-debugging-port=9222"],
});
try {
  const result = await lighthouse("http://127.0.0.1:4175/", {
    port: 9222,
    output: ["json", "html"],
    onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
  });
  await mkdir("reports", { recursive: true });
  const name = process.env.LAB_REPORT_NAME || "lighthouse";
  await writeFile(`reports/${name}.json`, result.report[0]);
  await writeFile(`reports/${name}.html`, result.report[1]);
  console.log(
    Object.fromEntries(
      Object.entries(result.lhr.categories).map(([key, value]) => [
        key,
        Math.round(value.score * 100),
      ]),
    ),
  );
} finally {
  await browser.close();
  await new Promise((r) => server.httpServer.close(r));
}
