// Domínio .example exclusivamente para testar a geração de produção localmente.
// Sempre restaura uma build de prévia, inclusive se o Lighthouse falhar.
import { execFileSync } from "node:child_process";
const run = (args, env = process.env) =>
  execFileSync(process.execPath, args, { stdio: "inherit", env });
const fixture = {
  ...process.env,
  SITE_URL: "https://artecruz.example",
  SITE_INDEXABLE: "true",
  CF_PAGES_BRANCH: "main",
  CF_PAGES_ENVIRONMENT: "production",
  LAB_REPORT_NAME: "lighthouse-production-fixture",
};
try {
  run(["scripts/generate.mjs", "--production"], fixture);
  run(["node_modules/vite/bin/vite.js", "build"], fixture);
  run(["scripts/lighthouse.mjs"], fixture);
} finally {
  run(["scripts/generate.mjs", "--build"]);
  run(["node_modules/vite/bin/vite.js", "build"]);
}
