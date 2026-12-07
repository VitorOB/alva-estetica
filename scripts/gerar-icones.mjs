// Gera favicon-32.png e apple-touch-icon.png (180px) a partir de public/favicon.svg.
// Rode depois de trocar o favicon.svg: npm run icones
import sharp from "sharp";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const pub = resolve(import.meta.dirname, "../public");
const svg = await readFile(resolve(pub, "favicon.svg"));

await sharp(svg, { density: 384 }).resize(32, 32).png().toFile(resolve(pub, "favicon-32.png"));
// O iPhone arredonda os cantos sozinho: o ícone de 180px vai sem transparência.
await sharp(svg, { density: 1200 }).resize(180, 180).flatten({ background: "#1C2541" }).png().toFile(resolve(pub, "apple-touch-icon.png"));
console.log("✓ favicon-32.png e apple-touch-icon.png gerados em public/");
