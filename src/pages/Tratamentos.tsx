import { Link, useSearchParams } from "react-router";
import { areas, categories, pages, treatments, ui, type CategoryId } from "../content/siteConfig";
import { Picture } from "../components/Picture";
import { WaLink } from "../components/WaLink";
import { widthSets } from "../lib/images";
import { treatmentLink } from "../lib/whatsapp";

const copy = pages.treatments;
const categoryLabel = (id: CategoryId) => categories.find((c) => c.id === id)?.label ?? "";

export default function Tratamentos() {
  const [params, setParams] = useSearchParams();
  const raw = params.get("tipo");
  const active = categories.some((c) => c.id === raw) ? (raw as CategoryId) : null;
  // ?area= vem do seletor da página inicial (Rosto, Pele, Corpo); o filtro por tipo tem prioridade.
  const area = active ? undefined : areas.find((a) => a.id === params.get("area"));
  const list = active ? treatments.filter((t) => t.category === active) : area ? treatments.filter((t) => t.areas.includes(area.id)) : treatments;

  const select = (id: CategoryId | null) => {
    setParams(id ? { tipo: id } : {}, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <section aria-labelledby="tratamentos-titulo" className="wrap pt-10 pb-12 md:pt-16 md:pb-16">
        <h1 id="tratamentos-titulo" className="titulo-1">
          {copy.title}
        </h1>
        <p className="texto-grande medida mt-6 text-ardosia">{copy.text}</p>

        <div role="toolbar" aria-label={copy.filterLabel} className="mt-10 flex flex-wrap gap-x-5 gap-y-2 sm:gap-x-8">
          <button type="button" className="costura min-h-12 font-medium" aria-pressed={active === null && !area} onClick={() => select(null)}>
            {copy.all}
          </button>
          {categories.map((c) => (
            <button key={c.id} type="button" className="costura min-h-12 font-medium" aria-pressed={active === c.id} onClick={() => select(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
        {area && (
          <p className="mt-6 text-ardosia">
            {copy.areaPrefix} <span className="font-medium text-anil">{area.label.toLowerCase()}</span>.{" "}
            <button type="button" onClick={() => select(null)} className="link-costura min-h-11 text-trama">
              {copy.clearArea}
            </button>
          </p>
        )}
      </section>

      <section aria-label={active ? categoryLabel(active) : copy.all} className="wrap pb-20 md:pb-28">
        <p className="sr-only" role="status">
          {list.length} {list.length === 1 ? ui.treatmentsCount.one : ui.treatmentsCount.other}
        </p>
        {list.length === 0 && <p className="text-ardosia">{copy.empty}</p>}
        <ul className="border-t border-crua">
          {list.map((t, i) => (
            <li key={t.slug} className="grid gap-6 border-b border-crua py-10 md:grid-cols-12 md:gap-12 md:py-12">
              <Link
                to={`/tratamentos/${t.slug}`}
                tabIndex={-1}
                aria-hidden="true"
                className={`block md:col-span-3 ${i % 2 ? "md:col-start-10 md:row-start-1" : ""}`}
              >
                <Picture photo={t.photo} sizes="(min-width: 768px) 22vw, 40vw" widths={widthSets.small} decorative className="block aspect-[4/5] w-2/5 md:w-full" />
              </Link>
              <div className={`md:col-span-5 ${i % 2 ? "md:col-start-2 md:row-start-1" : "md:col-start-5"}`}>
                <p className="rotulo">{categoryLabel(t.category)}</p>
                <h2 className="titulo-2 mt-2 !text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)]">
                  <Link to={`/tratamentos/${t.slug}`} className="no-underline">
                    {t.name}
                  </Link>
                </h2>
                <p className="mt-4 text-ardosia">{t.summary}</p>
                <p className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                  <WaLink href={treatmentLink(t.name)} className="link-costura text-anil" ariaLabel={`${ui.book}: ${t.name}`}>
                    {ui.book}
                  </WaLink>
                  <Link to={`/tratamentos/${t.slug}`} className="link-costura text-trama">
                    {ui.learnMore}
                    <span className="sr-only">
                      {" "}
                      {ui.learnMoreAbout} {t.name}
                    </span>
                  </Link>
                </p>
              </div>
              <div className={`text-[0.9375rem] md:col-span-3 ${i % 2 ? "md:col-start-7 md:row-start-1" : "md:col-start-10"}`}>
                <p className="font-medium">{pages.treatment.notIndicated}:</p>
                <ul className="mt-2 space-y-1 text-ardosia">
                  {t.notIndicated.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
