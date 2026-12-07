import { ui } from "../content/siteConfig";
import { splitMarkers } from "../lib/text";

/** Texto com os [marcadores] destacados, para a clínica ver o que falta trocar. */
export function Marked({ text }: { text: string }) {
  return (
    <>
      {splitMarkers(text).map((part, i) =>
        part.marker ? (
          <mark key={i} className="marcador" title={ui.placeholderHint}>
            {part.text}
          </mark>
        ) : (
          <span key={i}>{part.text}</span>
        ),
      )}
    </>
  );
}
