import { describe, expect, it } from "vitest";
import { contentRepository } from "./content";

const topicsByDiscipline = Map.groupBy(
  await contentRepository.listTopics(),
  ({ disciplineSlug }) => disciplineSlug,
);

// Generous: other test files compete for the processor.
describe("published content", { timeout: 60_000 }, () => {
  it("matches the weekly load per semester of the official flowchart", async () => {
    const curriculum = await contentRepository.getCurriculum();

    const hours = curriculum.semesters.map((semester) =>
      curriculum
        .inSemester(semester)
        .reduce((total, discipline) => total + discipline.hours, 0),
    );

    expect(hours).toEqual([417, 417, 517, 417, 435, 335, 468, 334]);
  });

  it.each([...topicsByDiscipline])(
    "is valid and renders in %s",
    async (discipline, topics) => {
      for (const { slug } of topics) {
        await expect(
          contentRepository.findTopic(discipline, slug),
        ).resolves.toBeDefined();
      }
    },
  );
});
