/**
 * Fios: ilustração generativa em canvas 2D, sem biblioteca.
 *
 * Cada parte do corpo é um VOLUME: uma espinha (curva Catmull-Rom em 3D) com largura,
 * profundidade da frente e de trás que variam ao longo dela, e relevos estreitos na linha
 * central (nariz, lábios, queixo). Centenas de fios percorrem a superfície desses volumes,
 * sorteados por semente fixa: o desenho é sempre o mesmo.
 *
 * Por quadro: gira os pontos (respiração + cursor), projeta com perspectiva leve, esconde os
 * trechos de costas para quem olha e desenha cada um dos 3 níveis de fio num único stroke().
 */

/* ───────── Sorteio com semente (mulberry32) ───────── */
export function semente(seed) {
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
function perfil(keys) {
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
function espinha(pts) {
  const n = pts.length - 1;
  return (t) => {
    const f = Math.min(n - 1e-6, Math.max(0, t * n));
    const i = Math.floor(f);
    const u = f - i;
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(n, i + 2)];
    const out = [0, 0, 0];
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

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

/* ───────── Volume ───────── */

/**
 * def: { espinha: [[x,y,z]...], largura: keys, frente: keys, tras?: keys,
 *        frenteDir?: [x,y,z], relevos?: [{ keys, agudeza, centro? }], inclina?: { angulo, pivo } }
 * Devolve superficie(t, θ) → { p: [x,y,z], n: [x,y,z] }. θ = 0 aponta para a frente.
 */
function volume(def) {
  const S = espinha(def.espinha);
  const W = perfil(def.largura);
  const F = perfil(def.frente);
  const B = perfil(def.tras ?? def.frente);
  const relevos = (def.relevos ?? []).map((r) => ({ f: perfil(r.keys), k: r.agudeza, centro: r.centro ?? 0 }));
  const frenteDir = norm(def.frenteDir ?? [0, 0, 1]);
  const inc = def.inclina;
  const ci = inc ? Math.cos(inc.angulo) : 1;
  const si = inc ? Math.sin(inc.angulo) : 0;
  // inclinação em torno do eixo x, a partir de um pivô (ex.: cabeça levemente erguida)
  const girar = (v, pivo) => {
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
    // relevos radiais: centro 0 = linha da frente, π = linha das costas
    for (const r of relevos) {
      const a = Math.cos(th - r.centro);
      if (a <= 0) continue;
      const e = r.f(t) * Math.pow(a, r.k);
      dx += e * s;
      dz += e * c;
    }
    let pt = [p[0] + lado[0] * dx + fundo[0] * dz, p[1] + lado[1] * dx + fundo[1] * dz, p[2] + lado[2] * dx + fundo[2] * dz];
    // normal de elipse (aproximação suficiente para esconder o lado de trás)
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

/**
 * Espalha fios sobre um volume.
 * opts: { fios, longitudinal (0–1), comprimento: [min, max], volta: [min, max], tMin, tMax,
 *         torcao: quanto o fio contorna o volume enquanto desce (fibras em diagonal) }
 */
function tecer(def, opts, rnd) {
  const sup = volume(def);
  const fios = [];
  const tMin = opts.tMin ?? 0;
  const tMax = opts.tMax ?? 1;
  for (let i = 0; i < opts.fios; i++) {
    const longitudinal = rnd() < (opts.longitudinal ?? 0.7);
    const nivel = rnd() < 0.14 ? 0 : rnd() < 0.42 ? 1 : 2;
    const pts = [];
    if (longitudinal) {
      // fio que corre ao longo do volume, desviando de leve em volta dele
      const [cMin, cMax] = opts.comprimento ?? [0.2, 0.8];
      const L = cMin + rnd() * (cMax - cMin);
      const t0 = tMin + rnd() * Math.max(0.0001, tMax - tMin - L * 0.5);
      const th0 = rnd() * Math.PI * 2;
      const deriva = (rnd() - 0.5) * (opts.torcao ?? 0.9);
      const curva = (rnd() - 0.5) * 0.6;
      const n = 6 + Math.round(L * 26);
      for (let j = 0; j <= n; j++) {
        const u = j / n;
        const t = Math.min(tMax, t0 + L * u);
        pts.push(sup(t, th0 + deriva * u + curva * u * u));
      }
    } else {
      // fio que dá a volta: revela o contorno (perfil, mandíbula, ombro)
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

/* ───────── Figuras ───────── */

/* Corpo compartilhado: pescoço, tronco (com a descida do trapézio até o ombro) e braços. */
function corpo() {
  const pescoco = {
    espinha: [
      [0, -5, -1.4],
      [0, -12, -1.8],
      [0, -19, -2.2],
    ],
    largura: [[0, 4.4], [0.6, 4.9], [1, 5.8]],
    frente: [[0, 4], [0.6, 4.3], [1, 4.8]],
    tras: [[0, 5.2], [0.5, 4.6], [1, 5.4]],
  };
  // a largura sobe rápido no começo: é a inclinação do pescoço para o ombro
  const tronco = {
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
  const braco = (l) => ({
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

/** Perfil de rosto, pescoço e ombros. O rosto olha para a esquerda da tela. */
export function figuraPerfil() {
  const rnd = semente(0xa1fa);
  const cabeca = {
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

/* ───────── Superfícies abstratas (pele, contorno) ───────── */

/**
 * Superfície a partir de uma altura h(x, y) num retângulo; a normal vem de diferenças finitas.
 * Os fios correm em x (atravessando o relevo), com um desvio leve em y.
 */
function tecerSuperficie(h, opts, rnd) {
  const [L, A] = opts.tamanho; // largura e altura do retângulo, em unidades do modelo
  const ponto = (x, y) => {
    const e = 0.05;
    const z = h(x, y);
    const dx = (h(x + e, y) - h(x - e, y)) / (2 * e);
    const dy = (h(x, y + e) - h(x, y - e)) / (2 * e);
    return { p: [x, y, z], n: norm([-dx, -dy, 1]) };
  };
  const fios = [];
  for (let i = 0; i < opts.fios; i++) {
    const nivel = rnd() < 0.14 ? 0 : rnd() < 0.42 ? 1 : 2;
    const [cMin, cMax] = opts.comprimento ?? [0.4, 1];
    const comp = (cMin + rnd() * (cMax - cMin)) * L;
    const x0 = -L / 2 + rnd() * (L - comp * 0.4);
    const y0 = -A / 2 + rnd() * A;
    const desvio = (rnd() - 0.5) * (opts.desvio ?? 3);
    const n = 10 + Math.round((comp / L) * 30);
    const pts = [];
    for (let j = 0; j <= n; j++) {
      const u = j / n;
      pts.push(ponto(x0 + comp * u, y0 + desvio * u * u));
    }
    fios.push({ nivel, pts });
  }
  return fios;
}

/** Corporal: uma curva longa de pele, como ombro e costas vistos de lado, em fios de linho. */
export function figuraCorporal() {
  const rnd = semente(0xc0f0);
  const g = (x, c, l) => Math.exp(-(((x - c) / l) ** 2));
  const h = (x, y) => 10 * g(x + 0.18 * y, -4, 9) + 4.5 * g(x - 0.1 * y, 13, 6) * (0.6 + 0.02 * y) - 1.2 * g(x, 5, 3);
  return {
    fios: tecerSuperficie(h, { fios: 720, tamanho: [56, 38], comprimento: [0.35, 1], desvio: 5 }, rnd),
    vista: { yaw: 0.32, pitch: -0.78, roll: 0.06 },
  };
}

/* ───────── Desenho ───────── */

const NIVEIS = [
  { alpha: 0.85, largura: 1 },
  { alpha: 0.42, largura: 0.7 },
  { alpha: 0.17, largura: 0.5 },
];

/**
 * Monta a cena num canvas e devolve { iniciar, parar, desenharParado, destruir, ultimoQuadroMs }.
 * cfg: { cor, dprMax = 1.65, seguirCursor = true, respirar = true, aoQuadro?(ms) }
 */
export function cena(canvas, figura, cfg = {}) {
  const ctx = canvas.getContext("2d");
  const cor = cfg.cor ?? "#1c2541";
  const dprMax = cfg.dprMax ?? 1.65;

  // achata os fios em arrays tipados: 6 números por ponto (posição e normal)
  const fios = figura.fios.map((f) => {
    const a = new Float32Array(f.pts.length * 6);
    f.pts.forEach((q, i) => a.set([q.p[0], q.p[1], q.p[2], q.n[0], q.n[1], q.n[2]], i * 6));
    return { nivel: f.nivel, a, n: f.pts.length };
  });
  const maxPts = Math.max(...fios.map((f) => f.n));
  const px = new Float32Array(maxPts);
  const py = new Float32Array(maxPts);
  const vis = new Uint8Array(maxPts);

  let largura = 0;
  let altura = 0;
  let escala = 1;
  let cx = 0;
  let cy = 0;
  const D = 140; // distância da câmera: perspectiva leve

  // estado da pose: respiração + cursor, com suavização
  const alvo = { x: 0, y: 0 };
  const atual = { x: 0, y: 0 };
  let costura = cfg.costura === false ? 1 : 0; // revelação inicial dos fios (0 → 1)
  let raf = 0;
  let rodando = false;
  let t0 = 0;
  let ultimo = 0;
  let ultimoQuadroMs = 0;
  // densidade acompanha a área: num canvas pequeno, menos fios para o desenho não empastar
  let densidade = 1;

  function pose(tempo) {
    const r = cfg.respirar === false ? 0 : 1;
    return {
      yaw: figura.vista.yaw + r * 0.07 * Math.sin((tempo * Math.PI * 2) / 11) + atual.x * 0.28,
      pitch: figura.vista.pitch + r * 0.03 * Math.sin((tempo * Math.PI * 2) / 14 + 1) + atual.y * 0.14,
      roll: figura.vista.roll + r * 0.012 * Math.sin((tempo * Math.PI * 2) / 17 + 2),
    };
  }

  function rot(ps) {
    const cyw = Math.cos(ps.yaw), syw = Math.sin(ps.yaw);
    const cp = Math.cos(ps.pitch), sp = Math.sin(ps.pitch);
    const cr = Math.cos(ps.roll), sr = Math.sin(ps.roll);
    // yaw (y), depois pitch (x), depois roll (z)
    return (x, y, z, out) => {
      const x1 = x * cyw + z * syw;
      const z1 = -x * syw + z * cyw;
      const y2 = y * cp - z1 * sp;
      const z2 = y * sp + z1 * cp;
      out[0] = x1 * cr - y2 * sr;
      out[1] = x1 * sr + y2 * cr;
      out[2] = z2;
    };
  }

  /** Enquadra a figura pela pose de repouso: o desenho nunca sai do lugar ao girar. */
  function enquadrar() {
    const r = rot(figura.vista);
    const o = [0, 0, 0];
    const e = figura.enquadre ?? {};
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const f of fios) {
      for (let i = 0; i < f.n; i++) {
        const mx = f.a[i * 6], my = f.a[i * 6 + 1];
        if ((e.yMin !== undefined && my < e.yMin) || (e.yMax !== undefined && my > e.yMax) || (e.xMin !== undefined && mx < e.xMin) || (e.xMax !== undefined && mx > e.xMax)) continue;
        r(f.a[i * 6], f.a[i * 6 + 1], f.a[i * 6 + 2], o);
        const k = D / (D - o[2]);
        minX = Math.min(minX, o[0] * k); maxX = Math.max(maxX, o[0] * k);
        minY = Math.min(minY, o[1] * k); maxY = Math.max(maxY, o[1] * k);
      }
    }
    const pad = 0.08;
    escala = Math.min((largura * (1 - pad * 2)) / (maxX - minX), (altura * (1 - pad * 2)) / (maxY - minY));
    cx = largura / 2 - ((minX + maxX) / 2) * escala;
    cy = altura / 2 + ((minY + maxY) / 2) * escala;
  }

  function medir() {
    const dpr = Math.min(window.devicePixelRatio || 1, dprMax);
    const box = canvas.getBoundingClientRect();
    largura = box.width;
    altura = box.height;
    canvas.width = Math.round(largura * dpr);
    canvas.height = Math.round(altura * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    densidade = Math.max(0.5, Math.min(1, Math.sqrt((largura * altura) / (720 * 780))));
    enquadrar();
  }

  function desenhar(tempo) {
    const inicio = performance.now();
    ctx.clearRect(0, 0, largura, altura);
    const r = rot(pose(tempo));
    const o = [0, 0, 0];
    const n = [0, 0, 0];
    ctx.strokeStyle = cor;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (let nivel = 0; nivel < 3; nivel++) {
      ctx.globalAlpha = NIVEIS[nivel].alpha;
      ctx.lineWidth = NIVEIS[nivel].largura;
      ctx.beginPath();
      for (let fi = 0; fi < fios.length; fi++) {
        const f = fios[fi];
        if (f.nivel !== nivel) continue;
        if (((fi * 0.6180339) % 1) > densidade) continue;
        // revelação: cada fio é "costurado" do começo ao fim, em ordem sorteada
        let total = f.n;
        if (costura < 1) {
          const atraso = (fi % 97) / 97;
          const u = Math.min(1, Math.max(0, (costura * 1.6 - atraso * 0.6)));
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
        tracar(total);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ultimoQuadroMs = performance.now() - inicio;
    cfg.aoQuadro?.(ultimoQuadroMs);
  }

  /** Trechos visíveis viram curvas Catmull-Rom (convertidas em Bézier cúbicas). */
  function tracar(total) {
    let i = 0;
    while (i < total) {
      while (i < total && !vis[i]) i++;
      const a = i;
      while (i < total && vis[i]) i++;
      const b = i - 1;
      if (b - a < 1) continue;
      ctx.moveTo(px[a], py[a]);
      for (let j = a; j < b; j++) {
        const j0 = Math.max(a, j - 1);
        const j3 = Math.min(b, j + 2);
        ctx.bezierCurveTo(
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

  function quadro(agora) {
    raf = 0;
    if (!rodando) return;
    const dt = Math.min(0.05, (agora - ultimo) / 1000 || 0);
    ultimo = agora;
    const k = 1 - Math.exp(-dt * 2.6); // suavização do cursor independente da taxa de quadros
    atual.x += (alvo.x - atual.x) * k;
    atual.y += (alvo.y - atual.y) * k;
    if (costura < 1) costura = Math.min(1, costura + dt / 1.8);
    desenhar((agora - t0) / 1000);
    raf = requestAnimationFrame(quadro);
  }

  // cursor: só ponteiro fino (mouse); no toque, apenas a respiração
  const finoMq = window.matchMedia("(hover: hover) and (pointer: fine)");
  function aoMover(e) {
    if (e.pointerType !== "mouse" || cfg.seguirCursor === false) return;
    const box = canvas.getBoundingClientRect();
    alvo.x = Math.max(-1, Math.min(1, (e.clientX - (box.left + box.width / 2)) / (window.innerWidth / 2)));
    alvo.y = Math.max(-1, Math.min(1, (e.clientY - (box.top + box.height / 2)) / (window.innerHeight / 2)));
  }
  function aoSair() {
    alvo.x = 0;
    alvo.y = 0;
  }
  if (finoMq.matches) {
    window.addEventListener("pointermove", aoMover, { passive: true });
    document.documentElement.addEventListener("pointerleave", aoSair);
  }

  const ro = new ResizeObserver(() => {
    medir();
    if (!rodando) desenhar(0);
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
    /** Movimento reduzido: figura completa, parada, desenhada uma vez. */
    desenharParado() {
      costura = 1;
      atual.x = atual.y = alvo.x = alvo.y = 0;
      const r = cfg.respirar;
      cfg.respirar = false;
      desenhar(0);
      cfg.respirar = r;
    },
    recosturar() {
      costura = 0;
    },
    destruir() {
      this.parar();
      ro.disconnect();
      window.removeEventListener("pointermove", aoMover);
      document.documentElement.removeEventListener("pointerleave", aoSair);
    },
    get ultimoQuadroMs() {
      return ultimoQuadroMs;
    },
  };
}

/**
 * Liga a cena ao ciclo de vida da página: pausa fora da tela (IntersectionObserver)
 * e com a aba escondida; com prefers-reduced-motion, desenha parada uma vez.
 */
export function vigiar(canvas, c) {
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)");
  let naTela = false;
  const decidir = () => {
    if (reduzido.matches) {
      c.parar();
      c.desenharParado();
      return;
    }
    if (naTela && document.visibilityState === "visible") c.iniciar();
    else c.parar();
  };
  const io = new IntersectionObserver((es) => {
    naTela = es[0].isIntersecting;
    decidir();
  });
  io.observe(canvas);
  document.addEventListener("visibilitychange", decidir);
  reduzido.addEventListener("change", decidir);
  decidir();
  return () => {
    io.disconnect();
    document.removeEventListener("visibilitychange", decidir);
    reduzido.removeEventListener("change", decidir);
    c.destruir();
  };
}
