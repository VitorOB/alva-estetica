// Gera um HTML completo para cada página (texto, <head> com Open Graph e JSON-LD já no arquivo),
// além do sitemap.xml e do robots.txt. Roda no fim do `npm run build`.
// Por que assim: o preview do WhatsApp e do Instagram não roda JavaScript; ele só lê o HTML entregue.
import { readFile, writeFile, rm, mkdir, readdir } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "dist");
const serverEntry = resolve(root, "dist-ssr/entry-server.js");

const { render, headTags, jsonLd, routes, notFoundRoute, site } = await import(pathToFileURL(serverEntry).href);
let template = await readFile(resolve(dist, "index.html"), "utf8");

for (const marker of ['<div id="root"><!--app-html-->', "<!--head-->", "<!--json-ld-->"]) {
  if (!template.includes(marker)) throw new Error(`Marcador ${marker} não encontrado em dist/index.html`);
}

// Preload da fonte dos títulos (subconjunto latino), para o H1 não trocar de fonte depois.
const assets = await readdir(resolve(dist, "assets"));
const titleFont = assets.find((f) => /^hedvig-letters-serif-latin-opsz-normal.*\.woff2$/.test(f));
if (!titleFont) throw new Error("Arquivo da fonte Hedvig (latin) não encontrado em dist/assets");
template = template.replace(
  "<!--head-->",
  `<link rel="preload" href="/assets/${titleFont}" as="font" type="font/woff2" crossorigin />\n    <!--head-->`,
);

const problems = [];

function build(route, url) {
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace("<!--head-->", headTags(route))
    .replace("<!--json-ld-->", jsonLd(route))
    .replace('<div id="root"><!--app-html-->', `<div id="root" data-route="${route.path}">${render(url)}`);

  // Conferências: um H1 por página, nenhum noindex esquecido, toda imagem com alt e tamanho.
  const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1s !== 1) problems.push(`${url}: ${h1s} <h1> (esperado 1)`);
  if (route.index && /noindex/i.test(html)) problems.push(`${url}: contém noindex`);
  const imgs = html.match(/<img\b[^>]*>/g) ?? [];
  const noAlt = imgs.filter((tag) => !/\balt=/.test(tag)).length;
  const noSize = imgs.filter((tag) => !/\bwidth=/.test(tag) || !/\bheight=/.test(tag)).length;
  if (noAlt) problems.push(`${url}: ${noAlt} imagem(ns) sem alt`);
  if (noSize) problems.push(`${url}: ${noSize} imagem(ns) sem width/height`);
  const waLinks = html.match(/href="https:\/\/wa\.me\/[^"]*"[^>]*>/g) ?? [];
  const waBad = waLinks.filter((tag) => !/target="_blank"/.test(tag) || !/rel="noopener/.test(tag)).length;
  if (waBad) problems.push(`${url}: ${waBad} link(s) de WhatsApp sem target/rel`);
  return html;
}

// "/" → index.html; "/tratamentos/peeling" → tratamentos/peeling.html (servido como /tratamentos/peeling, com cleanUrls)
for (const route of routes) {
  const file = route.path === "/" ? "index.html" : `${route.path.slice(1)}.html`;
  await mkdir(dirname(resolve(dist, file)), { recursive: true });
  await writeFile(resolve(dist, file), build(route, route.path));
}
await writeFile(resolve(dist, "404.html"), build(notFoundRoute, "/404"));

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .filter((route) => route.index)
  .map((route) => `  <url><loc>${site.url}${route.path === "/" ? "/" : route.path}</loc><lastmod>${today}</lastmod></url>`)
  .join("\n")}
</urlset>
`;
await writeFile(resolve(dist, "sitemap.xml"), sitemap);

const robots = `User-agent: *
Allow: /

Sitemap: ${site.url}/sitemap.xml
`;
await writeFile(resolve(dist, "robots.txt"), robots);

await rm(resolve(root, "dist-ssr"), { recursive: true, force: true });

if (problems.length) {
  console.error("✗ Problemas encontrados:\n  " + problems.join("\n  "));
  process.exit(1);
}
console.log(`✓ ${routes.length} páginas + 404 pré-renderizadas, sitemap.xml e robots.txt gerados`);
