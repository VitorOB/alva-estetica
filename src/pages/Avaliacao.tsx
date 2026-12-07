import { pages, ui } from "../content/siteConfig";
import { Closing } from "../components/Closing";
import { WhatsAppIcon } from "../components/Icons";
import { Marked } from "../components/Marked";
import { Picture } from "../components/Picture";
import { Steps } from "../components/Steps";
import { WaLink } from "../components/WaLink";
import { widthSets } from "../lib/images";
import { whatsappLink } from "../lib/whatsapp";

const copy = pages.evaluation;

export default function Avaliacao() {
  return (
    <>
      <section aria-labelledby="avaliacao-titulo" className="wrap grid gap-10 pt-10 pb-16 md:grid-cols-12 md:gap-12 md:pt-16 md:pb-24">
        <div className="md:col-span-6">
          <h1 id="avaliacao-titulo" className="titulo-1">
            {copy.title}
          </h1>
          <p className="texto-grande mt-6 max-w-[34rem] text-ardosia">{copy.intro}</p>
          <WaLink href={whatsappLink()} principal className="btn btn-anil mt-8 w-full sm:w-auto">
            <WhatsAppIcon />
            {ui.bookWhatsapp}
          </WaLink>
        </div>
        <Picture photo={copy.photo} sizes="(min-width: 768px) 35vw, 100vw" widths={widthSets.large} priority className="block aspect-[4/5] md:col-span-4 md:col-start-9" />
      </section>

      <section aria-labelledby="etapas" className="bg-anil text-algodao">
        <div className="wrap py-20 md:py-28">
          <h2 id="etapas" className="titulo-2">
            {copy.stepsTitle}
          </h2>
          <div className="mt-14">
            <Steps />
          </div>
        </div>
      </section>

      <section aria-labelledby="bom-saber" className="wrap grid gap-10 py-20 md:grid-cols-12 md:py-28">
        <h2 id="bom-saber" className="titulo-2 md:col-span-4">
          {copy.detailsTitle}
        </h2>
        <dl className="border-t border-crua md:col-span-7 md:col-start-6">
          {copy.details.map((item) => (
            <div key={item.title} className="grid gap-2 border-b border-crua py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
              <dt className="font-medium">{item.title}</dt>
              <dd className="text-ardosia">
                <Marked text={item.text} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <Closing title={pages.home.contact.title} text={pages.home.contact.text} />
    </>
  );
}
