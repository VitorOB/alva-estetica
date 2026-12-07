/** Um texto está preenchido quando não está vazio e não é só um [marcador]. */
export function isFilled(value: string | undefined | null): value is string {
  if (!value) return false;
  return value.replace(/\[[^\]]*\]/g, "").replace(/[\s|,.;:-]/g, "").length > 0;
}

/** Troca {chaves} de um modelo de texto pelos valores. */
export function fillTemplate(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}

/** Separa um texto em pedaços comuns e [marcadores], para destacar o que falta trocar. */
export function splitMarkers(text: string): { text: string; marker: boolean }[] {
  return text
    .split(/(\[[^\]]+\])/g)
    .filter(Boolean)
    .map((part) => ({ text: part, marker: /^\[[^\]]+\]$/.test(part) }));
}
