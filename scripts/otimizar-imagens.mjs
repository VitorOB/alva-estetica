// Otimiza as fotos da clínica para o site.
//
// Uso:  npm run otimizar-imagens                (lê fotos-originais/ e grava em public/fotos/)
//       npm run otimizar-imagens -- pasta-in pasta-out
//
// Para cada foto (jpg, jpeg, png, webp, avif, tif), gera:
//   nome-480.webp, nome-960.webp, nome-1600.webp   (e as mesmas larguras em .avif)
//   nome-og.jpg                                     (1200x630, para compartilhamento)
// Cada arquivo fica com até ~200 KB: a qualidade baixa aos poucos até caber.
// No fim, mostra o trecho para colar no src/content/siteConfig.ts.
import sharp from "sharp";
import { readdir, mkdir, stat } from "node:fs/promises";
import { extname, basename, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const input = resolve(root, process.argv[2] ?? "fotos-originais");
const output = resolve(root, process.argv[3] ?? "public/fotos");
const WIDTHS = [480, 960, 1600];
const LIMIT = 200 * 1024;
const FORMATS = {
  webp: { start: 80, min: 40, options: (q) => ({ quality: q, effort: 5 }) },
  avif: { start: 62, min: 30, options: (q) => ({ quality: q, effort: 5 }) },
};

const slug = (name) =>
  name
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

async function encode(pipeline, format, file) {
  const { start, min, options } = FORMATS[format];
  let quality = start;
  let buffer;
  do {
    buffer = await pipeline.clone()[format](options(quality)).toBuffer();
    if (buffer.length <= LIMIT) break;
    quality -= 6;
  } while (quality >= min);
  await sharp(buffer).toFile(file);
  return { size: buffer.length, quality };
}

const files = (await readdir(input).catch(() => [])).filter((f) => /\.(jpe?g|png|webp|avif|tiff?)$/i.test(f));
if (!files.length) {
  console.log(`Nenhuma foto encontrada em ${input}. Coloque as fotos originais nessa pasta e rode de novo.`);
  process.exit(0);
}
await mkdir(output, { recursive: true });

const report = [];
for (const file of files) {
  const name = slug(basename(file, extname(file)));
  const source = sharp(resolve(input, file)).rotate(); // respeita a orientação da câmera
  const meta = await source.metadata();
  const width = meta.autoOrient?.width ?? meta.width;
  const height = meta.autoOrient?.height ?? meta.height;

  for (const w of WIDTHS) {
    const pipeline = source.clone().resize({ width: Math.min(w, width), withoutEnlargement: true });
    for (const format of Object.keys(FORMATS)) {
      const target = resolve(output, `${name}-${w}.${format}`);
      const { size, quality } = await encode(pipeline, format, target);
      report.push({ arquivo: `${name}-${w}.${format}`, kb: Math.round(size / 1024), qualidade: quality });
    }
  }
  const og = resolve(output, `${name}-og.jpg`);
  await source.clone().resize(1200, 630, { fit: "cover", position: "attention" }).jpeg({ quality: 78, mozjpeg: true }).toFile(og);
  report.push({ arquivo: `${name}-og.jpg`, kb: Math.round((await stat(og)).size / 1024), qualidade: 78 });

  console.log(`\n${file} → /fotos/${name}\n  { src: "/fotos/${name}", alt: "DESCREVA A FOTO EM PORTUGUÊS", width: ${width}, height: ${height} },`);
}

console.log("");
console.table(report);
const over = report.filter((r) => r.kb > 200);
if (over.length) console.warn(`⚠ ${over.length} arquivo(s) acima de 200 KB mesmo na qualidade mínima. Use uma foto original menor.`);
else console.log(`✓ ${files.length} foto(s) otimizada(s) em ${output}`);
