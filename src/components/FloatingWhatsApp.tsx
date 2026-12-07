import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { ui } from "../content/siteConfig";
import { whatsappLink } from "../lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

/**
 * Botão flutuante de WhatsApp, em todas as páginas.
 * Fica escondido enquanto o botão principal da página ([data-cta-principal]) está na tela,
 * e enquanto um bloco de contato, formulário ou rodapé ([data-zona-contato]) aparece:
 * assim ele nunca cobre o botão de enviar nem duplica um botão visível.
 */
export function FloatingWhatsApp() {
  const { pathname } = useLocation();
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setHidden(false);
      return;
    }
    const targets = Array.from(document.querySelectorAll("[data-cta-principal], [data-zona-contato]"));
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setHidden(visible.size > 0);
    });
    targets.forEach((el) => observer.observe(el));
    if (!targets.length) setHidden(false);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${ui.whatsappFloating} ${ui.newTab}`}
      tabIndex={hidden ? -1 : undefined}
      aria-hidden={hidden ? true : undefined}
      className={`btn btn-anil fixed z-40 md:hidden !min-h-0 h-14 w-14 rounded-full !p-0 shadow-[0_6px_18px_-6px_rgb(28_37_65/0.45)] transition-[opacity,transform] duration-200 ease-out ${
        hidden ? "pointer-events-none translate-y-3 opacity-0" : ""
      }`}
      style={{
        right: "max(1rem, env(safe-area-inset-right))",
        bottom: "max(1rem, env(safe-area-inset-bottom))",
      }}
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
