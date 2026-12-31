export interface Discipline {
  /** Number printed on the official flowchart, e.g. 13. */
  readonly code: number;
  readonly slug: string;
  readonly name: string;
  readonly semester: number;
  readonly hours: number;
  /** Codes of the disciplines required before this one. */
  readonly prerequisites: readonly number[];
  /** Caveat shown to students, e.g. when official documents disagree. */
  readonly note?: string;
}

export class InvalidCurriculumError extends Error {
  override readonly name = "InvalidCurriculumError";
}

/** The course as a graph: disciplines are nodes and prerequisites are edges. */
export class Curriculum {
  private readonly byCode: ReadonlyMap<number, Discipline>;

  constructor(readonly disciplines: readonly Discipline[]) {
    this.byCode = new Map(disciplines.map((item) => [item.code, item]));
    this.assertUnique();
    this.assertPrerequisitesComeEarlier();
  }

  get semesters(): readonly number[] {
    return [...new Set(this.disciplines.map((item) => item.semester))].sort(
      (a, b) => a - b,
    );
  }

  inSemester(semester: number): readonly Discipline[] {
    return this.disciplines.filter((item) => item.semester === semester);
  }

  findBySlug(slug: string): Discipline | undefined {
    return this.disciplines.find((item) => item.slug === slug);
  }

  /** Disciplines the student must finish immediately before this one. */
  prerequisitesOf(discipline: Discipline): readonly Discipline[] {
    return this.disciplines.filter((item) =>
      discipline.prerequisites.includes(item.code),
    );
  }

  /** Disciplines that list this one as a direct prerequisite. */
  unlockedBy(discipline: Discipline): readonly Discipline[] {
    return this.disciplines.filter((item) =>
      item.prerequisites.includes(discipline.code),
    );
  }

  private assertUnique(): void {
    const slugs = new Set(this.disciplines.map((item) => item.slug));
    const { length } = this.disciplines;
    if (this.byCode.size !== length || slugs.size !== length) {
      throw new InvalidCurriculumError("Discipline codes and slugs must be unique");
    }
  }

  /** Requiring an earlier semester also guarantees the graph has no cycles. */
  private assertPrerequisitesComeEarlier(): void {
    for (const discipline of this.disciplines) {
      for (const code of discipline.prerequisites) {
        const required = this.byCode.get(code);
        if (!required || required.semester >= discipline.semester) {
          throw new InvalidCurriculumError(
            `Discipline ${discipline.code} has an invalid prerequisite: ${code}`,
          );
        }
      }
    }
  }
}
