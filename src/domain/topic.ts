export interface BookReference {
  readonly author: string;
  readonly title: string;
  readonly publisher?: string;
  readonly year?: number;
}

/** What the official teaching plan says about a discipline. */
export interface DisciplinePlan {
  readonly disciplineSlug: string;
  readonly syllabus: string;
  readonly plannedTopics: readonly string[];
  readonly basicBibliography: readonly BookReference[];
}

export interface QuizQuestion {
  readonly id: string;
  readonly prompt: string;
  readonly options: readonly string[];
  readonly answerIndex: number;
  readonly explanation: string;
}

/**
 * Either compares what the program prints, or runs assertions against the
 * names the program defined.
 */
export type CodeTest =
  | {
      readonly kind: "output";
      readonly name: string;
      readonly stdin: readonly string[];
      readonly expectedOutput: string;
    }
  | {
      readonly kind: "assertion";
      readonly name: string;
      readonly stdin: readonly string[];
      readonly code: string;
    };

export interface CodeExercise {
  readonly id: string;
  readonly title: string;
  readonly prompt: string;
  readonly starterCode: string;
  /** Ordered from the gentlest nudge to the most explicit one. */
  readonly hints: readonly string[];
  readonly solution: string;
  readonly solutionExplanation: string;
  readonly tests: readonly CodeTest[];
}

/** Path-like identifier: `<discipline slug>/<topic slug>`. */
export type TopicId = `${string}/${string}`;

export interface TopicSummary {
  readonly id: TopicId;
  readonly slug: string;
  readonly disciplineSlug: string;
  readonly order: number;
  readonly title: string;
  readonly summary: string;
  readonly estimatedMinutes: number;
  /** Topics worth reviewing before this one, possibly from other disciplines. */
  readonly requires: readonly TopicId[];
}

/** Sanitized HTML, ready to be rendered. */
export type SafeHtml = string & { readonly __brand: "SafeHtml" };

export interface Topic extends TopicSummary {
  /** Repository path of the text, so readers can suggest corrections. */
  readonly sourcePath: string;
  readonly explanation: SafeHtml;
  readonly commonMistakes: SafeHtml;
  readonly industryUse: SafeHtml;
  readonly references: readonly BookReference[];
  readonly quiz: readonly QuizQuestion[];
  readonly codeExercises: readonly CodeExercise[];
}

export function topicId(disciplineSlug: string, slug: string): TopicId {
  return `${disciplineSlug}/${slug}`;
}
