import { responsible } from "../content/siteConfig";
import { widthSets } from "../lib/images";
import { Marked } from "./Marked";
import { Picture } from "./Picture";

/** Linha curta "quem cuida de você": retrato, nome, especialidade e registro no conselho. */
export function DoctorLine({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 border-t border-crua pt-6 ${className}`}>
      <Picture photo={responsible.photo} sizes="48px" widths={widthSets.small} className="block h-12 w-12 shrink-0 overflow-hidden rounded-full" decorative />
      <p className="text-[0.9375rem] leading-snug">
        <Marked text={responsible.name} />, {responsible.role.toLowerCase()}
        <br />
        <span className="whitespace-nowrap text-ardosia">
          <Marked text={responsible.registry} />
        </span>
      </p>
    </div>
  );
}
