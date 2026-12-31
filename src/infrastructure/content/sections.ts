import type { Heading, Root, RootContent } from "mdast";
import { toString } from "mdast-util-to-string";
import { ContentError } from "./content-error";

const TITLES = ["Explicação", "Erros comuns", "No dia a dia das empresas"] as const;

export interface Sections {
  readonly explanation: Root;
  readonly commonMistakes: Root;
  readonly industryUse: Root;
}

export function splitSections(file: string, tree: Root): Sections {
  const starts = tree.children.flatMap((node, index) =>
    isSectionHeading(node) ? [index] : [],
  );
  assertHeadings(file, tree, starts);

  // Link and footnote definitions may be used from any section.
  const definitions = tree.children.filter(isDefinition);
  const [explanation, commonMistakes, industryUse] = starts.map((start, position) => {
    const body = tree.children.slice(start + 1, starts[position + 1]);
    if (body.every(isDefinition)) {
      throw new ContentError(file, TITLES[position], "a seção está vazia");
    }
    const children = [...new Set([...body, ...definitions])];
    return { type: "root", children } satisfies Root;
  });

  return { explanation, commonMistakes, industryUse };
}

function isDefinition(node: RootContent): boolean {
  return node.type === "definition" || node.type === "footnoteDefinition";
}

function isSectionHeading(node: RootContent): node is Heading {
  return node.type === "heading" && node.depth <= 2;
}

function assertHeadings(file: string, tree: Root, starts: readonly number[]): void {
  const found = starts.map((index) => {
    const heading = tree.children[index] as Heading;
    return `${"#".repeat(heading.depth)} ${toString(heading)}`;
  });
  const expected = TITLES.map((title) => `## ${title}`);
  if (found.join("\n") !== expected.join("\n") || starts[0] !== 0) {
    throw new ContentError(
      file,
      "seções",
      `o texto deve ter, nesta ordem e sem nada antes: ${expected.join(", ")}`,
    );
  }
}
