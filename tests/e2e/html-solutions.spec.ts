import { expect, test } from "@playwright/test";
import { publishedExercises } from "../support/exercises";
import { openRunners, run } from "./sandbox";

// One test per topic folder, so that workers can share the work.
const byTopic = Map.groupBy(
  publishedExercises("html"),
  ({ label }) => label.split("#")[0],
);

for (const [topic, exercises] of byTopic) {
  test(`HTML exercises of ${topic}`, async ({ page }) => {
    test.slow();
    await openRunners(page);
    for (const { label, exercise } of exercises) {
      const solved = await run(page, "html", exercise.solution, exercise.tests);
      const started = await run(page, "html", exercise.starterCode, exercise.tests);
      const failures = solved.results.filter((result) => !result.passed);

      expect.soft(failures, `solution of ${label}`).toEqual([]);
      expect
        .soft(
          started.results.every((result) => result.passed),
          `starter of ${label}`,
        )
        .toBe(false);
    }
  });
}
