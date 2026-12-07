import { pages, photos } from "../content/siteConfig";
import { Closing } from "../components/Closing";
import { Doctor } from "../components/Doctor";
import { Picture } from "../components/Picture";
import { widthSets } from "../lib/images";

const copy = pages.clinic;

export default function Clinica() {
  return (
    <>
      <section aria-labelledby="clinica-titulo" className="wrap pt-10 pb-16 md:pt-16 md:pb-20">
        <h1 id="clinica-titulo" className="titulo-1">
          {copy.title}
        </h1>
        <p className="texto-grande medida mt-6 text-ardosia">{copy.intro}</p>
      </section>

      <section aria-label={copy.doctorTitle} className="wrap pb-20 md:pb-28">
        <Doctor title={copy.doctorTitle} withBio />
      </section>

      <section aria-labelledby="abordagem" className="bg-anil text-algodao">
        <div className="wrap grid gap-10 py-20 md:grid-cols-12 md:py-28">
          <h2 id="abordagem" className="titulo-2 md:col-span-4">
            {copy.approachTitle}
          </h2>
          <div className="texto-grande space-y-6 text-lavado md:col-span-7 md:col-start-6">
            {copy.approach.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="estrutura" className="wrap grid gap-12 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-5">
          <h2 id="estrutura" className="titulo-2">
            {copy.spaceTitle}
          </h2>
          <dl className="mt-10 border-t border-crua">
            {copy.space.map((item) => (
              <div key={item.title} className="border-b border-crua py-6">
                <dt className="titulo-3">{item.title}</dt>
                <dd className="mt-2 text-ardosia">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="grid grid-cols-5 gap-4 md:col-span-6 md:col-start-7">
          <Picture photo={photos.banqueta} sizes="(min-width: 768px) 30vw, 60vw" widths={widthSets.medium} className="col-span-3 block aspect-[3/4]" />
          <Picture photo={photos.tecido} sizes="(min-width: 768px) 20vw, 40vw" widths={widthSets.small} className="col-span-2 mt-24 block aspect-[3/4]" />
        </div>
      </section>

      <Closing title={pages.home.contact.title} text={pages.home.contact.text} />
    </>
  );
}
