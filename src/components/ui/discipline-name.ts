/** Keeps a trailing numeral, as in "Cálculo I", on the same line as its word. */
export function keepNumeralsTogether(name: string): string {
  return name.replace(/ (?=(?:[IVX]+|\d+)$)/, "\u00a0");
}
