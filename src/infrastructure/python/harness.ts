import type { PyodideAPI } from "pyodide";
import type { CodeRunReport, TestResult } from "@/application/ports";
import type { CodeTest } from "@/domain/topic";
import { HARNESS_SOURCE } from "./harness-source";

interface Execution {
  readonly output: string;
  readonly error: string | null;
  readonly failure: string | null;
}

export type RunPython = (source: string, tests: readonly CodeTest[]) => CodeRunReport;

/** Ignores trailing spaces on each line and trailing blank lines. */
function normalize(text: string): string {
  return text
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+$/gm, "")
    .replace(/\n+$/, "");
}

function outputMismatch(expected: string, actual: string): string {
  return `Saída esperada:\n${expected}\n\nSua saída:\n${actual || "(nada)"}`;
}

function judge(test: CodeTest, execution: Execution): TestResult {
  const { name } = test;
  const problem = execution.error ?? execution.failure;
  if (problem !== null) return { name, passed: false, message: problem };
  if (test.kind === "assertion") return { name, passed: true };
  const expected = normalize(test.expectedOutput);
  const actual = normalize(execution.output);
  if (actual === expected) return { name, passed: true };
  return { name, passed: false, message: outputMismatch(expected, actual) };
}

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

  return (source, tests) => {
    const executions = tests.length
      ? tests.map((test) => runOnce(source, test))
      : [runOnce(source)];
    // The run the student most needs to see: the first that broke, if any did.
    const shown = executions.find((item) => item.error !== null) ?? executions[0];
    return {
      output: shown.output,
      ...(shown.error !== null && { error: shown.error }),
      results: tests.map((test, index) => judge(test, executions[index])),
    };
  };
}
