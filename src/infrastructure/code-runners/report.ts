import type { CodeRunReport, TestResult } from "@/application/ports";
import type { CodeTest } from "@/domain/topic";

/** What one run of the student's program produced, in any language. */
export interface Execution {
  readonly output: string;
  /** The program itself broke. */
  readonly error: string | null;
  /** The program ran, but the test found it wrong. */
  readonly failure: string | null;
}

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

/** `executions` has one entry per test, or a single one when there are none. */
export function buildReport(
  tests: readonly CodeTest[],
  executions: readonly Execution[],
): CodeRunReport {
  // The run the student most needs to see: the first that broke, if any did.
  const shown = executions.find((item) => item.error !== null) ?? executions[0];
  return {
    output: shown.output,
    ...(shown.error !== null && { error: shown.error }),
    results: tests.map((test, index) => judge(test, executions[index])),
  };
}

/** For when the program could not be run to the end. */
export function failureReport(
  tests: readonly CodeTest[],
  error: string,
): CodeRunReport {
  return {
    output: "",
    error,
    results: tests.map(({ name }) => ({ name, passed: false, message: error })),
  };
}

export const RUNNER_ERRORS = {
  timeout: "O código demorou demais e foi interrompido. Há um laço que nunca termina?",
  crash:
    "A execução parou de forma inesperada. Há uma recursão ou uma lista grande demais?",
  cancelled: "Execução cancelada.",
} as const;

export function loadError(runtime: string): string {
  return `Não foi possível carregar o ${runtime}. Verifique sua conexão e tente de novo.`;
}
