// Gera a imagem estática de cada figura em fios (public/figuras/) e a textura de grão
// (public/textura/grao.webp). Roda no começo do `npm run build`.
//
// Por que existe: o canvas só roda no navegador. No HTML pré-renderizado vai esta imagem,
// desenhada pelo MESMO código (src/lib/fios.ts), na mesma pose e no mesmo enquadramento.
// Ela ocupa o lugar exato do canvas (nada pula na tela), serve quem está sem JavaScript ou
// com movimento reduzido, e o canvas assume por cima dela quando carrega.
import { mkdir, stat } from "node:fs/promises";
import { resolve } from "node:path";
import sharp from "sharp";
import { FIGURAS, NIVEIS, DENSIDADE_CELULAR, figura, preparar } from "../src/lib/fios.ts";
// figura(id) já devolve a figura achatada (Float32Array), a mesma que o Web Worker entrega ao canvas

const root = resolve(import.meta.dirname, "..");
const pastaFiguras = resolve(root, "public/figuras");
const pastaTextura = resolve(root, "public/textura");
await mkdir(pastaFiguras, { recursive: true });
await mkdir(pastaTextura, { recursive: true });

// Larguras geradas e a largura (em px de CSS) que o quadro ocupa na tela, para a espessura
// do fio na imagem bater com a do canvas.
const variantes = [
  { sufixo: "", larguras: [480, 960], densidade: 1, referencia: 620 },
  { sufixo: "-m", larguras: [480, 720], densidade: DENSIDADE_CELULAR, referencia: 340 },
];

/** Pincel que escreve o caminho em SVG em vez de desenhar num canvas. */
function pincelSvg() {
  const partes = [];
  const f = (n) => n.toFixed(1);
  return {
    moveTo: (x, y) => partes.push(`M${f(x)} ${f(y)}`),
    bezierCurveTo: (a, b, c, d, e, g) => partes.push(`C${f(a)} ${f(b)} ${f(c)} ${f(d)} ${f(e)} ${f(g)}`),
    d: () => partes.join(""),
  };
}

const relatorio = [];
for (const [id, def] of Object.entries(FIGURAS)) {
  const prep = preparar(figura(id));
  const [pw, ph] = def.proporcao;
  for (const v of variantes) {
    for (const largura of v.larguras) {
      const altura = Math.round((largura * ph) / pw);
      prep.enquadrar(largura, altura);
      const escalaFio = largura / v.referencia;
      const caminhos = NIVEIS.map((nivel, i) => {
        const p = pincelSvg();
        prep.nivel(p, i, prep.vista, v.densidade);
        return `<path d="${p.d()}" stroke-width="${(nivel.largura * escalaFio).toFixed(2)}" stroke-opacity="${nivel.alpha}"/>`;
      });
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" viewBox="0 0 ${largura} ${altura}"><g fill="none" stroke="${def.cor}" stroke-linecap="round" stroke-linejoin="round">${caminhos.join("")}</g></svg>`;
      // AVIF (mais leve com transparência) e WebP para navegadores sem AVIF
      const base = resolve(pastaFiguras, `${id}${v.sufixo}-${largura}`);
      await sharp(Buffer.from(svg)).avif({ quality: 45, effort: 5 }).toFile(`${base}.avif`);
      await sharp(Buffer.from(svg)).webp({ quality: 55, alphaQuality: 50, effort: 5 }).toFile(`${base}.webp`);
      const kb = async (ext) => ((await stat(`${base}.${ext}`)).size / 1024).toFixed(0);
      relatorio.push(`${id}${v.sufixo}-${largura}: avif ${await kb("avif")} KB, webp ${await kb("webp")} KB`);
    }
  }
}

// Grão de papel: ruído claro e escuro, quase transparente, repetido no fundo das seções.
const lado = 128;
const px = Buffer.alloc(lado * lado * 4);
let s = 0x9e3779b9;
const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
for (let i = 0; i < lado * lado; i++) {
  const claro = rnd() < 0.5;
  px[i * 4] = px[i * 4 + 1] = px[i * 4 + 2] = claro ? 255 : 0;
  px[i * 4 + 3] = rnd() < 0.6 ? 0 : Math.round(rnd() * 11);
}
const grao = resolve(pastaTextura, "grao.webp");
await sharp(px, { raw: { width: lado, height: lado, channels: 4 } }).webp({ quality: 60, alphaQuality: 40, effort: 6 }).toFile(grao);
relatorio.push(`textura/grao.webp ${((await stat(grao)).size / 1024).toFixed(1)} KB`);

console.log(`✓ Figuras em fios geradas:\n  ${relatorio.join("\n  ")}`);
