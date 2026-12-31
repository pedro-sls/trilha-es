import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { loadPyodide } from "pyodide";
import { beforeAll, describe, expect, it } from "vitest";
import { parse } from "yaml";
import type { CodeExercise } from "@/domain/topic";
import { createPythonRunner, type RunPython } from "@/infrastructure/python/harness";

const TOPICS = fileURLToPath(new URL("../../content/topics", import.meta.url));

const exercises = (existsSync(TOPICS) ? readdirSync(TOPICS, { recursive: true }) : [])
  .map((entry) => join(TOPICS, String(entry)))
  .filter((path) => path.endsWith("exercises.yaml"))
  .flatMap((path) => {
    const { code } = parse(readFileSync(path, "utf8")) as { code: CodeExercise[] };
    const topic = relative(TOPICS, join(path, "..")).replaceAll("\\", "/");
    return code.map((exercise) => ({ label: `${topic}#${exercise.id}`, exercise }));
  });

let run: RunPython;

beforeAll(async () => {
  run = createPythonRunner(await loadPyodide());
}, 60_000);

describe("code exercises", () => {
  it("exist", () => {
    expect(exercises.length).toBeGreaterThan(0);
  });

  describe.each(exercises)("$label", ({ exercise }) => {
    it("is solved by its solution", () => {
      const { results } = run(exercise.solution, exercise.tests);

      expect(results.filter((result) => !result.passed)).toEqual([]);
    });

    it("is not solved by its starter code", () => {
      const { results } = run(exercise.starterCode, exercise.tests);

      expect(results.some((result) => !result.passed)).toBe(true);
    });
  });
});
