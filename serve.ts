// Server statis sederhana untuk app/ — hanya untuk pengembangan lokal.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync, statSync } from "node:fs";
import { join, extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json"
};

const here = fileURLToPath(new URL(".", import.meta.url));
const appDir = resolve(join(here, "app"));

const args = process.argv.slice(2);
let port = 8080;
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--port" && args[i + 1]) {
    const p = Number(args[i + 1]);
    if (Number.isInteger(p) && p >= 1 && p <= 65535) port = p;
    i++;
  }
}

const server = createServer(async (req, res) => {
  try {
    const rawPath = decodeURIComponent(new URL(req.url ?? "/", "http://127.0.0.1").pathname);
    let rel = rawPath === "/" ? "index.html" : rawPath.replace(/^\//, "");
    const filePath = resolve(join(appDir, rel));
    if (filePath !== appDir && !filePath.startsWith(appDir + sep)) {
      res.writeHead(403, { "content-type": "text/plain; charset=utf-8" });
      res.end("Forbidden");
      return;
    }
    if (!existsSync(filePath) || !statSync(filePath).isFile()) {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }
    const body = await readFile(filePath);
    res.writeHead(200, {
      "content-type": MIME[extname(filePath)] ?? "application/octet-stream",
      "cache-control": "no-store"
    });
    res.end(body);
  } catch {
    res.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
    res.end("Internal error");
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`ARUNIKA berjalan di http://127.0.0.1:${port}/`);
});
