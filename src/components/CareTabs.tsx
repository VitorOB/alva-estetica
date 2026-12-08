import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router";
import { categories, pages, treatments, ui, whatsappMessages, type CategoryId } from "../content/siteConfig";
import { fillTemplate } from "../lib/text";
import { treatmentLink, whatsappLink } from "../lib/whatsapp";
import { Fios } from "./Fios";
import { WhatsAppIcon } from "./Icons";
import { StarterTrigger } from "./StarterDialog";
import { WaLink } from "./WaLink";

const copy = pages.home.selector;

/**
 * Tratamentos em abas (Facial, Corporal, Injetáveis, Laser).
 * A aba ativa passa de alinhavo a costura. O fundo do painel troca por variáveis CSS lidas de
 * data-atual (ver .abas no index.css). Figura, texto e lista trocam juntos; a figura nova
 * entra se costurando. Os quatro painéis vão no HTML (todos os tratamentos ficam indexáveis);
 * só o ativo aparece e só ele monta a figura.
 */
export function CareTabs() {
  const [active, setActive] = useState<CategoryId>(categories[0].id);
  const [trocou, setTrocou] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const choose = (id: CategoryId) => {
    if (id === active) return;
    setActive(id);
    setTrocou(true);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next: number | null = null;
    if (e.key in keys) next = (index + keys[e.key] + categories.length) % categories.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = categories.length - 1;
    if (next === null) return;
    e.preventDefault();
    choose(categories[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <section aria-labelledby="abas-titulo" className="abas" data-atual={active}>
      <div className="wrap pt-16 md:pt-24">
        <p className="marca-secao">{pages.home.marks.tabs}</p>
        <div className="mt-5 flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:gap-12">
          <h2 id="abas-titulo" className="titulo-2">
            {copy.title}
          </h2>
          <div role="tablist" aria-label={copy.groupLabel} className="grid grid-cols-2 gap-x-6 md:flex md:gap-10">
            {categories.map((c, i) => {
              const selected = c.id === active;
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`aba-${c.id}`}
                  aria-controls={`painel-${c.id}`}
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => choose(c.id)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className="costura min-h-12 text-left font-display text-[1.375rem] md:text-2xl"
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="painel grao mt-10 md:mt-12">
        {categories.map((c) => {
          const isActive = c.id === active;
          const list = treatments.filter((t) => t.category === c.id);
          return (
            <div
              key={c.id}
              role="tabpanel"
              id={`painel-${c.id}`}
              aria-labelledby={`aba-${c.id}`}
              hidden={!isActive}
              className="wrap grid gap-10 py-12 md:grid-cols-12 md:gap-12 md:py-20"
            >
              <div className="md:col-span-5">
                {isActive && <Fios key={c.id} id={c.figure} caption={c.caption} sizes="(min-width: 768px) 38vw, 100vw" costurar={trocou} />}
              </div>

              <div className="md:col-span-6 md:col-start-7">
                <p className="texto-grande medida suave">{c.intro}</p>
                <ul className="mt-8 border-t linha">
                  {list.map((t) => (
                    <li key={t.slug} className="border-b linha py-6">
                      <h3 className="titulo-3">
                        <Link to={`/tratamentos/${t.slug}`} className="no-underline">
                          {t.name}
                        </Link>
                      </h3>
                      <p className="suave mt-2 max-w-[34rem]">{t.summary}</p>
                      <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
                        <WaLink href={treatmentLink(t.name)} className="link-costura" ariaLabel={`${ui.book}: ${t.name}`}>
                          {ui.book}
                        </WaLink>
                        <Link to={`/tratamentos/${t.slug}`} className="link-costura">
                          {ui.learnMore}
                          <span className="sr-only">
                            {" "}
                            {ui.learnMoreAbout} {t.name}
                          </span>
                        </Link>
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <WaLink href={whatsappLink(fillTemplate(whatsappMessages.category, { categoria: c.phrase }))} className="btn btn-painel w-full sm:w-auto">
                    <WhatsAppIcon />
                    {copy.book}
                    <span className="sr-only">: {c.phrase}</span>
                  </WaLink>
                  <Link to={`/tratamentos?tipo=${c.id}`} className="link-costura">
                    {fillTemplate(copy.seeCategory, { categoria: c.label.toLowerCase() })}
                  </Link>
                </div>
                <p className="mt-6 flex flex-wrap gap-x-8 gap-y-1">
                  <StarterTrigger className="link-costura" />
                  <Link to="/avaliacao" className="link-costura inline-flex min-h-11 items-center">
                    {copy.fallbackLink}
                  </Link>
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
