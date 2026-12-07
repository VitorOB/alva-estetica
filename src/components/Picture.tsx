import type { CSSProperties } from "react";
import type { Photo } from "../content/siteConfig";
import { imageSrcSet, imageUrl, isUnsplash, widthSets } from "../lib/images";

interface PictureProps {
  photo: Photo;
  /** Atributo sizes, ex.: "(min-width: 768px) 50vw, 100vw" */
  sizes: string;
  widths?: number[];
  /** Foto do topo: carrega já, com prioridade alta, sem lazy loading */
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  /** Foto que repete o que o texto ao lado já diz: alt vazio */
  decorative?: boolean;
  style?: CSSProperties;
}

/** Foto com srcset (WebP, e AVIF nas fotos locais), dimensões declaradas e lazy loading. */
export function Picture({ photo, sizes, widths = widthSets.medium, priority = false, className = "", imgClassName = "", decorative = false, style }: PictureProps) {
  const middle = widths[Math.min(widths.length - 1, Math.floor(widths.length / 2))];
  return (
    <picture className={className} style={style}>
      {!isUnsplash(photo.src) && <source type="image/avif" srcSet={imageSrcSet(photo.src, widths, "avif")} sizes={sizes} />}
      <img
        src={imageUrl(photo.src, middle)}
        srcSet={imageSrcSet(photo.src, widths)}
        sizes={sizes}
        alt={decorative ? "" : photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding={priority ? "sync" : "async"}
        draggable={false}
        className={`block h-full w-full object-cover ${imgClassName}`}
        style={{ objectPosition: photo.focus ?? "50% 50%" }}
      />
    </picture>
  );
}
