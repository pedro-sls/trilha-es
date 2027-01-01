/**
 * The student's page may share a thread with the site, where a timer cannot
 * interrupt it. So each loop of its scripts is made to check the clock and give
 * up by itself. Loops written in attributes such as `onclick` are not covered.
 */
export const GUARD_CALL = "__trilhaLoop();";

const SCRIPT = /(<script\b[^>]*>)([\s\S]*?)(<\/script\s*>)/gi;
const LOOPS = new Set([
  "ForStatement",
  "ForInStatement",
  "ForOfStatement",
  "WhileStatement",
  "DoWhileStatement",
]);

interface Node {
  readonly type: string;
  readonly start: number;
  readonly end: number;
  readonly body?: Node;
}

type Parse = (code: string) => unknown;

function isNode(value: unknown): value is Node {
  return typeof value === "object" && value !== null && "type" in value;
}

/** Where to insert text so that every loop body starts with the check. */
function insertions(node: Node, found: [number, string][]): [number, string][] {
  if (LOOPS.has(node.type) && node.body) {
    const { type, start, end } = node.body;
    if (type === "BlockStatement") found.push([start + 1, GUARD_CALL]);
    else found.push([start, `{${GUARD_CALL}`], [end, "}"]);
  }
  for (const child of Object.values(node).flat()) {
    if (isNode(child)) insertions(child, found);
  }
  return found;
}

function guardScript(code: string, parse: Parse): string {
  let tree: unknown;
  try {
    tree = parse(code);
  } catch {
    // Left as written, for the browser to report the syntax error.
    return code;
  }
  return insertions(tree as Node, [])
    .sort(([first], [second]) => second - first)
    .reduce((text, [at, added]) => text.slice(0, at) + added + text.slice(at), code);
}

export async function guardLoops(html: string): Promise<string> {
  // Only HTML exercises need a parser, so it is not part of the page's scripts.
  const { parse } = await import("acorn");
  const parseScript: Parse = (code) =>
    parse(code, { ecmaVersion: "latest", sourceType: "script" });
  return html.replace(
    SCRIPT,
    (_match, open: string, code: string, close: string) =>
      open + guardScript(code, parseScript) + close,
  );
}
