import { evaluationSteps, ui } from "../content/siteConfig";

/**
 * As 4 etapas da avaliação, ligadas por um fio.
 * O alinhavo (tracejado) vira costura firme conforme a faixa entra na tela:
 * o "avesso" do cuidado sendo costurado. Só CSS (animation-timeline: view());
 * onde não há suporte, ou com movimento reduzido, a costura já aparece pronta.
 * `compact`: versão curta para a página inicial; a página de avaliação mostra o texto completo.
 */
export function Steps({ compact = false }: { compact?: boolean }) {
  return (
    <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
      <span aria-hidden="true" className="fio-h absolute top-[0.6875rem] right-0 left-0 hidden text-lavado/60 lg:block" />
      <span aria-hidden="true" className="fio-firme-h absolute top-[0.6875rem] right-0 left-0 hidden text-lavado lg:block" />
      <span aria-hidden="true" className="fio-v absolute top-2 bottom-2 left-[0.6875rem] text-lavado/60 lg:hidden" />
      <span aria-hidden="true" className="fio-firme-v absolute top-2 bottom-2 left-[0.6875rem] text-lavado lg:hidden" />
      {evaluationSteps.map((step, i) => (
        <li key={step.title} className="relative pl-12 lg:pl-0">
          <span aria-hidden="true" className="absolute left-0 top-0 grid h-6 w-6 place-items-center rounded-full border border-lavado bg-anil lg:relative">
            <span className="h-1.5 w-1.5 rounded-full bg-lavado" />
          </span>
          <p className="font-display text-lavado lg:mt-6">
            <span className="sr-only">{ui.step} </span>
            {i + 1}
          </p>
          <h3 className="titulo-3 mt-1 text-algodao">{step.title}</h3>
          <p className="mt-3 max-w-[22rem] text-[0.9875rem] leading-relaxed text-lavado">{compact ? step.short : step.text}</p>
        </li>
      ))}
    </ol>
  );
}
