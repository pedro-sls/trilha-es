import { describe, expect, it } from "vitest";
import type { CodeRunReport } from "@/application/ports";
import type { CodeExercise } from "@/domain/topic";
import type { PublishedExercise } from "./exercises";

type Run = (
  source: string,
  exercise: CodeExercise,
) => CodeRunReport | Promise<CodeRunReport>;

/** Every solution passes its tests and no starter code already does. */
export function describeSolutions(
  title: string,
  exercises: readonly PublishedExercise[],
  run: Run,
): void {
  describe(title, () => {
    // Otherwise a broken search for the content files would pass unnoticed.
    it("finds published exercises", () => {
      expect(exercises.length).toBeGreaterThan(0);
    });

    describe.each(exercises)("$label", ({ exercise }) => {
      // Generous: many files compete for the processor.
      it("is solved by its solution", { timeout: 30_000 }, async () => {
        const { results } = await run(exercise.solution, exercise);

        expect(results.filter((result) => !result.passed)).toEqual([]);
      });

      it("is not solved by its starter code", { timeout: 30_000 }, async () => {
        const { results } = await run(exercise.starterCode, exercise);

        expect(results.some((result) => !result.passed)).toBe(true);
      });
    });
  });
}
