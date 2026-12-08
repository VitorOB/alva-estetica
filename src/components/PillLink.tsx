import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

/**
 * Link de navegação em pílula: texto e um círculo com seta, que gira no hover (só com mouse).
 * Usado só para navegar entre páginas; os botões de WhatsApp continuam com o ícone deles.
 */
export function PillLink({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={`pilula ${className}`}>
      <span>{children}</span>
      <span className="pilula-circulo" aria-hidden="true">
        <ArrowRight className="pilula-seta" strokeWidth={1.5} />
      </span>
    </Link>
  );
}
