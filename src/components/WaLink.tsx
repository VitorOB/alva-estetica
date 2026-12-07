import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ui } from "../content/siteConfig";

interface WaLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel"> {
  href: string;
  children: ReactNode;
  ariaLabel?: string;
  /** Marca o botão principal da página (o flutuante espera ele sair da tela) */
  principal?: boolean;
}

/** Link para o WhatsApp: sempre em nova aba, com rel="noopener" e aviso para leitor de tela. */
export function WaLink({ href, children, className = "", ariaLabel, principal = false, ...rest }: WaLinkProps) {
  return (
    <a
      {...rest}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel ? `${ariaLabel} ${ui.newTab}` : undefined}
      data-cta-principal={principal || undefined}
    >
      {children}
      {!ariaLabel && <span className="sr-only"> {ui.newTab}</span>}
    </a>
  );
}
