import type { PyodideAPI } from "pyodide";
import type { CodeRunReport } from "@/application/ports";
import type { CodeTest } from "@/domain/topic";
import { buildReport, type Execution } from "../report";
import { HARNESS_SOURCE } from "./harness-source";

export type RunPython = (source: string, tests: readonly CodeTest[]) => CodeRunReport;

export function createPythonRunner(pyodide: PyodideAPI): RunPython {
  // Anything that bypasses `sys.stdout` must not reach the browser console.
  pyodide.setStdout({ batched: () => undefined });
  pyodide.setStderr({ batched: () => undefined });
  const namespace = pyodide.toPy({});
  pyodide.runPython(HARNESS_SOURCE, { globals: namespace });
  const execute = namespace.get("execute");

  const runOnce = (source: string, test?: CodeTest): Execution => {
    const stdin = pyodide.toPy(test?.stdin ?? []);
    const assertion = test?.kind === "assertion" ? test.code : undefined;
    try {
      return JSON.parse(execute(source, stdin, assertion)) as Execution;
    } finally {
      stdin.destroy();
    }
  };

  return (source, tests) =>
    buildReport(
      tests,
      tests.length ? tests.map((test) => runOnce(source, test)) : [runOnce(source)],
    );
}
