import { describe, expect, it } from "vitest";
import { Curriculum, InvalidCurriculumError, type Discipline } from "./curriculum";

function discipline(code: number, extra: Partial<Discipline> = {}): Discipline {
  return {
    code,
    slug: `materia-${code}`,
    name: `Matéria ${code}`,
    semester: Math.floor(code / 10),
    hours: 67,
    prerequisites: [],
    ...extra,
  };
}

const first = discipline(11);
const second = discipline(21, { prerequisites: [11] });
const other = discipline(22);
const curriculum = new Curriculum([second, other, first]);

describe("Curriculum", () => {
  it("lists semesters in order and the disciplines of each one", () => {
    expect(curriculum.semesters).toEqual([1, 2]);
    expect(curriculum.inSemester(2)).toEqual([second, other]);
    expect(curriculum.inSemester(9)).toEqual([]);
  });

  it("finds a discipline by slug", () => {
    expect(curriculum.findBySlug("materia-11")).toBe(first);
    expect(curriculum.findBySlug("nada")).toBeUndefined();
  });

  it("navigates prerequisites in both directions", () => {
    expect(curriculum.prerequisitesOf(second)).toEqual([first]);
    expect(curriculum.unlockedBy(first)).toEqual([second]);
    expect(curriculum.unlockedBy(other)).toEqual([]);
  });

  it.each([
    ["repeated code", [first, discipline(11, { slug: "outra" })]],
    ["repeated slug", [first, discipline(12, { slug: first.slug })]],
    ["unknown prerequisite", [discipline(21, { prerequisites: [99] })]],
    [
      "prerequisite in the same semester",
      [other, discipline(23, { prerequisites: [22] })],
    ],
    ["self prerequisite", [discipline(21, { prerequisites: [21] })]],
  ])("rejects a %s", (_, disciplines) => {
    expect(() => new Curriculum(disciplines)).toThrow(InvalidCurriculumError);
  });
});
