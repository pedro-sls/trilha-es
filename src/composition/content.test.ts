import { describe, expect, it } from "vitest";
import { contentRepository } from "./content";

// The first test to run parses the whole content folder, slow on a busy machine.
describe("published content", { timeout: 30_000 }, () => {
  it("matches the weekly load per semester of the official flowchart", async () => {
    const curriculum = await contentRepository.getCurriculum();

    const hours = curriculum.semesters.map((semester) =>
      curriculum
        .inSemester(semester)
        .reduce((total, discipline) => total + discipline.hours, 0),
    );

    expect(hours).toEqual([417, 417, 517, 417, 435, 335, 468, 334]);
  });

  it("is valid and every topic renders", async () => {
    for (const { disciplineSlug, slug } of await contentRepository.listTopics()) {
      await expect(
        contentRepository.findTopic(disciplineSlug, slug),
      ).resolves.toBeDefined();
    }
  });
});
