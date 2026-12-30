const MAX = 64;
/** Palabras con las que una frase no puede terminar. */
const DANGLING =
  /[\s,;:·/–-]+(?:a|al|bajo|como|con|de|del|desde|el|en|entre|hasta|la|las|los|o|para|por|que|según|sin|sobre|su|sus|un|una|y|e)$/i;

/**
 * Frase corta y completa para las tarjetas, tomada de la misma descripción:
 * corta en un punto, un paréntesis o una coma, nunca a mitad de una idea.
 */
export function cardSummary(description: string, max = MAX): string {
  const text = description.trim().replace(/\s+/g, ' ');
  if (text.length <= max) return text.replace(/\.$/, '');

  const cut = (pattern: RegExp, min: number) => {
    let best = -1;
    for (const match of text.matchAll(pattern)) {
      if (match.index > max) break;
      const open = text.slice(0, match.index);
      if (open.split('(').length !== open.split(')').length) continue;
      if (match.index >= min) best = match.index;
    }
    return best;
  };

  let end = cut(/\.(?=\s)|[;:]\s/g, 14);
  // Solo comas que abren un detalle: cortar una enumeración cambia el sentido
  if (end < 0)
    end = cut(
      /,\s(?=(?:con|para|en|de|sin|según|también|disponible|totalmente)\s)/g,
      18
    );
  if (end < 0) end = cut(/\s(?=(?:con|para|que|sobre|diseñad[oa]s)\s)/g, 18);
  if (end < 0) end = text.lastIndexOf(' ', max);

  let summary = text.slice(0, end).trim();
  summary = summary.replace(/\sdiseñad[oa]s?$/i, '');
  while (DANGLING.test(summary)) summary = summary.replace(DANGLING, '');
  return summary;
}
