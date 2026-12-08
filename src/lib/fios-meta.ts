/**
 * O que a página precisa saber das figuras em fios sem carregar o motor:
 * proporção do quadro (para a imagem estática e o canvas ocuparem o mesmo lugar) e cor dos fios.
 * As cores repetem os tokens do index.css: anil sobre fundo claro, lavado sobre o anil.
 */
export type FiguraId = "perfil" | "facial" | "corporal" | "injetaveis" | "laser";

export const FIGURA_META: Record<FiguraId, { proporcao: [number, number]; cor: string }> = {
  perfil: { proporcao: [4, 5], cor: "#1c2541" },
  facial: { proporcao: [5, 4], cor: "#1c2541" },
  corporal: { proporcao: [5, 4], cor: "#1c2541" },
  injetaveis: { proporcao: [5, 4], cor: "#aebbd6" },
  laser: { proporcao: [5, 4], cor: "#1c2541" },
};

/** Densidade no celular: menos fios num quadro pequeno, para o desenho não empastar. */
export const DENSIDADE_CELULAR = 0.6;

/** Abaixo desta largura de tela vale a versão de celular (imagem "-m" e DENSIDADE_CELULAR). */
export const CELULAR = "(max-width: 767px)";
