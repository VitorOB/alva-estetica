import { useEffect, useRef, useState } from "react";
import { CELULAR, DENSIDADE_CELULAR, FIGURA_META, type FiguraId } from "../lib/fios-meta";

interface FiosProps {
  id: FiguraId;
  /** Legenda em mono, ex.: "FIG. 01 / Perfil" */
  caption: string;
  /** Texto alternativo. Vazio quando o texto ao lado já diz o que a figura mostra. */
  alt?: string;
  /** Atributo sizes das imagens estáticas */
  sizes: string;
  /** Figura do topo: imagem carregada já, com prioridade alta */
  priority?: boolean;
  /** Entra se costurando (troca de aba) em vez de aparecer pronta */
  costurar?: boolean;
  className?: string;
}

const srcset = (id: FiguraId, sufixo: string, larguras: number[], ext: string) =>
  larguras.map((w) => `/figuras/${id}${sufixo}-${w}.${ext} ${w}w`).join(", ");

type Ocioso = (cb: () => void, op?: { timeout: number }) => number;

/**
 * A figura só ganha vida depois que a pessoa mexe na página (mouse, toque, rolagem ou tecla).
 * Até lá a imagem estática, idêntica à pose de repouso, basta: o carregamento fica livre
 * do motor, e quem só abriu a página não paga por uma animação que ainda não está vendo mexer.
 */
let interagiu: Promise<void> | null = null;
function primeiraInteracao(): Promise<void> {
  interagiu ??= new Promise((resolver) => {
    const eventos = ["pointermove", "pointerdown", "keydown", "wheel", "touchstart", "scroll"] as const;
    const pronto = () => {
      eventos.forEach((e) => window.removeEventListener(e, pronto));
      resolver();
    };
    eventos.forEach((e) => window.addEventListener(e, pronto, { passive: true, once: true }));
  });
  return interagiu;
}

/**
 * Ilustração em fios.
 * No HTML pré-renderizado vai a imagem estática da figura (gerada pelo mesmo motor, mesma pose).
 * No navegador, depois da primeira interação, quando a figura chega perto da tela e o navegador está livre, o motor carrega
 * sob demanda, monta a figura num Web Worker e o canvas assume por cima da imagem.
 * Com movimento reduzido, o canvas nem carrega: fica a imagem, parada.
 */
export function Fios({ id, caption, alt = "", sizes, priority = false, costurar = false, className = "" }: FiosProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [vivo, setVivo] = useState(false);
  // Na troca de aba a imagem nova não aparece pronta para depois sumir: espera a costura.
  const [esconderImagem, setEsconderImagem] = useState(costurar);
  const { proporcao, cor } = FIGURA_META[id];
  const [pw, ph] = proporcao;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setEsconderImagem(false);
      return;
    }
    let cancelado = false;
    let parar: (() => void) | undefined;
    let espera = 0;
    // Se a costura não começar logo (rede lenta, Worker bloqueado), a imagem volta.
    const reserva = costurar ? window.setTimeout(() => setEsconderImagem(false), 1200) : 0;

    const comecar = async () => {
      try {
        const motor = await import("../lib/fios-cliente");
        const figura = await motor.carregarFigura(id);
        if (cancelado) return;
        const toque = matchMedia("(pointer: coarse)").matches;
        const c = motor.cena(canvas, figura, {
          cor,
          densidade: matchMedia(CELULAR).matches ? DENSIDADE_CELULAR : 1,
          costurar,
          seguirCursor: !toque,
          fpsMax: toque ? 30 : 60,
        });
        if (!costurar) c.desenharRepouso();
        parar = motor.vigiar(canvas, c);
        window.clearTimeout(reserva);
        setVivo(true);
        setEsconderImagem(true);
      } catch {
        setEsconderImagem(false);
      }
    };

    const io = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return;
        io.disconnect();
        if (costurar) {
          void comecar();
          return;
        }
        const ocioso: Ocioso = (window as unknown as { requestIdleCallback?: Ocioso }).requestIdleCallback ?? ((cb) => window.setTimeout(cb, 300));
        void primeiraInteracao().then(() => {
          if (!cancelado) espera = ocioso(() => void comecar(), { timeout: 1500 });
        });
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(canvas);

    return () => {
      cancelado = true;
      io.disconnect();
      window.clearTimeout(reserva);
      (window as unknown as { cancelIdleCallback?: (n: number) => void }).cancelIdleCallback?.(espera);
      window.clearTimeout(espera);
      parar?.();
    };
  }, [id, cor, costurar]);

  return (
    <figure className={`fios ${className}`}>
      <div className="fios-quadro" style={{ aspectRatio: `${pw} / ${ph}` }}>
        <picture>
          <source media={CELULAR} type="image/avif" srcSet={srcset(id, "-m", [480, 720], "avif")} sizes={sizes} />
          <source media={CELULAR} type="image/webp" srcSet={srcset(id, "-m", [480, 720], "webp")} sizes={sizes} />
          <source type="image/avif" srcSet={srcset(id, "", [480, 960], "avif")} sizes={sizes} />
          <img
            src={`/figuras/${id}-960.webp`}
            srcSet={srcset(id, "", [480, 960], "webp")}
            sizes={sizes}
            alt={alt}
            width={960}
            height={Math.round((960 * ph) / pw)}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            decoding={priority ? "sync" : "async"}
            draggable={false}
            className="fios-img"
            data-oculta={esconderImagem || undefined}
          />
        </picture>
        <canvas ref={canvasRef} className="fios-canvas" data-vivo={vivo || undefined} aria-hidden="true" />
      </div>
      <figcaption className="legenda mt-3">{caption}</figcaption>
    </figure>
  );
}
