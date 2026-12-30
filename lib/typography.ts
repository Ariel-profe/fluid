/**
 * Cuidado tipográfico del HTML, en dev y en build: una norma o una medida no
 * se separa de su número ("API 609", "10 bar") y los códigos cortos con guion
 * no se parten ("GPM-700", "metal-metal"). Los atributos no se tocan.
 */
const TOKENS =
  /<!--[\s\S]*?-->|<(script|style|svg|title|textarea|option)\b[\s\S]*?<\/\1>|<(?:"[^"]*"|'[^']*'|[^'">])+>|[^<]+/gi;
const NORM =
  /\b(API|ISO|IP|DN|NPS|PN|EN|BS|SIL|ASME|ANSI|ASTM|IRAM|MSS|AWWA|Serie|Series|[Cc]lase) (?=[A-Z]{0,2}[\d½¼¾])/g;
const UNIT =
  /(\d) (?=(?:mm|cm|m|km|bar|mbar|psi|kg|kW|kV|W|V|A|Hz|GHz|mA|años|vías|piezas|[°º]C)(?![\p{L}\d]))/gu;
const HYPHENATED =
  /(?<![\p{L}\d&;#])(?=[^\s]{3,14}(?:[\s.,;:)]|$))[\p{L}\d+®]+(?:-[\p{L}\d+®]+)+/gu;
const TEXT_TAG = /^<(?:p|h[1-4]|dd|td)\b/i;

export function tidyHtml(html: string): string {
  let inText = false;
  return html.replace(TOKENS, token => {
    if (token.startsWith('<')) {
      inText = TEXT_TAG.test(token);
      return token;
    }
    const text = token.replace(NORM, '$1\u00a0').replace(UNIT, '$1\u00a0');
    return inText
      ? text.replace(HYPHENATED, '<span class="whitespace-nowrap">$&</span>')
      : text;
  });
}
