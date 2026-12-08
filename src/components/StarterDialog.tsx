import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { categories, form, starter, ui, whatsappMessages } from "../content/siteConfig";
import { fillTemplate } from "../lib/text";
import { whatsappLink } from "../lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

const EVENTO = "alva:comecar";
const DUVIDA = "duvida";

/** Link "Não sabe por onde começar?": abre a janela de escolha. */
export function StarterTrigger({ className = "" }: { className?: string }) {
  return (
    <button type="button" aria-haspopup="dialog" onClick={() => window.dispatchEvent(new Event(EVENTO))} className={`min-h-11 text-left ${className}`}>
      {starter.trigger}
    </button>
  );
}

/**
 * Janela "Por onde quer começar?" (<dialog> nativo, uma só no layout).
 * Escolhas em blocos: as categorias e "Ainda estou em dúvida". Ao continuar, monta a mensagem
 * e abre o WhatsApp em nova aba. Esc e o fundo fecham; o foco volta para quem abriu.
 */
export function StarterDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const origem = useRef<HTMLElement | null>(null);
  const id = useId();
  const [escolha, setEscolha] = useState<string | null>(null);
  const [erro, setErro] = useState(false);
  const [enviado, setEnviado] = useState<string | null>(null);

  useEffect(() => {
    const abrir = () => {
      origem.current = document.activeElement as HTMLElement | null;
      setErro(false);
      setEnviado(null);
      ref.current?.showModal();
    };
    window.addEventListener(EVENTO, abrir);
    return () => window.removeEventListener(EVENTO, abrir);
  }, []);

  const fechar = () => ref.current?.close();

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!escolha) {
      setErro(true);
      return;
    }
    const categoria = categories.find((c) => c.id === escolha);
    const mensagem = categoria ? fillTemplate(whatsappMessages.starter, { categoria: categoria.phrase }) : whatsappMessages.starterUnsure;
    const href = whatsappLink(mensagem);
    setEnviado(href);
    window.open(href, "_blank", "noopener,noreferrer");
  };

  const opcoes = [...categories.map((c) => ({ value: c.id, label: c.label, hint: c.intro })), { value: DUVIDA, label: starter.unsure, hint: starter.unsureHint }];

  return (
    <dialog
      ref={ref}
      aria-labelledby={`${id}-titulo`}
      aria-describedby={`${id}-texto`}
      className="comecar"
      onClick={(e) => {
        if (e.target === e.currentTarget) fechar();
      }}
      onClose={() => origem.current?.focus()}
    >
      <form onSubmit={onSubmit} noValidate className="comecar-corpo">
        <div className="flex items-start justify-between gap-6">
          <h2 id={`${id}-titulo`} className="titulo-2 !text-[clamp(1.75rem,1.5rem+1vw,2.25rem)]">
            {starter.title}
          </h2>
          <button type="button" onClick={fechar} className="btn -mt-1 -mr-3 !min-h-11 !px-3" aria-label={starter.close}>
            <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <p id={`${id}-texto`} className="mt-3 text-ardosia">
          {starter.text}
        </p>

        <fieldset className="mt-6" aria-describedby={erro ? `${id}-erro` : undefined}>
          <legend className="sr-only">{starter.legend}</legend>
          <div className="grid grid-cols-2 gap-2.5">
            {opcoes.map((o) => (
              <label key={o.value} className={`escolha ${o.value === DUVIDA ? "col-span-2" : ""}`}>
                <input
                  type="radio"
                  name={`${id}-opcao`}
                  value={o.value}
                  checked={escolha === o.value}
                  onChange={() => {
                    setEscolha(o.value);
                    setErro(false);
                  }}
                  className="sr-only"
                />
                <span className="escolha-nome">{o.label}</span>
                <span className="escolha-dica">{o.hint}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {erro && (
          <p id={`${id}-erro`} role="alert" className="mt-3 text-[0.9375rem] font-medium text-anil">
            {starter.required}
          </p>
        )}

        <button type="submit" className="btn btn-anil mt-6 w-full">
          <WhatsAppIcon />
          {starter.submit}
          <span className="sr-only"> {ui.newTab}</span>
        </button>
        <p className="mt-3 text-sm text-ardosia">{form.privacy}</p>
        {enviado && (
          <p role="status" className="mt-3 text-[0.9375rem]">
            {form.sent}{" "}
            <a href={enviado} target="_blank" rel="noopener noreferrer" className="link-costura text-trama">
              {form.sentRetry}
              <span className="sr-only"> {ui.newTab}</span>
            </a>
          </p>
        )}
      </form>
    </dialog>
  );
}
