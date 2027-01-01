import { loadPyodide } from "pyodide";
import { beforeAll } from "vitest";
import {
  createPythonRunner,
  type RunPython,
} from "@/infrastructure/code-runners/python/harness";
import { publishedExercises } from "./exercises";
import { describeSolutions } from "./solutions";

/** Python is the slowest runtime, so its exercises are split across files. */
export const PYTHON_SHARDS = 3;

export function describePythonShard(index: number): void {
  let run: RunPython;

  beforeAll(async () => {
    run = createPythonRunner(await loadPyodide());
  }, 120_000);

  describeSolutions(
    `Python exercises ${index + 1}/${PYTHON_SHARDS}`,
    publishedExercises("python", { index, total: PYTHON_SHARDS }),
    (source, exercise) => run(source, exercise.tests),
  );
}
