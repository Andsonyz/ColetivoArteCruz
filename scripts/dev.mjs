import { execFileSync } from "node:child_process";
import { createServer } from "vite";
import { watch } from "chokidar";
const generate = () =>
  execFileSync(process.execPath, ["scripts/generate.mjs"], {
    stdio: "inherit",
  });
generate();
const server = await createServer();
await server.listen();
server.printUrls();
let timer;
watch(["content", "templates", "src", "public"], { ignoreInitial: true }).on(
  "all",
  () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      try {
        generate();
        server.ws.send({ type: "full-reload" });
      } catch (e) {
        console.error(e.message);
      }
    }, 150);
  },
);
