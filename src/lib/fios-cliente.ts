/**
 * Lado do navegador do motor de fios. Carregado sob demanda (import dinâmico) pelo componente Fios:
 * nada disto entra no pacote inicial da página.
 * As figuras são montadas no Web Worker; aqui só se desenha (preparar + cena).
 */
import { cena, vigiar, type FiguraPlana } from "./fios.ts";
import type { FiguraId } from "./fios-meta.ts";

export { cena, vigiar };

const prontas = new Map<FiguraId, Promise<FiguraPlana>>();
let trabalhador: Worker | null = null;
const esperando = new Map<FiguraId, (f: FiguraPlana) => void>();

function obterTrabalhador(): Worker {
  if (!trabalhador) {
    trabalhador = new Worker(new URL("./fios-worker.ts", import.meta.url), { type: "module" });
    trabalhador.onmessage = (e: MessageEvent<{ id: FiguraId; figura: FiguraPlana }>) => {
      esperando.get(e.data.id)?.(e.data.figura);
      esperando.delete(e.data.id);
    };
  }
  return trabalhador;
}

/** A figura montada (uma vez só por figura). Se o Worker falhar, a promessa rejeita e fica a imagem estática. */
export function carregarFigura(id: FiguraId): Promise<FiguraPlana> {
  let p = prontas.get(id);
  if (!p) {
    p = new Promise<FiguraPlana>((resolver, rejeitar) => {
      try {
        const w = obterTrabalhador();
        esperando.set(id, resolver);
        w.onerror = () => rejeitar(new Error("worker"));
        w.postMessage(id);
      } catch (erro) {
        rejeitar(erro);
      }
    });
    prontas.set(id, p);
  }
  return p;
}
