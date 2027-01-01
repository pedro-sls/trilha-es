/** The tree KaTeX builds before writing markup. Text nodes have only `text`. */
export interface MathNode {
  readonly type?: string;
  readonly text?: string;
  readonly attributes?: Record<string, string>;
  children?: MathNode[];
  toMarkup(): string;
}

/*
 * KaTeX counts on MathML features that Chrome and Safari left out (MathML Core):
 * letter styles through `mathvariant` and the space around function names.
 */
export function adaptToBrowsers(node: MathNode): void {
  if (!node.children) return;
  node.children.forEach(adaptToBrowsers);
  // Fragments write no tag of their own, so they would only hide neighbours.
  node.children = spaceFunctionNames(
    node.children.flatMap((child) => (isFragment(child) ? child.children! : [child])),
  );
  writeStyledCharacters(node);
  writeStretchyBars(node);
}

function isFragment(node: MathNode): boolean {
  return node.type === undefined && node.children !== undefined;
}

/** Browsers only stretch the keyboard bar and the double vertical line. */
const STRETCHY_BARS: Record<string, string> = { "∣": "|", "∥": "‖" };

function writeStretchyBars(node: MathNode): void {
  const bar = node.attributes?.fence === "true" && STRETCHY_BARS[textOf(node)];
  if (bar) node.children = [textNode(bar)];
}

/** First code point of each run, plus the letters Unicode had encoded before. */
const ALPHABETS: Record<
  string,
  { A: number; a: number; zero?: number; others?: Record<string, string> }
> = {
  "double-struck": {
    A: 0x1d538,
    a: 0x1d552,
    zero: 0x1d7d8,
    others: { C: "ℂ", H: "ℍ", N: "ℕ", P: "ℙ", Q: "ℚ", R: "ℝ", Z: "ℤ" },
  },
  script: {
    A: 0x1d49c,
    a: 0x1d4b6,
    others: {
      B: "ℬ",
      E: "ℰ",
      F: "ℱ",
      H: "ℋ",
      I: "ℐ",
      L: "ℒ",
      M: "ℳ",
      R: "ℛ",
      e: "ℯ",
      g: "ℊ",
      o: "ℴ",
    },
  },
  bold: { A: 0x1d400, a: 0x1d41a, zero: 0x1d7ce },
};

function writeStyledCharacters(node: MathNode): void {
  const variant = node.attributes?.mathvariant;
  if (!variant || variant === "normal") return;

  const text = Array.from(textOf(node), (char) => styled(variant, char)).join("");
  node.children = [textNode(text)];
  delete node.attributes!.mathvariant;
}

function styled(variant: string, char: string): string {
  const alphabet = ALPHABETS[variant];
  if (alphabet) {
    if (/\s/.test(char)) return char;
    const other = alphabet.others?.[char];
    if (other) return other;
    const offset = (from: string) => char.charCodeAt(0) - from.charCodeAt(0);
    if (/[A-Z]/.test(char)) return String.fromCodePoint(alphabet.A + offset("A"));
    if (/[a-z]/.test(char)) return String.fromCodePoint(alphabet.a + offset("a"));
    if (/[0-9]/.test(char) && alphabet.zero) {
      return String.fromCodePoint(alphabet.zero + offset("0"));
    }
  }
  throw new Error(`os navegadores não exibem o estilo "${variant}" em "${char}"`);
}

/** The invisible operator that KaTeX puts after a function name. */
const APPLY = "\u2061";
const SCRIPTS = ["msub", "msup", "msubsup", "munder", "mover", "munderover"];
const OPENERS = ["(", "[", "{", "⟨"];
/** Operators after which TeX still separates a function name. */
const ENDS_TERM = [")", "]", "}", "⟩", "!", "∫", "∑", "∏"];

/** Adds TeX's thin space: "2 sen x" instead of "2senx", but "cos(x)". */
function spaceFunctionNames(nodes: readonly MathNode[]): MathNode[] {
  const spaced: MathNode[] = [];
  for (let index = 0; index < nodes.length; index++) {
    const length = functionLength(nodes, index);
    if (!length) {
      spaced.push(nodes[index]);
      continue;
    }
    if (needsSpaceBefore(spaced.at(-1))) spaced.push(thinSpace());
    spaced.push(...nodes.slice(index, index + length));
    index += length - 1;
    if (needsSpaceAfter(nodes[index + 1])) spaced.push(thinSpace());
  }
  return spaced;
}

/** How many nodes, from `index`, make up a function name such as sin or log₂. */
function functionLength(nodes: readonly MathNode[], index: number): number {
  const node = nodes[index];
  if (node.type === "mi" && isApply(nodes[index + 1])) return 2;
  const isScripted = SCRIPTS.includes(node.type ?? "");
  return isScripted && isApply(node.children?.[0]?.children?.at(-1)) ? 1 : 0;
}

function isApply(node: MathNode | undefined): boolean {
  return node?.type === "mo" && textOf(node) === APPLY;
}

function needsSpaceBefore(previous: MathNode | undefined): boolean {
  if (!previous || isSpace(previous)) return false;
  return previous.type !== "mo" || ENDS_TERM.includes(textOf(previous));
}

function needsSpaceAfter(next: MathNode | undefined): boolean {
  if (!next || isSpace(next) || next.type === "mo") return false;
  // `\left(` comes as a row that starts with the parenthesis.
  const first = next.type === "mrow" ? next.children?.[0] : undefined;
  return !(first?.type === "mo" && OPENERS.includes(textOf(first)));
}

function isSpace(node: MathNode): boolean {
  // Spaces written by the author have no type, only markup (U+2063 marks negative ones).
  return /^<(mspace\b|mtext>[\s\u2063]*<\/mtext>)/.test(node.toMarkup());
}

/** Only for characters that need no escaping. */
function textNode(text: string): MathNode {
  return { text, toMarkup: () => text };
}

function textOf(node: MathNode): string {
  return node.text ?? node.children?.map(textOf).join("") ?? "";
}

function thinSpace(): MathNode {
  return { type: "mspace", toMarkup: () => '<mspace width="0.1667em"></mspace>' };
}
