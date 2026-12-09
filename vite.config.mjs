import { defineConfig } from "vite";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
export default defineConfig(({ command, isPreview }) => {
  const root =
    command === "build" || isPreview ? ".generated-build" : ".generated";
  const routes =
    command === "build"
      ? JSON.parse(readFileSync(`${root}/routes.json`, "utf8"))
      : [];
  return {
    root: resolve(root),
    publicDir: resolve(root, "public"),
    build: {
      outDir: resolve("dist"),
      emptyOutDir: true,
      rollupOptions: {
        input:
          command === "build"
            ? Object.fromEntries(
                routes.map((r, i) => [`page${i}`, resolve(root, r.file)]),
              )
            : undefined,
      },
    },
    server: { host: "127.0.0.1" },
    preview: { host: "127.0.0.1" },
  };
});
