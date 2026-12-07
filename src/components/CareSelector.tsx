import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router";
import { areas, pages, treatments, ui, type AreaId } from "../content/siteConfig";
import { treatmentLink } from "../lib/whatsapp";
import { widthSets } from "../lib/images";
import { Picture } from "./Picture";
import { WaLink } from "./WaLink";

const copy = pages.home.selector;

/**
 * Seletor "Onde você quer cuidar?" (assinatura do site).
 * A opção escolhida passa de alinhavo (tracejado) a costura (linha contínua).
 * A foto nova se revela como um fio puxado (clip-path) e a lista troca no lugar.
 * As três fotos e as três listas ficam empilhadas na mesma célula do grid:
 * a altura não muda ao trocar (nada pula na tela). Celular: só troca de opacidade.
 */
export function CareSelector() {
  const [active, setActive] = useState<AreaId>(areas[0].id);
  const [previous, setPrevious] = useState<AreaId | null>(null);
  const [animate, setAnimate] = useState(false);
  const radios = useRef<(HTMLButtonElement | null)[]>([]);

  const choose = (id: AreaId) => {
    if (id === active) return;
    setPrevious(active);
    setActive(id);
    setAnimate(true);
  };

  // Grupo de opções: setas mudam a escolha, como em um grupo de rádio nativo.
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next: number | null = null;
    if (e.key in keys) next = (index + keys[e.key] + areas.length) % areas.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = areas.length - 1;
    if (next === null) return;
    e.preventDefault();
    choose(areas[next].id);
    radios.current[next]?.focus();
  };

  return (
    <section aria-labelledby="seletor-titulo" className="wrap pt-12 pb-16 md:pt-12 md:pb-24">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
        <h2 id="seletor-titulo" className="titulo-2">
          {copy.title}
        </h2>
        <div role="radiogroup" aria-label={copy.groupLabel} className="grid grid-cols-3 gap-4 md:flex md:gap-10">
          {areas.map((area, i) => {
            const checked = area.id === active;
            return (
              <button
                key={area.id}
                ref={(el) => {
                  radios.current[i] = el;
                }}
                type="button"
                role="radio"
                aria-checked={checked}
                tabIndex={checked ? 0 : -1}
                onClick={() => choose(area.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className="costura min-h-12 text-left font-display text-[1.375rem] md:min-w-28 md:text-2xl"
              >
                {area.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12 md:gap-12">
        <div className="grid overflow-hidden bg-crua/40 md:col-span-6 [&>*]:col-start-1 [&>*]:row-start-1">
          {areas.map((area) => {
            const isActive = area.id === active;
            const isPrevious = area.id === previous;
            return (
              <div
                key={area.id}
                className="seletor-foto aspect-[3/2] md:aspect-square"
                data-estado={isActive && animate ? "entrando" : undefined}
                style={{ zIndex: isActive ? 2 : isPrevious ? 1 : 0, opacity: isActive || isPrevious ? 1 : 0 }}
                aria-hidden={!isActive}
              >
                <Picture photo={area.photo} sizes="(min-width: 768px) 46vw, 100vw" widths={widthSets.large} decorative={!isActive} />
              </div>
            );
          })}
        </div>

        <div className="grid md:col-span-6 md:pt-2 [&>*]:col-start-1 [&>*]:row-start-1">
          {areas.map((area) => {
            const isActive = area.id === active;
            const list = treatments.filter((t) => t.areas.includes(area.id));
            return (
              <div key={area.id} className={isActive ? "" : "invisible"} aria-hidden={!isActive} inert={!isActive}>
                <p className="texto-grande medida text-ardosia">{area.intro}</p>
                <ul className="seletor-lista mt-8 border-t border-crua" data-ativo={isActive} data-animar={animate}>
                  {list.map((t) => (
                    <li key={t.slug} className="border-b border-crua py-6">
                      <h3 className="titulo-3">
                        <Link to={`/tratamentos/${t.slug}`} className="no-underline">
                          {t.name}
                        </Link>
                      </h3>
                      <p className="mt-2 max-w-[34rem] text-ardosia">{t.summary}</p>
                      <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
                        <WaLink href={treatmentLink(t.name)} className="link-costura text-anil" ariaLabel={`${ui.book}: ${t.name}`}>
                          {ui.book}
                        </WaLink>
                        <Link to={`/tratamentos/${t.slug}`} className="link-costura text-trama">
                          {ui.learnMore}
                          <span className="sr-only"> {ui.learnMoreAbout} {t.name}</span>
                        </Link>
                      </p>
                    </li>
                  ))}
                </ul>
                <p className="mt-6">
                  <Link to={`/tratamentos?area=${area.id}`} className="link-costura text-trama">
                    {copy.seeArea}
                    <span className="sr-only">: {area.label}</span>
                  </Link>
                </p>
                <p className="mt-8 text-ardosia">
                  {copy.fallback}{" "}
                  <Link to="/avaliacao" className="link-costura text-anil">
                    {copy.fallbackLink}
                  </Link>
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
