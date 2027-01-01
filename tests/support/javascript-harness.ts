import { readFileSync } from "node:fs";
import { createContext, Script } from "node:vm";
import type { CodeRunReport } from "@/application/ports";
import type { CodeTest } from "@/domain/topic";
import { buildReport, type Execution } from "@/infrastructure/code-runners/report";

const HARNESS = new Script(
  readFileSync(
    new URL("../../public/sandbox/javascript-harness.js", import.meta.url),
    "utf8",
  ),
);

/**
 * Runs the very file the browser's worker runs, in a fresh context that only has
 * what a worker offers: no DOM, no Node.
 */
function execute(source: string, assertion: string | null): Promise<Execution> {
  return new Promise((resolve) => {
    const self = {
      postMessage: resolve,
      onmessage: null as null | ((event: { data: object }) => void),
    };
    HARNESS.runInContext(createContext({ self, setTimeout, clearTimeout }));
    self.onmessage?.({ data: { source, assertion } });
  });
}

export async function runJavaScript(
  source: string,
  tests: readonly CodeTest[],
): Promise<CodeRunReport> {
  const assertionOf = (test?: CodeTest) =>
    test?.kind === "assertion" ? test.code : null;
  const executions = await Promise.all(
    (tests.length ? tests : [undefined]).map((test) =>
      execute(source, assertionOf(test)),
    ),
  );
  return buildReport(tests, executions);
}
