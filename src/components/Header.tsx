import { useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { business, nav, ui } from "../content/siteConfig";
import { whatsappLink } from "../lib/whatsapp";
import { WhatsAppIcon } from "./Icons";
import { WaLink } from "./WaLink";

function Logo() {
  return (
    <Link to="/" aria-label={ui.homeLink} className="group inline-flex flex-col leading-none no-underline">
      <span className="font-display text-[1.75rem] tracking-[-0.02em]">{business.shortName}</span>
      <span className="mt-1 text-[0.6875rem] font-medium tracking-[0.04em] text-ardosia">{ui.tagline}</span>
    </Link>
  );
}

export function Header() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();

  // Fecha o menu ao trocar de página.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <header className="relative z-30">
      <div className="wrap flex h-[var(--spacing-header)] items-center justify-between gap-6">
        <Logo />

        <nav aria-label={ui.navMain} className="ml-auto hidden md:mr-4 md:block">
          <ul className="flex items-center gap-7 text-[0.9375rem]">
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className="costura costura-nav block font-medium no-underline">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <WaLink href={whatsappLink()} data-cta-principal className="btn btn-anil !min-h-11 !px-4 text-[0.9375rem]">
            <WhatsAppIcon className="h-[1.125rem] w-[1.125rem]" />
            <span className="md:hidden">{ui.bookShort}</span>
            <span className="hidden md:inline">{ui.book}</span>
          </WaLink>
          <button type="button" onClick={open} className="btn !min-h-11 !px-3 md:hidden" aria-label={ui.menuOpen} aria-haspopup="dialog">
            <Menu className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={ui.menuTitle}
        className="menu-dialogo no-anil m-0 ml-auto h-dvh max-h-none w-[min(22rem,100%)] max-w-none bg-anil p-0 text-algodao"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="flex h-full flex-col px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))]">
          <div className="flex h-14 items-center justify-end">
            <button type="button" onClick={close} className="btn !min-h-11 !px-3" aria-label={ui.menuClose}>
              <X className="h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label={ui.navMobile} className="mt-6">
            <ul className="flex flex-col">
              <li>
                <Link to="/" className="block py-3 font-display text-3xl no-underline">
                  {ui.home}
                </Link>
              </li>
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="block py-3 font-display text-3xl no-underline" aria-current={pathname === item.to ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto">
            <WaLink href={whatsappLink()} className="btn btn-claro w-full">
              <WhatsAppIcon />
              {ui.bookWhatsapp}
            </WaLink>
          </div>
        </div>
      </dialog>
    </header>
  );
}
