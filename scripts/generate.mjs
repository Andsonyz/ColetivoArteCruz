import { mkdir, readFile, writeFile, cp, rm } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import nunjucks from "nunjucks";
import matter from "gray-matter";
import { marked } from "marked";
import sharp from "sharp";
import { loadEnv } from "vite";
import { groupEvents } from "./events.mjs";
import { prepareArchive } from "./archive.mjs";

const workspace = resolve(dirname(fileURLToPath(import.meta.url)), "..");
if (resolve(process.cwd()) !== workspace) {
  throw new Error("Execute o gerador na raiz deste repositório.");
}
const production = process.argv.includes("--production");
const output = process.argv.includes("--test")
  ? ".generated-test"
  : production || process.argv.includes("--build")
    ? ".generated-build"
    : ".generated";
const generatedDirectory = resolve(workspace, output);
if (dirname(generatedDirectory) !== workspace)
  throw new Error("Destino de geração inválido.");

const env = { ...loadEnv("production", process.cwd(), ""), ...process.env };
let origin = "";
if (env.SITE_URL) {
  const url = new URL(env.SITE_URL);
  if (
    url.protocol !== "https:" ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    url.username ||
    url.password
  )
    throw new Error(
      "SITE_URL deve ser uma origem HTTPS sem caminho ou credenciais.",
    );
  origin = url.origin;
}
if (production && !origin)
  throw new Error("SITE_URL é obrigatória para produção.");
const indexable =
  production &&
  env.SITE_INDEXABLE === "true" &&
  env.CF_PAGES_ENVIRONMENT !== "preview" &&
  (!env.CF_PAGES_BRANCH || env.CF_PAGES_BRANCH === "main");
const site = JSON.parse(await readFile("content/site.json", "utf8"));
const events = groupEvents(site.events);
const highlights = JSON.parse(
  await readFile("content/highlights.json", "utf8"),
);
const archive = prepareArchive(
  JSON.parse(await readFile("content/instagram-raw.json", "utf8")),
  JSON.parse(await readFile("content/editorial.json", "utf8")),
);
const people = JSON.parse(await readFile("content/people.json", "utf8")).map(
  (person) => ({
    ...person,
    source: archive.find((p) => p.id === person.sourceId),
  }),
);
const projects = await Promise.all(
  site.projects.map(async (slug) => {
    if (!/^[a-z0-9-]+$/.test(slug)) throw new Error("Slug inválido");
    const { data, content } = matter(
      await readFile(`content/${slug}.md`, "utf8"),
    );
    if (data.slug !== slug || !data.title || !data.description)
      throw new Error(`Conteúdo inválido: ${slug}`);
    return {
      ...data,
      cover: data.artwork || archive.find((p) => p.id === data.coverId)?.image,
      gallery: (data.gallery || [])
        .map((id) => archive.find((p) => p.id === id))
        .filter(Boolean),
      body: marked.parse(content),
    };
  }),
);
const pages = [
  {
    path: "/",
    file: "index.html",
    kind: "home",
    title: "Coletivo Arte-Cruz | Arte e cultura em Riacho da Cruz",
    description: site.description,
  },
  {
    path: "/o-coletivo/",
    file: "o-coletivo/index.html",
    kind: "about",
    title: "O coletivo | Coletivo Arte-Cruz",
    description:
      "Conheça o Coletivo Arte-Cruz e encontre seu perfil oficial para acompanhar os comunicados e as atividades do grupo.",
  },
  {
    path: "/projetos/",
    file: "projetos/index.html",
    kind: "projects",
    title: "Projetos | Coletivo Arte-Cruz",
    description:
      "Teatro, música, formação e ações culturais do Coletivo Arte-Cruz. Explore os projetos realizados e o registro da edição cancelada de 2026.",
  },
  ...projects.map((project) => ({
    path: `/projetos/${project.slug}/`,
    file: `projetos/${project.slug}/index.html`,
    kind: "project",
    title: `${project.title} — ${project.year} | Coletivo Arte-Cruz`,
    description: project.description,
    project,
  })),
  {
    path: "/memoria/",
    file: "memoria/index.html",
    kind: "archive",
    title: "Memória e publicações | Coletivo Arte-Cruz",
    description:
      "Fotografias, ensaios, oficinas, espetáculos e relatos do Coletivo Arte-Cruz, com as publicações originais e suas fontes.",
  },
  ...archive.map((post) => ({
    path: `/memoria/${post.id}/`,
    file: `memoria/${post.id}/index.html`,
    kind: "post",
    title: `${post.title} | Memória Arte-Cruz`,
    description: post.summary,
    post,
  })),
  {
    path: "/pessoas/",
    file: "pessoas/index.html",
    kind: "people",
    title: "Pessoas e direção | Coletivo Arte-Cruz",
    description:
      "Conheça os nomes de direção e coordenação documentados nas publicações do Coletivo Arte-Cruz, com os anos e as fontes de cada crédito.",
  },
  {
    path: "/agenda/",
    file: "agenda/index.html",
    kind: "agenda",
    title: "Agenda | Coletivo Arte-Cruz",
    description:
      "Acompanhe as atividades do Coletivo Arte-Cruz. Consulte a programação publicada e os comunicados no perfil oficial do grupo.",
  },
  {
    path: "/contato/",
    file: "contato/index.html",
    kind: "contact",
    title: "Contato | Coletivo Arte-Cruz",
    description:
      "Entre em contato com o Coletivo Arte-Cruz pelo Instagram oficial para conversar sobre o grupo, projetos e parcerias.",
  },
  {
    path: "/acessibilidade/",
    file: "acessibilidade/index.html",
    kind: "accessibility",
    title: "Acessibilidade | Coletivo Arte-Cruz",
    description:
      "Conheça os recursos de navegação por teclado, leitura, contraste e redução de movimento do site do Coletivo Arte-Cruz.",
  },
  {
    path: "/404.html",
    file: "404.html",
    kind: "error",
    title: "Página não encontrada | Coletivo Arte-Cruz",
    description:
      "Este endereço não foi encontrado. Volte ao início ou explore os projetos do Coletivo Arte-Cruz.",
  },
];
await rm(generatedDirectory, { recursive: true, force: true });
await mkdir(`${output}/public/media`, { recursive: true });
await cp("public", `${output}/public`, {
  recursive: true,
  filter: (path) =>
    !path.endsWith("cenario-estrelas.png") &&
    !(path.includes("instagram") && path.endsWith(".jpg")),
});
await cp("src", `${output}/src`, { recursive: true });
await sharp("public/media/marca-original.png")
  .webp({ lossless: true })
  .toFile(`${output}/public/media/marca.webp`);
await sharp("public/media/cenario-estrelas.png")
  .resize({ width: 1664, withoutEnlargement: true })
  .webp({ quality: 82 })
  .toFile(`${output}/public/media/cenario-estrelas.webp`);
await mkdir(`${output}/public/media/instagram`, { recursive: true });
await Promise.all(
  archive.map(async (post) => {
    for (const width of [320, 640])
      await sharp(`public/media/instagram/${post.id}.jpg`)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toFile(`${output}/public/media/instagram/${post.id}-${width}.webp`);
  }),
);
// A imagem social é um cartaz tipográfico, sem representar uma fotografia do espetáculo.
const og = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#47204f"/><rect x="0" y="0" width="400" height="12" fill="#1ca89e"/><rect x="400" width="400" height="12" fill="#de5d91"/><rect x="800" width="400" height="12" fill="#e9ab4e"/><text x="80" y="130" font-family="sans-serif" font-size="27" fill="#f5db9c">RIACHO DA CRUZ / RN</text><text x="80" y="280" font-family="serif" font-size="90" fill="#ffffff">Coletivo</text><text x="80" y="385" font-family="serif" font-size="90" fill="#ffffff">Arte-Cruz</text><text x="80" y="535" font-family="sans-serif" font-size="25" fill="#ffffff">Artes cênicas, corporais e musicais</text><path d="m980 160 25 80 80 25-80 25-25 80-25-80-80-25 80-25Z" fill="#e9ab4e"/></svg>`;
await sharp(Buffer.from(og))
  .png()
  .toFile(`${output}/public/media/compartilhamento.png`);
const template = nunjucks.configure(resolve("templates"), { autoescape: true });
for (const page of pages) {
  const canonical =
    origin && page.kind !== "error" ? `${origin}${page.path}` : "";
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: site.name,
        ...(origin ? { url: origin, "@id": `${origin}/#coletivo` } : {}),
        sameAs: [site.instagram],
      },
      ...(canonical
        ? [
            {
              "@type": "WebPage",
              name: page.title,
              url: canonical,
              description: page.description,
              inLanguage: "pt-BR",
            },
            ...(page.path !== "/"
              ? [
                  {
                    "@type": "BreadcrumbList",
                    itemListElement: [
                      {
                        "@type": "ListItem",
                        position: 1,
                        name: "Início",
                        item: origin + "/",
                      },
                      {
                        "@type": "ListItem",
                        position: 2,
                        name: page.project?.title || page.title.split(" |")[0],
                        item: canonical,
                      },
                    ],
                  },
                ]
              : []),
          ]
        : []),
    ],
  };
  if (page.kind === "agenda")
    schema["@graph"].push(
      ...events.upcoming.map((event) => ({
        "@type": "Event",
        name: event.title,
        startDate: event.start,
        location: { "@type": "Place", name: event.location },
        url: event.url,
      })),
    );
  const html = template.render("page.njk", {
    site,
    projects,
    archive,
    people,
    highlights,
    categories: [...new Set(archive.map((p) => p.category))],
    events,
    page,
    canonical,
    origin,
    robots:
      indexable && page.kind !== "error"
        ? "index, follow"
        : "noindex, nofollow",
    schema: JSON.stringify(schema).replaceAll("<", "\\u003c"),
  });
  await mkdir(resolve(output, page.file, ".."), { recursive: true });
  await writeFile(`${output}/${page.file}`, html);
}
await writeFile(
  `${output}/routes.json`,
  JSON.stringify(
    pages.map(({ path, file }) => ({ path, file })),
    null,
    2,
  ),
);
await writeFile(
  `${output}/public/robots.txt`,
  indexable
    ? `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`
    : "User-agent: *\nDisallow: /\n",
);
const urls = origin ? pages.filter((p) => p.kind !== "error") : [];
await writeFile(
  `${output}/public/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((p) => `\n  <url><loc>${origin}${p.path}</loc></url>`).join("")}\n</urlset>`,
);
await writeFile(
  `${output}/public/llms.txt`,
  `# ${site.name}\n\n${site.description}\n\n## Fontes oficiais\n- [Instagram](${site.instagram})\n${
    origin
      ? pages
          .filter((p) => p.kind !== "error")
          .map((p) => `- [${p.title}](${origin}${p.path})`)
          .join("\n")
      : ""
  }\n`,
);
await writeFile(
  `${output}/public/_headers`,
  `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'none'\n${!indexable ? "  X-Robots-Tag: noindex, nofollow\n" : ""}`,
);
console.log(
  `${pages.length} páginas geradas. Indexação: ${indexable ? "liberada" : "bloqueada (prévia)"}.`,
);
