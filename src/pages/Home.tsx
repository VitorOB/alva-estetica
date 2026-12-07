import { Link } from "react-router";
import { MapPin } from "lucide-react";
import { business, pages, photos, proof, responsible, testimonials, ui } from "../content/siteConfig";
import { CareSelector } from "../components/CareSelector";
import { Closing } from "../components/Closing";
import { Doctor } from "../components/Doctor";
import { DoctorLine } from "../components/DoctorLine";
import { WhatsAppIcon } from "../components/Icons";
import { Marked } from "../components/Marked";
import { Picture } from "../components/Picture";
import { Steps } from "../components/Steps";
import { WaLink } from "../components/WaLink";
import { widthSets } from "../lib/images";
import { lcpSizes } from "../lib/seo";
import { fillTemplate } from "../lib/text";
import { whatsappLink } from "../lib/whatsapp";

const home = pages.home;

function Hero() {
  return (
    <section aria-labelledby="hero-titulo" className="relative md:-mt-[var(--spacing-header)] md:grid md:min-h-[min(calc(100svh-7.5rem),54rem)] md:grid-cols-12">
      <div className="wrap flex flex-col justify-center pt-6 pb-10 md:col-span-5 md:max-w-none md:pt-[calc(var(--spacing-header)+3rem)] md:pr-10 md:pb-16 lg:pr-14">
        <p className="rotulo">{home.hero.label}</p>
        <h1 id="hero-titulo" className="titulo-1 mt-4 max-w-[12ch]">
          {home.hero.title}
        </h1>
        <p className="texto-grande mt-6 max-w-[34rem] text-ardosia">{home.hero.text}</p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <WaLink href={whatsappLink()} principal className="btn btn-anil w-full sm:w-auto">
            <WhatsAppIcon />
            {ui.bookWhatsapp}
          </WaLink>
          <Link to="/tratamentos" className="link-costura hidden text-trama md:inline">
            {ui.seeTreatments}
          </Link>
        </div>
        <p className="mt-4 text-[0.9375rem] text-ardosia">
          <Marked text={fillTemplate(proof.text, { rating: proof.rating, reviews: proof.reviews })} />
        </p>

        <DoctorLine className="mt-8 md:hidden" />
      </div>

      <div className="relative md:col-span-7">
        <Picture
          photo={home.hero.photo}
          sizes={lcpSizes.home}
          widths={widthSets.hero}
          priority
          className="block aspect-[4/5] md:absolute md:inset-0 md:aspect-auto"
        />
        <div className="absolute bottom-16 left-8 hidden max-w-[22rem] items-center gap-4 bg-algodao p-5 pr-7 md:flex">
          <Picture photo={responsible.photo} sizes="64px" widths={widthSets.small} className="block h-16 w-16 shrink-0 overflow-hidden rounded-full" decorative />
          <p className="text-[0.9375rem] leading-snug">
            <span className="font-medium">
              <Marked text={responsible.name} />
            </span>
            <br />
            {responsible.role}
            <br />
            <span className="text-ardosia">
              <Marked text={responsible.registry} />
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

function Method() {
  return (
    <section aria-labelledby="avesso-titulo" className="bg-anil text-algodao">
      <div className="wrap py-20 md:py-28">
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
          <Link to="/avaliacao" className="link-costura text-algodao">
            {home.method.link}
          </Link>
        </p>
      </div>
    </section>
  );
}

function Testimonials() {
  const [first, ...rest] = testimonials.items;
  return (
    <section aria-labelledby="depoimentos-titulo" className="bg-algodao">
      <div className="wrap grid gap-12 py-20 md:grid-cols-12 md:py-24">
        {/* O rótulo fica na mesma coluna da citação, logo acima dela */}
        <h2 id="depoimentos-titulo" className="rotulo font-sans tracking-normal md:col-span-9 md:col-start-2">
          {home.testimonials.title}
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
    <section aria-labelledby="espaco-titulo" className="wrap py-20 md:py-28">
      <div className="grid gap-10 md:grid-cols-12 md:gap-12">
        <Picture photo={photos.banqueta} sizes="(min-width: 768px) 45vw, 100vw" widths={widthSets.large} className="block aspect-[4/5] md:col-span-6 md:row-span-2" />
        <div className="md:col-span-5 md:col-start-8 md:pt-10">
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
      <CareSelector />
      <Method />
      <section aria-label={home.doctor.title} className="wrap py-20 md:py-28">
        <Doctor title={home.doctor.title} link={{ to: "/a-clinica", label: home.doctor.link }} />
      </section>
      <Testimonials />
      <Space />
      <Closing title={home.contact.title} text={home.contact.text} />
    </>
  );
}
