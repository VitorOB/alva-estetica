import { responsible } from "../content/siteConfig";
import { widthSets } from "../lib/images";
import { Marked } from "./Marked";
import { Picture } from "./Picture";
import { PillLink } from "./PillLink";

interface DoctorProps {
  title: string;
  link?: { to: string; label: string };
  /** Mostra também a formação (página A clínica) */
  withBio?: boolean;
  headingLevel?: "h2" | "h3";
  /** Numeração da seção (página inicial): substitui o rótulo visível; o título fica para leitor de tela */
  mark?: string;
}

/** Responsável técnica: retrato grande com o texto sobreposto. */
export function Doctor({ title, link, withBio = false, headingLevel = "h2", mark }: DoctorProps) {
  const Heading = headingLevel;
  return (
    <div className="grid items-end md:grid-cols-12">
      <div className="md:col-span-5 md:col-start-1 md:row-start-1">
        <Picture photo={responsible.photo} sizes="(min-width: 768px) 40vw, 100vw" widths={widthSets.large} className="block aspect-[4/5]" />
      </div>
      <div className="relative -mt-16 ml-6 bg-algodao p-6 md:col-span-7 md:col-start-5 md:row-start-1 md:mt-0 md:mb-16 md:ml-0 md:p-12">
        {mark ? (
          <Heading className="marca-secao">
            <span aria-hidden="true">{mark}</span>
            <span className="sr-only">{title}</span>
          </Heading>
        ) : (
          <Heading className="rotulo font-sans tracking-normal">{title}</Heading>
        )}
        <blockquote className="mt-4">
          <p className="font-display text-[1.5rem] leading-snug tracking-[-0.01em] md:text-[2rem]">{responsible.quote}</p>
        </blockquote>
        <p className="mt-6 font-medium">
          <Marked text={responsible.name} />
        </p>
        <p className="text-ardosia">
          {responsible.role}, <span className="whitespace-nowrap"><Marked text={responsible.registry} /></span>
        </p>
        {withBio && (
          <div className="mt-6 space-y-3 text-ardosia">
            {responsible.bio.map((p) => (
              <p key={p}>
                <Marked text={p} />
              </p>
            ))}
          </div>
        )}
        {link && (
          <p className="mt-8">
            <PillLink to={link.to}>{link.label}</PillLink>
          </p>
        )}
      </div>
    </div>
  );
}
