import { Clock, MapPin } from "lucide-react";
import { business, pages, ui } from "../content/siteConfig";
import { InstagramIcon, WhatsAppIcon } from "../components/Icons";
import { LeadForm } from "../components/LeadForm";
import { Marked } from "../components/Marked";
import { WaLink } from "../components/WaLink";
import { whatsappLink } from "../lib/whatsapp";

const copy = pages.contact;

export default function Contato() {
  return (
    <section aria-labelledby="contato-titulo" className="wrap grid gap-12 pt-10 pb-20 md:grid-cols-12 md:gap-y-0 md:pt-16 md:pb-28">
      <div className="md:col-span-5 md:row-start-1">
        <h1 id="contato-titulo" className="titulo-1">
          {copy.title}
        </h1>
        <p className="texto-grande mt-6 text-ardosia">{copy.intro}</p>
      </div>

      {/* No celular o formulário vem logo após a introdução; no desktop fica na coluna da direita */}
      <div className="md:col-span-6 md:col-start-7 md:row-span-2 md:row-start-1">
        <LeadForm />
      </div>

      <div className="md:col-span-5 md:row-start-2">
        <dl className="space-y-8 md:mt-12">
          <div>
            <dt className="flex items-center gap-2 font-medium">
              <MapPin className="h-5 w-5 text-trama" strokeWidth={1.5} aria-hidden="true" />
              {copy.addressTitle}
            </dt>
            <dd className="mt-2 pl-7 text-ardosia">
              <Marked text={`${business.street}, ${business.neighborhood}`} />
              <br />
              {business.city}, {business.state}, <Marked text={business.postalCode} />
              <br />
              <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-costura mt-2 inline-block text-trama">
                {ui.map}
                <span className="sr-only"> {ui.newTab}</span>
              </a>
            </dd>
          </div>
          <div>
            <dt className="flex items-center gap-2 font-medium">
              <Clock className="h-5 w-5 text-trama" strokeWidth={1.5} aria-hidden="true" />
              {copy.hoursTitle}
            </dt>
            {business.hours.map((h) => (
              <dd key={h} className="mt-2 pl-7 text-ardosia">
                <Marked text={h} />
              </dd>
            ))}
          </div>
          <div>
            <dt className="font-medium">{copy.channelsTitle}</dt>
            <dd className="mt-3 flex flex-col gap-3">
              <WaLink href={whatsappLink()} className="inline-flex items-center gap-2.5 link-costura text-anil">
                <WhatsAppIcon className="h-5 w-5" />
                {ui.whatsappLabel} {business.whatsappDisplay}
              </WaLink>
              <a href={business.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 link-costura text-anil">
                <InstagramIcon />
                {ui.instagram} <Marked text={business.instagramHandle} />
                <span className="sr-only"> {ui.newTab}</span>
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
