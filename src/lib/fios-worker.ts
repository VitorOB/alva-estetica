/**
 * Monta as figuras em fios fora da linha principal: o sorteio e a geometria do perfil
 * levam ~90 ms num computador (bem mais num celular) e travariam a página.
 * Devolve a figura achatada num único buffer, transferido sem cópia.
 */
import { FIGURAS, achatar } from "./fios.ts";
import type { FiguraId } from "./fios-meta.ts";

const escopo = globalThis as unknown as {
  onmessage: ((e: MessageEvent<FiguraId>) => void) | null;
  postMessage(mensagem: unknown, transferir: Transferable[]): void;
};

escopo.onmessage = (e) => {
  const id = e.data;
  const figura = achatar(FIGURAS[id].construir());
  const buffer = figura.fios[0]?.a.buffer;
  escopo.postMessage({ id, figura }, buffer ? [buffer] : []);
};
