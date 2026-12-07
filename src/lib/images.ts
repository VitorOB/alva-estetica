/**
 * URLs de imagem no tamanho certo (qualidade 55 e até 1280px: cada arquivo fica abaixo de ~200 KB).
 * Unsplash: largura, qualidade e formato WebP pela própria URL (&w= e &fm=webp).
 * Fotos locais (ex.: "/fotos/recepcao"): arquivos gerados por `npm run otimizar-imagens`,
 * em /fotos/recepcao-480.webp, -960 e -1600 (e .avif).
 */
export const isUnsplash = (src: string) => src.includes("images.unsplash.com");

export const localWidths = [480, 960, 1600];

export function imageUrl(src: string, width: number, quality = 55): string {
  if (isUnsplash(src)) return `${src}?w=${width}&q=${quality}&fm=webp&fit=max`;
  const w = localWidths.reduce((best, cur) => (Math.abs(cur - width) < Math.abs(best - width) ? cur : best));
  return `${src}-${w}.webp`;
}

export function imageSrcSet(src: string, widths: number[], format: "webp" | "avif" = "webp", quality = 55): string {
  if (isUnsplash(src)) return widths.map((w) => `${src}?w=${w}&q=${quality}&fm=${format}&fit=max ${w}w`).join(", ");
  return localWidths.map((w) => `${src}-${w}.${format} ${w}w`).join(", ");
}

/** Recorte 1200x630 em JPG para Open Graph (WhatsApp, Instagram, Facebook leem JPG com segurança). */
export function ogImageUrl(src: string, origin: string): string {
  if (isUnsplash(src)) return `${src}?w=1200&h=630&fit=crop&crop=entropy&q=72&fm=jpg`;
  return `${origin}${src}-og.jpg`;
}

/** Larguras pedidas em cada contexto. */
export const widthSets = {
  hero: [480, 720, 960, 1280],
  large: [480, 720, 960, 1280],
  medium: [400, 600, 800, 1000],
  small: [240, 360, 480],
};
