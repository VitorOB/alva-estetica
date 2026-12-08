import { Link } from "react-router";
import { Mail, MapPin } from "lucide-react";
import {
  business,
  demo,
  footer,
  nav,
  responsible,
  ui,
} from "../content/siteConfig";
import { isFilled } from "../lib/text";
import { whatsappLink } from "../lib/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "./Icons";
import { Marked } from "./Marked";
import { WaLink } from "./WaLink";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer data-zona-contato className="adiado grao bg-anil text-algodao">
      <div className="wrap grid gap-12 border-t border-lavado/20 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <p className="font-display text-4xl tracking-[-0.02em]">
            {business.shortName}
          </p>
          <p className="mt-1 text-sm text-lavado">{business.name}</p>
          <p className="mt-6 max-w-xs text-[0.9375rem] text-lavado">
            {business.city}, {business.state}
          </p>
        </div>

        <nav aria-label={ui.navFooter} className="md:col-span-2">
          <h2 className="text-sm font-medium font-sans tracking-normal text-lavado">
            {footer.pagesTitle}
          </h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link to="/" className="link-costura font-normal">
                {ui.home}
              </Link>
            </li>
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="link-costura font-normal">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="text-sm font-medium font-sans tracking-normal text-lavado">
            {footer.contactTitle}
          </h2>
          <ul className="mt-4 space-y-3">
            <li>
              <WaLink
                href={whatsappLink()}
                className="inline-flex items-center gap-2.5 link-costura font-normal"
              >
                <WhatsAppIcon className="h-[1.125rem] w-[1.125rem] shrink-0" />
                {ui.whatsappLabel} {business.whatsappDisplay}
              </WaLink>
            </li>
            {business.email && (
              <li>
                {isFilled(business.email) ? (
                  <a
                    href={`mailto:${business.email}`}
                    className="inline-flex items-center gap-2.5 link-costura font-normal"
                  >
                    <Mail
                      className="h-[1.125rem] w-[1.125rem] shrink-0"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="sr-only">{footer.emailLabel}: </span>
                    {business.email}
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2.5">
                    <Mail
                      className="h-[1.125rem] w-[1.125rem] shrink-0"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="sr-only">{footer.emailLabel}: </span>
                    <Marked text={business.email} />
                  </span>
                )}
              </li>
            )}
            {business.instagramHandle && (
              <li>
                <a
                  href={business.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 link-costura font-normal"
                >
                  <InstagramIcon className="h-[1.125rem] w-[1.125rem] shrink-0" />
                  {ui.instagram} <Marked text={business.instagramHandle} />
                  <span className="sr-only"> {ui.newTab}</span>
                </a>
              </li>
            )}
            {business.street && (
              <li>
                <a
                  href={business.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 link-costura font-normal"
                >
                  <MapPin
                    className="mt-0.5 h-[1.125rem] w-[1.125rem] shrink-0"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>
                    <Marked
                      text={`${business.street}, ${business.neighborhood}`}
                    />
                    <br />
                    {business.city}, {business.state}
                    <span className="sr-only"> {ui.newTab}</span>
                  </span>
                </a>
              </li>
            )}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-sm font-medium font-sans tracking-normal text-lavado">
            {footer.responsibleTitle}
          </h2>
          <p className="mt-4">
            <Marked text={responsible.name} />, {responsible.role.toLowerCase()}
          </p>
          <p className="mt-1 text-[0.9375rem] text-lavado">
            <Marked text={responsible.registry} />
          </p>
        </div>
      </div>

      <p className="wrap lema" aria-hidden="true">
        {footer.motto}
      </p>

      <div className="wrap flex flex-col gap-3 border-t border-lavado/20 py-6 pb-24 text-sm text-lavado md:flex-row md:items-center md:justify-between md:pb-6">
        <p>
          © {year} {business.name}.{" "}
          {business.cnpj && (
            <>
              {footer.cnpjLabel} <Marked text={business.cnpj} />.{" "}
            </>
          )}
          {demo.isDemo && demo.notice} {footer.photosCredit}
        </p>
        <p>
          <a
            href={footer.credit.url}
            target="_blank"
            rel="noopener"
            className="link-costura text-algodao"
          >
            {footer.credit.text}
            <span className="sr-only"> {ui.newTab}</span>
          </a>
        </p>
      </div>
    </footer>
  );
}
