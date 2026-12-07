import { business, whatsappMessages } from "../content/siteConfig";
import { fillTemplate } from "./text";

/** Link wa.me com a mensagem codificada. */
export function whatsappLink(message: string = whatsappMessages.general): string {
  const digits = business.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Mensagem pronta para agendar a avaliação de um tratamento. */
export function treatmentLink(treatmentName: string): string {
  return whatsappLink(fillTemplate(whatsappMessages.treatment, { tratamento: treatmentName.toLowerCase() }));
}
