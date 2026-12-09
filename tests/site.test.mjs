import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import { load } from "cheerio";

test("a geração entrega páginas com conteúdo legível e destinos internos válidos", () => {
  execFileSync(process.execPath, ["scripts/generate.mjs", "--test"]);
  const manifest = JSON.parse(readFileSync(".generated-test/routes.json"));
  assert.ok(manifest.length >= 8);
  const titles = new Set();
  for (const route of manifest) {
    const $ = load(readFileSync(`.generated-test/${route.file}`, "utf8"));
    assert.equal($("html").attr("lang"), "pt-BR");
    assert.equal($("h1").length, 1, route.path);
    assert.ok($("main").text().trim().length > 80);
    assert.ok($("meta[name=description]").attr("content").length > 30);
    assert.equal($("meta[name=robots]").attr("content"), "noindex, nofollow");
    assert.ok(!titles.has($("title").text()));
    titles.add($("title").text());
    for (const el of $('a[href^="/"]').toArray()) {
      const href = $(el).attr("href").split("#")[0];
      assert.ok(
        manifest.some((r) => r.path === href) || existsSync(`public${href}`),
        `${route.path}: ${href}`,
      );
    }
    for (const el of $('script[type="application/ld+json"]').toArray())
      JSON.parse($(el).html());
  }
});

test("produção recusa ausência de domínio e prévia não libera indexação", () => {
  const result = spawnSync(
    process.execPath,
    ["scripts/generate.mjs", "--test", "--production"],
    { env: { ...process.env, SITE_URL: "", SITE_INDEXABLE: "true" } },
  );
  assert.notEqual(result.status, 0);
  assert.match(result.stderr.toString(), /SITE_URL/);
});

test("produção gera canonical e sitemap coerentes sem indexar a página 404", () => {
  execFileSync(
    process.execPath,
    ["scripts/generate.mjs", "--test", "--production"],
    {
      env: {
        ...process.env,
        SITE_URL: "https://artecruz.example",
        SITE_INDEXABLE: "true",
        CF_PAGES_BRANCH: "main",
        CF_PAGES_ENVIRONMENT: "production",
      },
    },
  );
  const $ = load(
    readFileSync(
      ".generated-test/projetos/auto-de-natal-2026/index.html",
      "utf8",
    ),
  );
  assert.equal(
    $("link[rel=canonical]").attr("href"),
    "https://artecruz.example/projetos/auto-de-natal-2026/",
  );
  assert.equal($("meta[name=robots]").attr("content"), "index, follow");
  const xml = readFileSync(".generated-test/public/sitemap.xml", "utf8");
  assert.ok(
    xml.includes("https://artecruz.example/projetos/auto-de-natal-2026/"),
  );
  assert.ok(!xml.includes("/404"));
  const error = load(readFileSync(".generated-test/404.html", "utf8"));
  assert.equal(error("meta[name=robots]").attr("content"), "noindex, nofollow");
  execFileSync(process.execPath, ["scripts/generate.mjs", "--test"]);
});

test("build de preview do Cloudflare bloqueia indexação mesmo com variável true", () => {
  execFileSync(
    process.execPath,
    ["scripts/generate.mjs", "--test", "--production"],
    {
      env: {
        ...process.env,
        SITE_URL: "https://artecruz.example",
        SITE_INDEXABLE: "true",
        CF_PAGES_BRANCH: "feature",
        CF_PAGES_ENVIRONMENT: "preview",
      },
    },
  );
  const $ = load(readFileSync(".generated-test/index.html", "utf8"));
  assert.equal($("meta[name=robots]").attr("content"), "noindex, nofollow");
  assert.match(
    readFileSync(".generated-test/public/_headers", "utf8"),
    /X-Robots-Tag: noindex/,
  );
  execFileSync(process.execPath, ["scripts/generate.mjs", "--test"]);
});
