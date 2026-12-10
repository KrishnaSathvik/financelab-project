const SCALE: Record<string, number> = { k: 1e3, m: 1e6 };

/**
 * Accept decimal numbers and correctly grouped US thousands, plus the
 * decoration people commonly paste: a leading "$", a trailing "%" and a
 * "k"/"m" shorthand ("1.5k" → 1500). Never strips arbitrary text.
 */
export function parseNumberInput(raw: string): number | null {
  let text = raw.trim().replace(/^([+-]?)\s*\$\s*/, "$1").replace(/\s*%$/, "");
  let scale = 1;
  const suffix = /([kKmM])$/.exec(text);
  if (suffix) {
    scale = SCALE[suffix[1].toLowerCase()];
    text = text.slice(0, -1).trim();
  }
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+|\d{1,3}(?:,\d{3})+(?:\.\d*)?)$/.test(text)) return null;
  const value = Number(text.replaceAll(",", "")) * scale;
  return Number.isFinite(value) ? value : null;
}
