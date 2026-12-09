import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = [
  "/",
  "/o-coletivo/",
  "/projetos/",
  "/projetos/auto-de-natal-2026/",
  "/agenda/",
  "/contato/",
  "/acessibilidade/",
  "/404.html",
  "/memoria/",
  "/memoria/DQSTZ4dkq7T/",
  "/pessoas/",
  "/projetos/auto-de-natal-2025/",
];

test("galeria preserva a proporção das imagens publicadas", async ({
  page,
}) => {
  await page.goto("/projetos/auto-de-natal-2026/");
  const image = page.locator(".gallery img").first();
  await image.scrollIntoViewIfNeeded();
  await expect(image).toBeVisible();
  await image.evaluate((el) => el.decode());
  const ratios = await image.evaluate((el) => ({
    rendered:
      el.getBoundingClientRect().width / el.getBoundingClientRect().height,
    natural: el.naturalWidth / el.naturalHeight,
  }));
  expect(ratios.rendered).toBeCloseTo(ratios.natural, 2);
});

test("controles do topo possuem alvos de toque de pelo menos 24 pixels", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  for (const control of [
    page.locator("[data-motion-toggle]"),
    page.locator(".utility-bar a"),
  ]) {
    const box = await control.boundingBox();
    expect(box?.height).toBeGreaterThanOrEqual(24);
  }
});
test("estrelas se movimentam e param quando o visitante pausa as animações", async ({
  page,
}) => {
  await page.goto("/projetos/auto-de-natal-2026/");
  const star = page.locator(".project-hero .floating-star").first();
  const before = await star.evaluate((el) => getComputedStyle(el).transform);
  await page.waitForFunction((previous) => {
    const el = document.querySelector(".project-hero .floating-star");
    return el && getComputedStyle(el).transform !== previous;
  }, before);
  await page.locator("[data-motion-toggle]").click();
  expect(await star.evaluate((el) => getComputedStyle(el).animationName)).toBe(
    "none",
  );
});

test("movimento pode ser pausado e a preferência persiste entre páginas", async ({
  page,
}) => {
  await page.goto("/");
  const toggle = page.locator("[data-motion-toggle]");
  await expect(toggle).toHaveCount(1);
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
  await page.goto("/projetos/");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
});
test("edição cancelada não é anunciada como espetáculo futuro", async ({
  page,
}) => {
  await page.goto("/projetos/auto-de-natal-2026/");
  await expect(
    page.getByRole("heading", { name: "Edição cancelada", exact: true }),
  ).toBeVisible();
  const schema = await page
    .locator('script[type="application/ld+json"]')
    .textContent();
  expect(schema).not.toContain('"@type":"Event"');
});
test("memória filtra por texto e oferece recuperação quando não há resultado", async ({
  page,
}) => {
  await page.goto("/memoria/");
  await page.getByLabel("Pesquisar no acervo").fill("Raimundo");
  await expect(page.locator("[data-archive-card]:visible")).toHaveCount(2);
  await page.getByLabel("Pesquisar no acervo").fill("zzzinexistentezzz");
  await expect(page.locator("[data-empty]")).toBeVisible();
  await page.getByRole("button", { name: "Limpar filtros" }).click();
  await expect(page.locator("[data-archive-card]:visible")).toHaveCount(55);
});
test("navegação interna apresenta saída animada e conclui o destino", async ({
  page,
}) => {
  await page.goto("/");
  let curtainStarted = false;
  await page.exposeFunction("captureCurtain", () => {
    curtainStarted = true;
  });
  await page.evaluate(() => {
    new MutationObserver(() => {
      if (document.documentElement.classList.contains("is-leaving"))
        window.captureCurtain();
    }).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
  });
  expect(
    await page
      .locator(".page-curtain")
      .evaluate((el) => parseFloat(getComputedStyle(el).transitionDuration)),
  ).toBeGreaterThan(0);
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Projetos", exact: true })
    .click();
  await page.waitForURL("**/projetos/");
  expect(curtainStarted).toBe(true);
  await expect(page.locator("h1")).toHaveText("Projetos.");
});
for (const width of [390, 1440]) {
  for (const route of routes) {
    test(`${width}px: ${route} tem conteúdo acessível e não transborda`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(route);
      await expect(page.locator("h1")).toBeVisible();
      await expect(page.locator("header")).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(results.violations).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
}
test("menu móvel abre, fecha com Escape e devolve foco", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu" });
  await expect(page.getByRole("navigation")).toBeHidden();
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "O coletivo", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(page.getByRole("navigation")).toBeHidden();
});
test("primeiro Tab oferece salto ao conteúdo", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Pular para o conteúdo" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});
test("conteúdo e navegação móvel funcionam sem JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("navigation")).toBeVisible();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Projetos", exact: true })
    .click();
  await expect(page.locator("h1")).toHaveText("Projetos.");
  await context.close();
});
test("leitura a 320px e movimento reduzido", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const route of routes) {
    await page.goto(route);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    expect(
      await page.evaluate(
        () => getComputedStyle(document.documentElement).scrollBehavior,
      ),
    ).toBe("auto");
  }
});
test("capturas de revisão em desktop e celular", async ({ page }) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto("/");
    await page.screenshot({
      path: `reports/inicio-${width}.png`,
      fullPage: true,
      animations: "disabled",
    });
  }
});

test("capturas do projeto e das equipes para revisão visual", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  for (const [route, name] of [
    ["/projetos/auto-de-natal-2026/", "auto-2026"],
    ["/pessoas/", "pessoas"],
  ]) {
    await page.goto(route);
    await page.screenshot({
      path: `reports/${name}-1440.png`,
      fullPage: true,
      animations: "disabled",
    });
  }
});
