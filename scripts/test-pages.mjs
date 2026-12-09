import { spawn } from "node:child_process";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";
const child = spawn(
  process.execPath,
  [
    "node_modules/wrangler/bin/wrangler.js",
    "pages",
    "dev",
    "dist",
    "--port",
    "8788",
    "--ip",
    "127.0.0.1",
  ],
  {
    env: { ...process.env, WRANGLER_SEND_METRICS: "false" },
    stdio: ["ignore", "pipe", "pipe"],
  },
);
let output = "";
child.stdout.on("data", (b) => (output += b));
child.stderr.on("data", (b) => (output += b));
const base = "http://127.0.0.1:8788";
try {
  let ready = false;
  for (let i = 0; i < 90; i++) {
    if (child.exitCode !== null) throw new Error(output);
    try {
      await fetch(base);
      ready = true;
      break;
    } catch {
      await new Promise((r) => setTimeout(r, 500));
    }
  }
  assert.ok(ready, output);
  const result = [];
  for (const path of [
    "/",
    "/o-coletivo/",
    "/projetos/auto-de-natal-2026/",
    "/endereco-que-nao-existe/",
  ]) {
    const response = await fetch(base + path);
    assert.equal(
      response.status,
      path.includes("nao-existe") ? 404 : 200,
      path,
    );
    assert.equal(response.headers.get("x-content-type-options"), "nosniff");
    assert.equal(response.headers.get("x-robots-tag"), "noindex, nofollow");
    assert.ok(
      response.headers
        .get("content-security-policy")
        .includes("frame-ancestors 'none'"),
    );
    result.push({
      path,
      status: response.status,
      headers: Object.fromEntries(response.headers),
    });
  }
  assert.match(
    await (await fetch(base + "/robots.txt")).text(),
    /Disallow: \//,
  );
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.goto(base);
    await page.getByRole("button", { name: "Menu" }).click();
    assert.equal(
      await page
        .getByRole("button", { name: "Menu" })
        .getAttribute("aria-expanded"),
      "true",
    );
    await Promise.all([
      page.waitForURL("**/projetos/"),
      page
        .getByRole("navigation")
        .getByRole("link", { name: "Projetos", exact: true })
        .click(),
    ]);
    assert.match(await page.locator("h1").textContent(), /Projetos/);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
  await mkdir("reports", { recursive: true });
  await writeFile("reports/pages.json", JSON.stringify(result, null, 2));
  console.log(
    "Cloudflare Pages local: páginas 200, destino ausente 404 e cabeçalhos verificados.",
  );
} finally {
  if (process.platform === "win32")
    spawn("taskkill", ["/pid", String(child.pid), "/t", "/f"], {
      stdio: "ignore",
    });
  else child.kill("SIGTERM");
}
