// Servidor local que imita a Vercel (cleanUrls): /contato → contato.html, 404.html para o resto.
// Uso: npm run build && npm run preview   (abre em http://127.0.0.1:4310)
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve } from "node:path";
import { brotliCompressSync, constants } from "node:zlib";

const dist = resolve(import.meta.dirname, "../dist");
const port = Number(process.env.PORT ?? 4310);
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
};

// Compacta texto com Brotli e guarda em cache os arquivos com hash, como a Vercel faz.
function send(req, res, status, type, body) {
  const headers = { "Content-Type": type };
  if ((req.url ?? "").startsWith("/assets/")) headers["Cache-Control"] = "public, max-age=31536000, immutable";
  const acceptsBrotli = String(req.headers["accept-encoding"] ?? "").includes("br");
  if (/text|javascript|svg|xml|json/.test(type) && acceptsBrotli) {
    body = brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 9 } });
    headers["Content-Encoding"] = "br";
  }
  res.writeHead(status, headers);
  res.end(body);
}

async function exists(path) {
  try {
    return (await stat(path)).isFile();
  } catch {
    return false;
  }
}

createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://x");
  const clean = normalize(decodeURIComponent(url.pathname)).replace(/^[/\\]+/, "");
  const candidates = clean === "" || clean === "." ? ["index.html"] : [clean, `${clean}.html`];
  for (const candidate of candidates) {
    const file = join(dist, candidate);
    if (file.startsWith(dist) && (await exists(file))) {
      return send(req, res, 200, types[extname(file)] ?? "application/octet-stream", await readFile(file));
    }
  }
  send(req, res, 404, types[".html"], await readFile(join(dist, "404.html")));
}).listen(port, "127.0.0.1", () => console.log(`Site em http://127.0.0.1:${port}`));
