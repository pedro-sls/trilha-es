import type { InlineHtml } from "@/domain/topic";
import { FormulaError, renderFormula } from "./formulas";

/** A `code` span or a $$formula$$; everything else is literal text. */
const TOKEN = /(`[^`]+`|\$\$[\s\S]+?\$\$)/;
/** Delimiters on their own lines ask for a display formula. */
const DISPLAY = /^[ \t]*\r?\n[\s\S]*\n[ \t]*$/;

/** Converts the plain text of exercises, the only markup being code and formulas. */
export function renderInline(text: string): InlineHtml {
  return text.split(TOKEN).map(renderPart).join("") as InlineHtml;
}

/** `split` puts the captured tokens at the odd positions. */
function renderPart(part: string, index: number): string {
  if (index % 2 === 0) {
    if (part.includes("$$")) throw new FormulaError(part, "cifrões sem fechamento");
    return escapeHtml(part);
  }
  if (part.startsWith("`")) {
    return `<code class="inline-code">${escapeHtml(part.slice(1, -1))}</code>`;
  }
  const formula = part.slice(2, -2);
  return renderFormula(formula, DISPLAY.test(formula));
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
