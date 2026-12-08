/**
 * Fios: ilustração generativa em canvas 2D, sem biblioteca.
 *
 * Cada parte do corpo é um VOLUME: uma espinha (curva Catmull-Rom em 3D) com largura e
 * profundidades da frente e de trás que variam ao longo dela, mais relevos (nariz, lábios,
 * queixo). As figuras abstratas são SUPERFÍCIES de altura h(x, y), como pele ou linho.
 * Centenas de fios percorrem essas formas, sorteados por semente fixa: o desenho é sempre igual.
 *
 * Por quadro: gira os pontos (respiração + cursor), projeta com perspectiva leve, esconde os
 * trechos de costas e desenha cada um dos 3 níveis de fio num único stroke().
 *
 * Este arquivo não usa nada do navegador no nível do módulo: o script scripts/gerar-figuras.mjs
 * importa o mesmo código no Node para gerar a imagem estática de cada figura (mesma pose, mesmo
 * enquadramento), que aparece no HTML pré-renderizado antes do canvas.
 */

import { DENSIDADE_CELULAR, FIGURA_META, type FiguraId } from "./fios-meta.ts";

/* ───────── Tipos ───────── */

type V3 = [number, number, number];
type Chaves = [number, number][];
interface Ponto {
  p: V3;
  n: V3;
}
interface Fio {
  nivel: number;
  pts: Ponto[];
}
interface Vista {
  yaw: number;
  pitch: number;
  roll: number;
}
interface Enquadre {
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  zMin?: number;
}
export interface Figura {
  fios: Fio[];
  vista: Vista;
  enquadre?: Enquadre;
}

export type { FiguraId };
export { DENSIDADE_CELULAR };

/* ───────── Sorteio com semente (mulberry32) ───────── */

function semente(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ───────── Curvas ───────── */

/** Curva 1D suave por pontos-chave [[t, valor], ...] (Hermite com tangentes de Catmull-Rom). */
function perfil(keys: Chaves): (t: number) => number {
  const n = keys.length;
  const m = keys.map((_, i) => {
    const a = keys[Math.max(0, i - 1)];
    const b = keys[Math.min(n - 1, i + 1)];
    return (b[1] - a[1]) / (b[0] - a[0] || 1);
  });
  return (t) => {
    if (t <= keys[0][0]) return keys[0][1];
    if (t >= keys[n - 1][0]) return keys[n - 1][1];
    let i = 1;
    while (t > keys[i][0]) i++;
    const [t0, v0] = keys[i - 1];
    const [t1, v1] = keys[i];
    const h = t1 - t0;
    const u = (t - t0) / h;
    const u2 = u * u;
    const u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * v0 + (u3 - 2 * u2 + u) * h * m[i - 1] + (-2 * u3 + 3 * u2) * v1 + (u3 - u2) * h * m[i];
  };
}

/** Espinha 3D: Catmull-Rom uniforme pelos pontos de controle, t de 0 a 1. */
function espinha(pts: V3[]): (t: number) => V3 {
  const n = pts.length - 1;
  return (t) => {
    const f = Math.min(n - 1e-6, Math.max(0, t * n));
    const i = Math.floor(f);
    const u = f - i;
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(n, i + 2)];
    const out: V3 = [0, 0, 0];
    for (let k = 0; k < 3; k++) {
      out[k] =
        0.5 *
        (2 * p1[k] +
          (-p0[k] + p2[k]) * u +
          (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u * u +
          (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * u * u * u);
    }
    return out;
  };
}

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V3): V3 => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

/* ───────── Volume ───────── */

interface Relevo {
  keys: Chaves;
  agudeza: number;
  /** ângulo em volta da espinha: 0 = linha da frente, π = linha das costas */
  centro?: number;
}
interface DefVolume {
  espinha: V3[];
  largura: Chaves;
  frente: Chaves;
  tras?: Chaves;
  frenteDir?: V3;
  relevos?: Relevo[];
  /** inclinação em torno do eixo x a partir de um pivô (ex.: cabeça levemente erguida) */
  inclina?: { angulo: number; pivo: V3 };
}

function volume(def: DefVolume): (t: number, th: number) => Ponto {
  const S = espinha(def.espinha);
  const W = perfil(def.largura);
  const F = perfil(def.frente);
  const B = perfil(def.tras ?? def.frente);
  const relevos = (def.relevos ?? []).map((r) => ({ f: perfil(r.keys), k: r.agudeza, centro: r.centro ?? 0 }));
  const frenteDir = norm(def.frenteDir ?? [0, 0, 1]);
  const inc = def.inclina;
  const ci = inc ? Math.cos(inc.angulo) : 1;
  const si = inc ? Math.sin(inc.angulo) : 0;
  const girar = (v: V3, pivo: V3): V3 => {
    const y = v[1] - pivo[1];
    const z = v[2] - pivo[2];
    return [v[0], pivo[1] + y * ci - z * si, pivo[2] + y * si + z * ci];
  };

  return (t, th) => {
    const p = S(t);
    const T = norm(sub(S(Math.min(1, t + 0.003)), S(Math.max(0, t - 0.003))));
    const lado = norm(cross(T, frenteDir));
    const fundo = cross(lado, T);
    const s = Math.sin(th);
    const c = Math.cos(th);
    const w = Math.max(W(t), 0.05);
    const d = Math.max(c >= 0 ? F(t) : B(t), 0.05);
    let dz = d * c;
    let dx = w * s;
    for (const r of relevos) {
      const a = Math.cos(th - r.centro);
      if (a <= 0) continue;
      const e = r.f(t) * Math.pow(a, r.k);
      dx += e * s;
      dz += e * c;
    }
    let pt: V3 = [p[0] + lado[0] * dx + fundo[0] * dz, p[1] + lado[1] * dx + fundo[1] * dz, p[2] + lado[2] * dx + fundo[2] * dz];
    // normal de elipse: aproximação suficiente para esconder o lado de trás
    const nx = s / w;
    const nz = c / d;
    let nv = norm([lado[0] * nx + fundo[0] * nz, lado[1] * nx + fundo[1] * nz, lado[2] * nx + fundo[2] * nz]);
    if (inc) {
      pt = girar(pt, inc.pivo);
      nv = girar(nv, [0, 0, 0]);
    }
    return { p: pt, n: nv };
  };
}

/* ───────── Fios ───────── */

const sortearNivel = (rnd: () => number) => (rnd() < 0.14 ? 0 : rnd() < 0.42 ? 1 : 2);

interface OpcoesVolume {
  fios: number;
  /** fração de fios que correm ao longo do volume; o resto dá a volta */
  longitudinal?: number;
  comprimento?: [number, number];
  volta?: [number, number];
  tMin?: number;
  tMax?: number;
  /** quanto o fio contorna o volume enquanto desce */
  torcao?: number;
}

function tecer(def: DefVolume, opts: OpcoesVolume, rnd: () => number): Fio[] {
  const sup = volume(def);
  const fios: Fio[] = [];
  const tMin = opts.tMin ?? 0;
  const tMax = opts.tMax ?? 1;
  for (let i = 0; i < opts.fios; i++) {
    const longitudinal = rnd() < (opts.longitudinal ?? 0.7);
    const nivel = sortearNivel(rnd);
    const pts: Ponto[] = [];
    if (longitudinal) {
      const [cMin, cMax] = opts.comprimento ?? [0.2, 0.8];
      const L = cMin + rnd() * (cMax - cMin);
      const t0 = tMin + rnd() * Math.max(0.0001, tMax - tMin - L * 0.5);
      const th0 = rnd() * Math.PI * 2;
      const deriva = (rnd() - 0.5) * (opts.torcao ?? 0.9);
      const curva = (rnd() - 0.5) * 0.6;
      const n = 6 + Math.round(L * 26);
      for (let j = 0; j <= n; j++) {
        const u = j / n;
        pts.push(sup(Math.min(tMax, t0 + L * u), th0 + deriva * u + curva * u * u));
      }
    } else {
      const [vMin, vMax] = opts.volta ?? [0.8, 2.6];
      const V = vMin + rnd() * (vMax - vMin);
      const t0 = tMin + rnd() * (tMax - tMin);
      const th0 = rnd() * Math.PI * 2;
      const subida = (rnd() - 0.5) * 0.08;
      const n = 6 + Math.round(V * 7);
      for (let j = 0; j <= n; j++) {
        const u = j / n;
        pts.push(sup(Math.min(tMax, Math.max(tMin, t0 + subida * u)), th0 + V * u));
      }
    }
    fios.push({ nivel, pts });
  }
  return fios;
}

interface OpcoesSuperficie {
  fios: number;
  /** largura e altura do retângulo, em unidades do modelo */
  tamanho: [number, number];
  comprimento?: [number, number];
  desvio?: number;
  /** faixa de fios retos e mais escuros (o feixe do laser) */
  faixa?: { y: [number, number]; fios: number };
}

/** Superfície de altura h(x, y); a normal vem de diferenças finitas. Os fios correm em x. */
function tecerSuperficie(h: (x: number, y: number) => number, opts: OpcoesSuperficie, rnd: () => number): Fio[] {
  const [L, A] = opts.tamanho;
  const ponto = (x: number, y: number): Ponto => {
    const e = 0.05;
    const dx = (h(x + e, y) - h(x - e, y)) / (2 * e);
    const dy = (h(x, y + e) - h(x, y - e)) / (2 * e);
    return { p: [x, y, h(x, y)], n: norm([-dx, -dy, 1]) };
  };
  const fio = (y0: number, desvio: number, comp: number, x0: number, nivel: number): Fio => {
    const n = 10 + Math.round((comp / L) * 30);
    const pts: Ponto[] = [];
    for (let j = 0; j <= n; j++) {
      const u = j / n;
      pts.push(ponto(x0 + comp * u, y0 + desvio * u * u));
    }
    return { nivel, pts };
  };
  const fios: Fio[] = [];
  const [cMin, cMax] = opts.comprimento ?? [0.4, 1];
  for (let i = 0; i < opts.fios; i++) {
    const nivel = sortearNivel(rnd);
    const comp = (cMin + rnd() * (cMax - cMin)) * L;
    fios.push(fio(-A / 2 + rnd() * A, (rnd() - 0.5) * (opts.desvio ?? 3), comp, -L / 2 + rnd() * (L - comp * 0.4), nivel));
  }
  if (opts.faixa) {
    const [y0, y1] = opts.faixa.y;
    for (let i = 0; i < opts.faixa.fios; i++) {
      const comp = (0.75 + rnd() * 0.25) * L;
      fios.push(fio(y0 + rnd() * (y1 - y0), 0, comp, -L / 2 + rnd() * (L - comp), rnd() < 0.6 ? 0 : 1));
    }
  }
  return fios;
}

/* ───────── Figuras ───────── */

/** Pescoço, tronco (com a descida do trapézio até o ombro) e braços. */
function corpo() {
  const pescoco: DefVolume = {
    espinha: [
      [0, -5, -1.4],
      [0, -12, -1.8],
      [0, -19, -2.2],
    ],
    largura: [[0, 4.4], [0.6, 4.9], [1, 5.8]],
    frente: [[0, 4], [0.6, 4.3], [1, 4.8]],
    tras: [[0, 5.2], [0.5, 4.6], [1, 5.4]],
  };
  const tronco: DefVolume = {
    espinha: [
      [0, -14.5, -2],
      [0, -26, -1],
      [0, -40, 0],
      [0, -54, 0.4],
    ],
    largura: [[0, 5.6], [0.04, 9.5], [0.09, 14.6], [0.15, 17], [0.24, 16.4], [0.5, 14.4], [1, 12.6]],
    frente: [[0, 4.4], [0.08, 4.8], [0.2, 7.4], [0.45, 8.4], [1, 7.6]],
    tras: [[0, 5], [0.08, 5.2], [0.2, 6.8], [0.5, 6.4], [1, 6.2]],
  };
  const braco = (l: number): DefVolume => ({
    espinha: [
      [l * 16, -19.5, -0.8],
      [l * 17.6, -31, -0.2],
      [l * 18.2, -50, 1],
    ],
    largura: [[0, 4.8], [0.3, 4.3], [1, 3.1]],
    frente: [[0, 4.9], [0.3, 4.2], [1, 3.2]],
  });
  return { pescoco, tronco, braco };
}

/** Cabeça de perfil: o perfil aparece pela direção dos fios, sem olhos nem boca desenhados. */
const cabeca: DefVolume = {
  espinha: [
    [0, 11.5, -0.6],
    [0, 3, 0],
    [0, -5, 0.4],
    [0, -11.5, 0.6],
  ],
  largura: [[0, 1.2], [0.1, 6.2], [0.3, 7.6], [0.5, 7.4], [0.64, 7], [0.78, 5.9], [0.9, 4.4], [1, 1.6]],
  frente: [[0, 1.2], [0.1, 6.2], [0.22, 8.7], [0.36, 9.5], [0.44, 8.9], [0.58, 8.8], [0.72, 8.1], [0.86, 7.4], [0.94, 5.6], [1, 1.8]],
  tras: [[0, 1.2], [0.1, 6.8], [0.26, 9], [0.46, 9.3], [0.6, 8.4], [0.74, 6.2], [0.88, 4.6], [1, 3]],
  relevos: [
    // arco da sobrancelha e órbita: largo e raso
    { keys: [[0.3, 0], [0.37, 0.45], [0.43, -0.5], [0.48, 0]], agudeza: 4 },
    // nariz: estreito, na linha central
    { keys: [[0.44, 0], [0.5, 0.6], [0.56, 1.8], [0.605, 3], [0.63, 2.1], [0.655, 0.4], [0.68, 0]], agudeza: 18 },
    // lábios e queixo
    { keys: [[0.68, 0], [0.72, 0.55], [0.76, 0.25], [0.79, 0.45], [0.83, 0.1], [0.88, 0.6], [0.93, 0.3], [0.98, 0]], agudeza: 6 },
  ],
  inclina: { angulo: -0.12, pivo: [0, -9, -1] },
};

function figuraPerfil(): Figura {
  const rnd = semente(0xa1fa);
  const c = corpo();
  return {
    fios: [
      ...tecer(cabeca, { fios: 560, longitudinal: 0.94, comprimento: [0.4, 1], volta: [0.4, 1.2] }, rnd),
      ...tecer(c.pescoco, { fios: 130, longitudinal: 1, comprimento: [0.5, 1] }, rnd),
      ...tecer(c.tronco, { fios: 320, longitudinal: 0.96, comprimento: [0.25, 0.7], tMax: 0.55 }, rnd),
      ...tecer(c.braco(-1), { fios: 70, longitudinal: 1, comprimento: [0.3, 0.7], tMax: 0.45 }, rnd),
      ...tecer(c.braco(1), { fios: 70, longitudinal: 1, comprimento: [0.3, 0.7], tMax: 0.45 }, rnd),
    ],
    vista: { yaw: -1.18, pitch: 0.05, roll: 0 },
    // o enquadramento ignora o que fica abaixo do peito: o corpo sai pela base, como numa foto
    enquadre: { yMin: -24 },
  };
}

/** Facial: close no rosto inferior (nariz, lábios, queixo e mandíbula), em três quartos. */
function figuraFacial(): Figura {
  const rnd = semente(0xfac1);
  const c = corpo();
  return {
    fios: [
      ...tecer(cabeca, { fios: 640, longitudinal: 0.95, comprimento: [0.35, 0.95], volta: [0.4, 1.2] }, rnd),
      ...tecer(c.pescoco, { fios: 120, longitudinal: 1, comprimento: [0.4, 1] }, rnd),
    ],
    vista: { yaw: -0.98, pitch: 0.1, roll: -0.04 },
    enquadre: { yMin: -12, yMax: 3, zMin: -3 },
  };
}

const sino = (x: number, c: number, l: number) => Math.exp(-(((x - c) / l) ** 2));

/** Corporal: uma curva longa de pele, como ombro e costas vistos de lado. */
function figuraCorporal(): Figura {
  const rnd = semente(0xc0f0);
  const h = (x: number, y: number) => 10 * sino(x + 0.18 * y, -4, 9) + 4.5 * sino(x - 0.1 * y, 13, 6) * (0.6 + 0.02 * y) - 1.2 * sino(x, 5, 3);
  return {
    fios: tecerSuperficie(h, { fios: 720, tamanho: [56, 38], comprimento: [0.35, 1], desvio: 5 }, rnd),
    vista: { yaw: 0.32, pitch: -0.78, roll: 0.06 },
  };
}

/** Injetáveis: a mesma pele, com um volume suave que se forma no meio. */
function figuraInjetaveis(): Figura {
  const rnd = semente(0x1e7a);
  const h = (x: number, y: number) => 9 * Math.exp(-((x - 3) ** 2 / 110 + (y + 1) ** 2 / 70)) + 1.4 * Math.sin(x / 7 + y / 11);
  return {
    fios: tecerSuperficie(h, { fios: 760, tamanho: [56, 38], comprimento: [0.35, 1], desvio: 4 }, rnd),
    vista: { yaw: -0.28, pitch: -0.86, roll: -0.05 },
  };
}

/** Laser: pele quase lisa atravessada por uma faixa de fios retos e densos, como um feixe. */
function figuraLaser(): Figura {
  const rnd = semente(0x1a5e);
  const h = (x: number, y: number) => 2.4 * Math.sin(x / 9) + 1.6 * Math.cos(y / 7 + x / 23);
  return {
    fios: tecerSuperficie(h, { fios: 560, tamanho: [56, 38], comprimento: [0.35, 1], desvio: 3, faixa: { y: [-2.2, 1.4], fios: 170 } }, rnd),
    vista: { yaw: 0.18, pitch: -0.9, roll: 0.1 },
  };
}

/** Cada figura com a proporção do quadro e a cor dos fios (ver fios-meta.ts). */
export const FIGURAS: Record<FiguraId, { construir: () => Figura; proporcao: [number, number]; cor: string }> = {
  perfil: { construir: figuraPerfil, ...FIGURA_META.perfil },
  facial: { construir: figuraFacial, ...FIGURA_META.facial },
  corporal: { construir: figuraCorporal, ...FIGURA_META.corporal },
  injetaveis: { construir: figuraInjetaveis, ...FIGURA_META.injetaveis },
  laser: { construir: figuraLaser, ...FIGURA_META.laser },
};

/* ───────── Projeção e traçado (compartilhados pelo canvas e pelo gerador de imagens) ───────── */

export const NIVEIS = [
  { alpha: 0.85, largura: 1 },
  { alpha: 0.42, largura: 0.7 },
  { alpha: 0.17, largura: 0.5 },
];

const D = 140; // distância da câmera: perspectiva leve

interface FioPlano {
  nivel: number;
  a: Float32Array;
  n: number;
  /** ordem sorteada (0–1) usada pela densidade e pela costura de entrada */
  ordem: number;
}

export interface Pincel {
  moveTo(x: number, y: number): void;
  bezierCurveTo(a: number, b: number, c: number, d: number, e: number, f: number): void;
}

function rotacao(ps: Vista) {
  const cyw = Math.cos(ps.yaw);
  const syw = Math.sin(ps.yaw);
  const cp = Math.cos(ps.pitch);
  const sp = Math.sin(ps.pitch);
  const cr = Math.cos(ps.roll);
  const sr = Math.sin(ps.roll);
  return (x: number, y: number, z: number, out: number[]) => {
    const x1 = x * cyw + z * syw;
    const z1 = -x * syw + z * cyw;
    const y2 = y * cp - z1 * sp;
    const z2 = y * sp + z1 * cp;
    out[0] = x1 * cr - y2 * sr;
    out[1] = x1 * sr + y2 * cr;
    out[2] = z2;
  };
}

/** Prepara a figura para desenhar: arrays tipados e funções de enquadrar e traçar. */
/**
 * Figura pronta para desenhar: cada fio vira um trecho de um único Float32Array
 * (x, y, z, nx, ny, nz por ponto). É o que o Web Worker devolve: um só buffer transferido.
 */
export interface FiguraPlana {
  fios: { nivel: number; a: Float32Array; n: number }[];
  vista: Vista;
  enquadre?: Enquadre;
}

export function achatar(figura: Figura): FiguraPlana {
  const total = figura.fios.reduce((soma, f) => soma + f.pts.length * 6, 0);
  const dados = new Float32Array(total);
  let pos = 0;
  const fios = figura.fios.map((f) => {
    const a = dados.subarray(pos, pos + f.pts.length * 6);
    f.pts.forEach((q, k) => a.set([q.p[0], q.p[1], q.p[2], q.n[0], q.n[1], q.n[2]], k * 6));
    pos += f.pts.length * 6;
    return { nivel: f.nivel, a, n: f.pts.length };
  });
  return { fios, vista: figura.vista, enquadre: figura.enquadre };
}

export function preparar(figura: FiguraPlana) {
  const fios: FioPlano[] = figura.fios.map((f, i) => ({ ...f, ordem: (i * 0.6180339) % 1 }));
  const maxPts = Math.max(...fios.map((f) => f.n));
  const px = new Float32Array(maxPts);
  const py = new Float32Array(maxPts);
  const vis = new Uint8Array(maxPts);
  const quadro = { escala: 1, cx: 0, cy: 0 };

  /** Enquadra pela pose de repouso: o desenho não sai do lugar quando gira. */
  function enquadrar(largura: number, altura: number) {
    const r = rotacao(figura.vista);
    const o = [0, 0, 0];
    const e = figura.enquadre ?? {};
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const f of fios) {
      for (let i = 0; i < f.n; i++) {
        const b = i * 6;
        const mx = f.a[b];
        const my = f.a[b + 1];
        const mz = f.a[b + 2];
        if (
          (e.yMin !== undefined && my < e.yMin) ||
          (e.yMax !== undefined && my > e.yMax) ||
          (e.xMin !== undefined && mx < e.xMin) ||
          (e.xMax !== undefined && mx > e.xMax) ||
          (e.zMin !== undefined && mz < e.zMin)
        )
          continue;
        r(mx, my, mz, o);
        const k = D / (D - o[2]);
        minX = Math.min(minX, o[0] * k);
        maxX = Math.max(maxX, o[0] * k);
        minY = Math.min(minY, o[1] * k);
        maxY = Math.max(maxY, o[1] * k);
      }
    }
    const pad = 0.08;
    quadro.escala = Math.min((largura * (1 - pad * 2)) / (maxX - minX), (altura * (1 - pad * 2)) / (maxY - minY));
    quadro.cx = largura / 2 - ((minX + maxX) / 2) * quadro.escala;
    quadro.cy = altura / 2 + ((minY + maxY) / 2) * quadro.escala;
  }

  /** Trechos visíveis viram curvas Catmull-Rom, convertidas em Bézier cúbicas. */
  function tracar(pincel: Pincel, total: number) {
    let i = 0;
    while (i < total) {
      while (i < total && !vis[i]) i++;
      const a = i;
      while (i < total && vis[i]) i++;
      const b = i - 1;
      if (b - a < 1) continue;
      pincel.moveTo(px[a], py[a]);
      for (let j = a; j < b; j++) {
        const j0 = Math.max(a, j - 1);
        const j3 = Math.min(b, j + 2);
        pincel.bezierCurveTo(
          px[j] + (px[j + 1] - px[j0]) / 6,
          py[j] + (py[j + 1] - py[j0]) / 6,
          px[j + 1] - (px[j3] - px[j]) / 6,
          py[j + 1] - (py[j3] - py[j]) / 6,
          px[j + 1],
          py[j + 1],
        );
      }
    }
  }

  /**
   * Traça um nível de fios numa pose. `costura` (0–1) revela cada fio do começo ao fim,
   * em ordem sorteada; `densidade` (0–1) descarta parte dos fios.
   */
  function nivel(pincel: Pincel, nv: number, pose: Vista, densidade: number, costura = 1) {
    const r = rotacao(pose);
    const o = [0, 0, 0];
    const n = [0, 0, 0];
    const { escala, cx, cy } = quadro;
    for (const f of fios) {
      if (f.nivel !== nv || f.ordem > densidade) continue;
      let total = f.n;
      if (costura < 1) {
        const u = Math.min(1, Math.max(0, costura * 1.6 - f.ordem * 0.6));
        total = Math.floor(f.n * u);
        if (total < 2) continue;
      }
      for (let i = 0; i < total; i++) {
        const b = i * 6;
        r(f.a[b], f.a[b + 1], f.a[b + 2], o);
        r(f.a[b + 3], f.a[b + 4], f.a[b + 5], n);
        const k = D / (D - o[2]);
        px[i] = cx + o[0] * k * escala;
        py[i] = cy - o[1] * k * escala;
        vis[i] = n[2] > -0.12 ? 1 : 0;
      }
      tracar(pincel, total);
    }
  }

  return { enquadrar, nivel, vista: figura.vista };
}

/* ───────── Cena no canvas (só no navegador) ───────── */

interface OpcoesCena {
  cor: string;
  densidade: number;
  /** começa com a costura (fios se desenhando) em vez da figura pronta */
  costurar: boolean;
  seguirCursor: boolean;
  /** limite de quadros por segundo (30 no toque, onde a figura só respira) */
  fpsMax: number;
  dprMax?: number;
}

export function cena(canvas: HTMLCanvasElement, figura: FiguraPlana, op: OpcoesCena) {
  const ctx = canvas.getContext("2d")!;
  const prep = preparar(figura);
  const dprMax = op.dprMax ?? 1.65;
  let largura = 0;
  let altura = 0;

  const alvo = { x: 0, y: 0 };
  const atual = { x: 0, y: 0 };
  let costura = op.costurar ? 0 : 1;
  let raf = 0;
  let rodando = false;
  let t0 = 0;
  let ultimo = 0;
  let ultimoDesenho = 0;

  function medir() {
    const dpr = Math.min(window.devicePixelRatio || 1, dprMax);
    const box = canvas.getBoundingClientRect();
    largura = box.width;
    altura = box.height;
    canvas.width = Math.round(largura * dpr);
    canvas.height = Math.round(altura * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    prep.enquadrar(largura, altura);
  }

  function desenhar(tempo: number, respirar: boolean) {
    const v = prep.vista;
    // a respiração entra aos poucos (3 s): o primeiro quadro é igual à imagem estática, sem salto
    const u = Math.min(1, tempo / 3);
    const r = respirar ? u * u * (3 - 2 * u) : 0;
    const pose = {
      yaw: v.yaw + r * 0.07 * Math.sin((tempo * Math.PI * 2) / 11) + atual.x * 0.28,
      pitch: v.pitch + r * 0.03 * Math.sin((tempo * Math.PI * 2) / 14 + 1) + atual.y * 0.14,
      roll: v.roll + r * 0.012 * Math.sin((tempo * Math.PI * 2) / 17 + 2),
    };
    ctx.clearRect(0, 0, largura, altura);
    ctx.strokeStyle = op.cor;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (let nv = 0; nv < 3; nv++) {
      ctx.globalAlpha = NIVEIS[nv].alpha;
      ctx.lineWidth = NIVEIS[nv].largura;
      ctx.beginPath();
      prep.nivel(ctx, nv, pose, op.densidade, costura);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function quadro(agora: number) {
    raf = 0;
    if (!rodando) return;
    raf = requestAnimationFrame(quadro);
    if (agora - ultimoDesenho < 1000 / op.fpsMax - 2) return;
    ultimoDesenho = agora;
    const dt = Math.min(0.05, (agora - ultimo) / 1000 || 0);
    ultimo = agora;
    const k = 1 - Math.exp(-dt * 2.6); // suavização do cursor, igual em qualquer taxa de quadros
    atual.x += (alvo.x - atual.x) * k;
    atual.y += (alvo.y - atual.y) * k;
    if (costura < 1) costura = Math.min(1, costura + dt / 1.1);
    desenhar((agora - t0) / 1000, true);
  }

  // cursor: só mouse; no toque a figura apenas respira
  function aoMover(e: PointerEvent) {
    if (e.pointerType !== "mouse") return;
    const box = canvas.getBoundingClientRect();
    alvo.x = Math.max(-1, Math.min(1, (e.clientX - (box.left + box.width / 2)) / (window.innerWidth / 2)));
    alvo.y = Math.max(-1, Math.min(1, (e.clientY - (box.top + box.height / 2)) / (window.innerHeight / 2)));
  }
  function aoSair() {
    alvo.x = 0;
    alvo.y = 0;
  }
  if (op.seguirCursor) {
    window.addEventListener("pointermove", aoMover, { passive: true });
    document.documentElement.addEventListener("pointerleave", aoSair);
  }

  const ro = new ResizeObserver(() => {
    medir();
    if (!rodando) desenhar(0, false);
  });
  ro.observe(canvas);
  medir();

  return {
    iniciar() {
      if (rodando) return;
      rodando = true;
      ultimo = performance.now();
      if (!t0) t0 = ultimo;
      raf = requestAnimationFrame(quadro);
    },
    parar() {
      rodando = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    },
    /** Primeiro quadro: a figura na pose de repouso, igual à imagem estática. */
    desenharRepouso() {
      desenhar(0, false);
    },
    destruir() {
      this.parar();
      ro.disconnect();
      window.removeEventListener("pointermove", aoMover);
      document.documentElement.removeEventListener("pointerleave", aoSair);
    },
  };
}

/** Pausa fora da tela (IntersectionObserver) e com a aba escondida. */
export function vigiar(canvas: HTMLCanvasElement, c: ReturnType<typeof cena>) {
  let naTela = false;
  const decidir = () => {
    if (naTela && document.visibilityState === "visible") c.iniciar();
    else c.parar();
  };
  const io = new IntersectionObserver((es) => {
    naTela = es[es.length - 1].isIntersecting;
    decidir();
  });
  io.observe(canvas);
  document.addEventListener("visibilitychange", decidir);
  return () => {
    io.disconnect();
    document.removeEventListener("visibilitychange", decidir);
    c.destruir();
  };
}

/** Figuras já construídas ficam guardadas: voltar a uma figura não refaz o sorteio. */
const cache = new Map<FiguraId, FiguraPlana>();
export function figura(id: FiguraId): FiguraPlana {
  let f = cache.get(id);
  if (!f) {
    f = achatar(FIGURAS[id].construir());
    cache.set(id, f);
  }
  return f;
}
