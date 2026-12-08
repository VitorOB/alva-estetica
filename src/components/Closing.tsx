import { business, ui } from "../content/siteConfig";
import { whatsappLink } from "../lib/whatsapp";
import { WhatsAppIcon } from "./Icons";
import { LeadForm } from "./LeadForm";
import { WaLink } from "./WaLink";

interface ClosingProps {
  title: string;
  text: string;
  defaultTreatment?: string;
  waHref?: string;
  /** Numeração da seção (página inicial) */
  mark?: string;
}

/** Fechamento em anil: convite para a avaliação e o formulário que abre o WhatsApp. */
export function Closing({ title, text, defaultTreatment, waHref = whatsappLink(), mark }: ClosingProps) {
  return (
    <section aria-labelledby="fechamento-titulo" className="adiado grao bg-anil text-algodao">
      <div className="wrap grid gap-12 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-5">
          {mark && <p className="marca-secao mb-5">{mark}</p>}
          <h2 id="fechamento-titulo" className="titulo-2">
            {title}
          </h2>
          <p className="texto-grande mt-6 max-w-md text-lavado">{text}</p>
          <p className="mt-10 text-lavado">{ui.writeYourWay}</p>
          <WaLink href={waHref} className="link-costura mt-2 inline-flex min-h-12 items-center gap-2 text-algodao">
            <WhatsAppIcon className="h-5 w-5" />
            <span>
              {ui.writeDirect} <span className="whitespace-nowrap">{business.whatsappDisplay}</span>
            </span>
          </WaLink>
        </div>
        <div className="md:col-span-6 md:col-start-7">
          <LeadForm defaultTreatment={defaultTreatment} tone="anil" />
        </div>
      </div>
    </section>
  );
}
