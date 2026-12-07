import { Link } from "react-router";
import { pages, photos, ui } from "../content/siteConfig";
import { WhatsAppIcon } from "../components/Icons";
import { Picture } from "../components/Picture";
import { WaLink } from "../components/WaLink";
import { widthSets } from "../lib/images";
import { whatsappLink } from "../lib/whatsapp";

const copy = pages.notFound;

export default function NotFound() {
  return (
    <section aria-labelledby="erro-titulo" className="wrap grid gap-10 pt-10 pb-20 md:grid-cols-12 md:pt-16 md:pb-28">
      <div className="md:col-span-6 md:self-center">
        <h1 id="erro-titulo" className="titulo-1">
          {copy.title}
        </h1>
        <p className="texto-grande mt-6 max-w-md text-ardosia">{copy.text}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn btn-anil">
            {copy.home}
          </Link>
          <WaLink href={whatsappLink()} principal className="btn btn-contorno text-anil">
            <WhatsAppIcon />
            {ui.whatsappFloating}
          </WaLink>
        </div>
      </div>
      <Picture photo={photos.tecido} sizes="(min-width: 768px) 35vw, 100vw" widths={widthSets.medium} decorative className="block aspect-[4/5] md:col-span-4 md:col-start-9" />
    </section>
  );
}
