import { useId, useState, type FormEvent } from "react";
import { form, treatments, ui, whatsappMessages } from "../content/siteConfig";
import { fillTemplate } from "../lib/text";
import { whatsappLink } from "../lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

interface LeadFormProps {
  /** Tratamento já escolhido (ex.: vindo de uma página de tratamento) */
  defaultTreatment?: string;
  tone?: "claro" | "anil";
}

/**
 * Formulário curto que monta a mensagem e abre o WhatsApp. Nada é enviado a servidor
 * nem guardado: os dados vão só na mensagem que a pessoa decide enviar.
 */
/** Nome válido: letras de qualquer idioma (com acentos), espaços, apóstrofo, hífen e ponto; pelo menos 2 letras. */
const validName = (value: string) => /^[\p{L}\s'’.-]+$/u.test(value) && (value.match(/\p{L}/gu)?.length ?? 0) >= 2;

export function LeadForm({ defaultTreatment = "", tone = "claro" }: LeadFormProps) {
  const id = useId();
  const [name, setName] = useState("");
  const [treatment, setTreatment] = useState(defaultTreatment);
  const [time, setTime] = useState(form.times[0]);
  const [error, setError] = useState<string | null>(null);
  const [sentHref, setSentHref] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const clean = name.trim();
    const problem = !clean ? form.nameError : !validName(clean) ? form.nameInvalid : null;
    if (problem) {
      setError(problem);
      document.getElementById(`${id}-nome`)?.focus();
      return;
    }
    const message = fillTemplate(treatment ? whatsappMessages.form : whatsappMessages.formUnsure, {
      nome: clean,
      tratamento: treatment.toLowerCase(),
      horario: time.toLowerCase(),
    });
    const href = whatsappLink(message);
    setSentHref(href);
    window.open(href, "_blank", "noopener,noreferrer");
  };

  const labelClass = "block text-[0.9375rem] font-medium";
  const surface = tone === "anil" ? "bg-algodao text-anil" : "bg-algodao text-anil border border-crua";

  return (
    <form onSubmit={onSubmit} noValidate data-zona-contato className={`${surface} p-6 md:p-10`}>
      <div className="space-y-6">
        <div>
          <label htmlFor={`${id}-nome`} className={labelClass}>
            {form.name}
          </label>
          <input
            id={`${id}-nome`}
            name="nome"
            type="text"
            autoComplete="name"
            enterKeyHint="next"
            placeholder={form.namePlaceholder}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error && validName(e.target.value.trim())) setError(null);
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-erro` : undefined}
            className="campo mt-2 placeholder:text-ardosia"
          />
          {error && (
            <p id={`${id}-erro`} role="alert" className="mt-2 text-[0.9375rem] text-[#9b2c2c]">
              {error}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${id}-tratamento`} className={labelClass}>
            {form.treatment}
          </label>
          <select id={`${id}-tratamento`} name="tratamento" value={treatment} onChange={(e) => setTreatment(e.target.value)} className="campo mt-2 appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231c2541' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }}>
            <option value="">{form.treatmentUnsure}</option>
            {treatments.map((t) => (
              <option key={t.slug} value={t.name}>
                {t.name}
              </option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className={labelClass}>{form.time}</legend>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {form.times.map((option) => (
              <label key={option} className="relative flex min-h-12 cursor-pointer items-center justify-center border border-ardosia px-2 text-center text-[0.9375rem] transition-colors duration-200 has-[:checked]:border-anil has-[:checked]:bg-anil has-[:checked]:text-algodao has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-trama">
                <input type="radio" name="horario" value={option} checked={time === option} onChange={() => setTime(option)} className="sr-only" />
                {option}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <button type="submit" className="btn btn-anil mt-8 w-full">
        <WhatsAppIcon />
        {form.submit}
      </button>
      <p role="status" className="mt-4 text-[0.9375rem]">
        {sentHref && (
          <>
            {form.sent}{" "}
            <a href={sentHref} target="_blank" rel="noopener noreferrer" className="link-costura text-trama">
              {form.sentRetry}
              <span className="sr-only"> {ui.newTab}</span>
            </a>
          </>
        )}
      </p>
      <p className="mt-2 text-sm text-ardosia">{form.privacy}</p>
    </form>
  );
}
