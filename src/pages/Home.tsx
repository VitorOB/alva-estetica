import { MapPin } from "lucide-react";
import { business, pages, photos, proof, testimonials, ui } from "../content/siteConfig";
import { CareTabs } from "../components/CareTabs";
import { Closing } from "../components/Closing";
import { Doctor } from "../components/Doctor";
import { DoctorLine } from "../components/DoctorLine";
import { Fios } from "../components/Fios";
import { WhatsAppIcon } from "../components/Icons";
import { Marked } from "../components/Marked";
import { Picture } from "../components/Picture";
import { PillLink } from "../components/PillLink";
import { StarterTrigger } from "../components/StarterDialog";
import { Steps } from "../components/Steps";
import { WaLink } from "../components/WaLink";
import { widthSets } from "../lib/images";
import { lcpSizes } from "../lib/seo";
import { fillTemplate } from "../lib/text";
import { whatsappLink } from "../lib/whatsapp";

const home = pages.home;

function Title() {
  const { title, highlight } = home.hero;
  const at = title.indexOf(highlight);
  if (!highlight || at < 0) return <>{title}</>;
  return (
    <>
      {title.slice(0, at)}
      <span className="pincel">{highlight}</span>
      {title.slice(at + highlight.length)}
    </>
  );
}

function Hero() {
  return (
    <section aria-labelledby="hero-titulo" className="wrap grid gap-12 pt-6 pb-16 md:grid-cols-12 md:items-center md:gap-10 md:pt-10 md:pb-24">
      <div className="md:col-span-7 lg:col-span-6">
        <p className="marca-secao">{home.hero.label}</p>
        <h1 id="hero-titulo" className="titulo-1 mt-5 max-w-[12ch]">
          <Title />
        </h1>
        <p className="texto-grande mt-6 max-w-[34rem] text-ardosia">{home.hero.text}</p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <WaLink href={whatsappLink()} principal className="btn btn-anil w-full sm:w-auto">
            <WhatsAppIcon />
            {ui.bookWhatsapp}
          </WaLink>
          <PillLink to="/tratamentos" className="hidden sm:inline-flex">
            {ui.seeTreatments}
          </PillLink>
        </div>
        <p className="mt-4 text-[0.9375rem] text-ardosia">
          <StarterTrigger className="link-costura text-trama" />
        </p>
        <p className="mt-6 border-t border-crua pt-4 text-[0.9375rem] text-ardosia">
          <Marked text={fillTemplate(proof.text, { rating: proof.rating, reviews: proof.reviews })} />
        </p>
        <DoctorLine className="mt-6" />
      </div>

      <div className="md:col-span-5 lg:col-start-8">
        <Fios id="perfil" caption={home.hero.figure.caption} alt={home.hero.figure.alt} sizes={lcpSizes.home} priority />
      </div>
    </section>
  );
}

function Method() {
  return (
    <section aria-labelledby="avesso-titulo" className="adiado grao bg-anil text-algodao">
      <div className="wrap py-20 md:py-28">
        <p className="marca-secao mb-5">{home.marks.method}</p>
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="avesso-titulo" className="titulo-2 md:col-span-6">
            {home.method.title}
          </h2>
          <p className="texto-grande text-lavado md:col-span-5 md:col-start-8">{home.method.text}</p>
        </div>
        <div className="mt-16 md:mt-20">
          <Steps compact />
        </div>
        <p className="mt-14">
          <PillLink to="/avaliacao">{home.method.link}</PillLink>
        </p>
      </div>
    </section>
  );
}

function Testimonials() {
  const [first, ...rest] = testimonials.items;
  return (
    <section aria-labelledby="depoimentos-titulo" className="adiado grao bg-algodao">
      <div className="wrap grid gap-12 py-20 md:grid-cols-12 md:py-24">
        {/* O rótulo fica na mesma coluna da citação, logo acima dela */}
        <h2 id="depoimentos-titulo" className="marca-secao md:col-span-9 md:col-start-2">
          <span aria-hidden="true">{home.marks.testimonials}</span>
          <span className="sr-only">{home.testimonials.title}</span>
        </h2>
        <figure className="-mt-6 md:col-span-9 md:col-start-2">
          <blockquote>
            <p className="font-display text-[1.75rem] leading-snug tracking-[-0.015em] md:text-[2.375rem]">“{first.text}”</p>
          </blockquote>
          <figcaption className="mt-6 text-ardosia">
            <Marked text={first.author} />, <Marked text={first.detail} />
          </figcaption>
        </figure>
        {rest.map((item) => (
          <figure key={item.text} className="border-t border-crua pt-8 md:col-span-5 md:col-start-6">
            <blockquote>
              <p className="texto-grande">“{item.text}”</p>
            </blockquote>
            <figcaption className="mt-4 text-ardosia">
              <Marked text={item.author} />, <Marked text={item.detail} />
            </figcaption>
          </figure>
        ))}
        {testimonials.illustrative && <p className="text-sm text-ardosia md:col-span-9 md:col-start-2">{testimonials.note}</p>}
      </div>
    </section>
  );
}

function Space() {
  return (
    <section aria-labelledby="espaco-titulo" className="adiado wrap py-20 md:py-28">
      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        <Picture photo={photos.banqueta} sizes="(min-width: 768px) 45vw, 100vw" widths={widthSets.large} className="block aspect-[4/5] md:col-span-6 md:row-span-2" />
        <div className="md:col-span-5 md:col-start-8 md:pt-10">
          <p className="marca-secao mb-5">{home.marks.space}</p>
          <h2 id="espaco-titulo" className="titulo-2">
            {home.space.title}
          </h2>
          <p className="texto-grande mt-6 text-ardosia">{home.space.text}</p>
          <p className="mt-8 flex items-start gap-3">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-trama" strokeWidth={1.5} aria-hidden="true" />
            <span>
              <Marked text={`${business.street}, ${business.neighborhood}`} />
              <br />
              {business.city}, {business.state}
              <br />
              <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-costura mt-2 inline-block text-trama">
                {ui.map}
                <span className="sr-only"> {ui.newTab}</span>
              </a>
            </span>
          </p>
        </div>
        <Picture photo={photos.tecido} sizes="(min-width: 768px) 30vw, 70vw" widths={widthSets.medium} className="ml-auto block aspect-[3/4] w-3/4 md:col-span-4 md:col-start-9 md:w-full" />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <CareTabs />
      <Method />
      <section aria-label={home.doctor.title} className="adiado wrap py-20 md:py-28">
        <Doctor title={home.doctor.title} link={{ to: "/a-clinica", label: home.doctor.link }} mark={home.marks.doctor} />
      </section>
      <Testimonials />
      <Space />
      <Closing title={home.contact.title} text={home.contact.text} mark={home.marks.contact} />
    </>
  );
}
