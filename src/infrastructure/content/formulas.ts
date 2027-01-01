import katex, { type KatexOptions } from "katex";
import { adaptToBrowsers, type MathNode } from "./mathml-core";

const MAX_EXCERPT = 60;

// Not in the type definitions; renderToString is this call followed by toMarkup.
const { __renderToDomTree: buildTree } = katex as unknown as {
  __renderToDomTree(formula: string, options: KatexOptions): MathNode;
};

export class FormulaError extends Error {
  override readonly name = "FormulaError";

  constructor(formula: string, reason: string) {
    const excerpt = formula.trim().slice(0, MAX_EXCERPT);
    super(`fórmula inválida "${excerpt}": ${reason}`);
  }
}

/**
 * Renders LaTeX as MathML, which browsers draw without styles or fonts of ours.
 * The result is safe HTML: commands that create links or attributes are refused.
 */
export function renderFormula(formula: string, display: boolean): string {
  try {
    const tree = buildTree(formula.trim(), {
      output: "mathml",
      displayMode: display,
      throwOnError: true,
      strict: "error",
      // Without trust KaTeX only paints the command red; failing is clearer.
      trust: ({ command }) => {
        throw new Error(`o comando ${command} não é permitido`);
      },
      maxSize: 20,
    });
    adaptToBrowsers(tree);
    const math = tree.toMarkup();
    return display ? scrollContainer(math) : math;
  } catch (error) {
    throw new FormulaError(
      formula,
      error instanceof Error ? error.message : String(error),
    );
  }
}

/** Lets a wide formula scroll on small screens, also from the keyboard. */
function scrollContainer(math: string): string {
  return `<span class="math-scroll" tabindex="0" role="group" aria-label="Fórmula">${math}</span>`;
}
