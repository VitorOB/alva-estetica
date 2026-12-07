import { Link, useParams } from "react-router";
import { Plus } from "lucide-react";
import { categories, nav, pages, treatments, ui } from "../content/siteConfig";
import { Breadcrumb } from "../components/Breadcrumb";
import { Closing } from "../components/Closing";
import { DoctorLine } from "../components/DoctorLine";
import { WhatsAppIcon } from "../components/Icons";
import { Marked } from "../components/Marked";
import { Picture } from "../components/Picture";
import { WaLink } from "../components/WaLink";
import { widthSets } from "../lib/images";
import { lcpSizes } from "../lib/seo";
import { treatmentLink } from "../lib/whatsapp";
import NotFound from "./NotFound";

const copy = pages.treatment;

export default function Tratamento() {
  const { slug } = useParams();
  const t = treatments.find((item) => item.slug === slug);
  if (!t) return <NotFound />;

  const category = categories.find((c) => c.id === t.category)?.label ?? "";
  const related = treatments.filter((o) => o.slug !== t.slug && o.areas.some((a) => t.areas.includes(a))).slice(0, 2);
  const wa = treatmentLink(t.name);

  return (
    <>
      <section aria-labelledby="tratamento-titulo" className="wrap grid gap-10 pt-6 pb-16 md:grid-cols-12 md:gap-12 md:pt-10 md:pb-24">
        <div className="md:col-span-6 md:pt-8 lg:col-span-5">
          <Breadcrumb items={[{ label: nav.find((n) => n.to === "/tratamentos")?.label ?? "", to: "/tratamentos" }, { label: t.name }]} />
          <p className="rotulo mt-10">{category}</p>
          <h1 id="tratamento-titulo" className="titulo-1 mt-3">
            {t.name}
          </h1>
          <p className="texto-grande mt-6 text-ardosia">{t.summary}</p>
          <WaLink href={wa} principal className="btn btn-anil mt-8 w-full sm:w-auto">
            <WhatsAppIcon />
            {ui.book}
          </WaLink>
          <DoctorLine className="mt-10" />
        </div>
        <Picture
          photo={t.photo}
          sizes={lcpSizes.treatment}
          widths={widthSets.hero}
          priority
          className="-mx-[var(--spacing-gutter)] block aspect-[4/5] md:col-span-6 md:col-start-7 md:mx-0 md:-mr-[var(--spacing-gutter)] lg:col-span-6 lg:col-start-7"
        />
      </section>

      <section aria-labelledby="o-que-e" className="wrap grid gap-6 pb-16 md:grid-cols-12 md:pb-24">
        <h2 id="o-que-e" className="titulo-2 md:col-span-4">
          {copy.whatIs}
        </h2>
        <div className="texto-grande medida space-y-5 md:col-span-7 md:col-start-6">
          {t.whatIs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section aria-label={`${copy.indications} / ${copy.notIndicated}`} className="grid md:grid-cols-2">
        <div className="bg-algodao px-[var(--spacing-gutter)] py-16 md:py-20 md:pr-16">
          <h2 className="titulo-3">{copy.indications}</h2>
          <ul className="mt-6 space-y-4">
            {t.indications.map((item) => (
              <li key={item} className="border-t border-crua pt-4">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-anil px-[var(--spacing-gutter)] py-16 text-algodao md:py-20 md:pl-16">
          <h2 className="titulo-3">{copy.notIndicated}</h2>
          <ul className="mt-6 space-y-4">
            {t.notIndicated.map((item) => (
              <li key={item} className="border-t border-lavado/30 pt-4 text-lavado">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="sessao" className="wrap grid gap-10 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-6">
          <h2 id="sessao" className="titulo-2">
            {copy.session}
          </h2>
          <div className="mt-6 space-y-4 text-ardosia">
            {t.session.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <dl className="self-end border-t border-crua md:col-span-5 md:col-start-8">
          {[
            [copy.duration, t.session.duration],
            [copy.sessions, t.session.sessions],
            [copy.price, t.session.price],
          ].map(([term, value]) => (
            <div key={term} className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-crua py-4">
              <dt className="font-medium">{term}</dt>
              <dd className="text-ardosia">
                <Marked text={value} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="cuidados" className="wrap pb-20 md:pb-28">
        <h2 id="cuidados" className="titulo-2">
          {copy.care}
        </h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
          {[
            [copy.careBefore, t.careBefore],
            [copy.careAfter, t.careAfter],
          ].map(([title, items]) => (
            <div key={title as string}>
              <h3 className="titulo-3">{title as string}</h3>
              <ul className="mt-5 space-y-3">
                {(items as string[]).map((item) => (
                  <li key={item} className="border-t border-crua pt-3 text-ardosia">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="duvidas" className="bg-algodao">
        <div className="wrap grid gap-8 py-20 md:grid-cols-12 md:py-24">
          <h2 id="duvidas" className="titulo-2 md:col-span-4">
            {copy.faq}
          </h2>
          <div className="border-t border-crua md:col-span-7 md:col-start-6">
            {t.faq.map((f) => (
              <details key={f.q} className="duvida border-b border-crua">
                <summary className="flex min-h-14 items-center justify-between gap-6 py-5 font-medium">
                  <span className="texto-grande">{f.q}</span>
                  <Plus className="duvida-icone h-5 w-5 shrink-0 text-trama" strokeWidth={1.5} aria-hidden="true" />
                </summary>
                <p className="medida pb-6 text-ardosia">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="relacionados" className="wrap py-16 md:py-20">
          <h2 id="relacionados" className="rotulo font-sans tracking-normal">
            {copy.related}
          </h2>
          <ul className="mt-6 grid gap-x-12 border-t border-crua md:grid-cols-2">
            {related.map((r) => (
              <li key={r.slug} className="border-b border-crua py-6">
                <Link to={`/tratamentos/${r.slug}`} className="titulo-3 no-underline">
                  {r.name}
                </Link>
                <p className="mt-2 text-ardosia">{r.summary}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ardosia">{copy.disclaimer}</p>
        </section>
      )}

      <Closing title={copy.closingTitle} text={copy.closingText} defaultTreatment={t.name} waHref={wa} />
    </>
  );
}
