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

/** Sanitized HTML, ready to be rendered. */
export type SafeHtml = string & { readonly __brand: "SafeHtml" };

/**
 * SafeHtml with nothing but text, code and formulas, so it fits inside a
 * paragraph, label or list item.
 */
export type InlineHtml = SafeHtml & { readonly __inline: true };

export interface QuizQuestion {
  readonly id: string;
  readonly prompt: InlineHtml;
  readonly options: readonly InlineHtml[];
  readonly answerIndex: number;
  readonly explanation: InlineHtml;
}

export type CodeLanguage = "python" | "javascript" | "html" | "sql";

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
      /** SQL only: a SELECT run after the student's code, whose rows are compared. */
      readonly query?: string;
    }
  | {
      readonly kind: "assertion";
      readonly name: string;
      readonly stdin: readonly string[];
      readonly code: string;
    };

export interface CodeExercise {
  readonly id: string;
  readonly language: CodeLanguage;
  readonly title: string;
  readonly prompt: InlineHtml;
  readonly starterCode: string;
  /** Ordered from the gentlest nudge to the most explicit one. */
  readonly hints: readonly InlineHtml[];
  /** SQL only: creates and fills the tables before each test. */
  readonly setup?: string;
  readonly solution: string;
  readonly solutionExplanation: InlineHtml;
  readonly tests: readonly CodeTest[];
}

/** Open exercise that the student checks against a worked solution. */
export interface PracticeExercise {
  readonly id: string;
  readonly title: string;
  readonly prompt: SafeHtml;
  /** Ordered from the gentlest nudge to the most explicit one. */
  readonly hints: readonly InlineHtml[];
  readonly solution: SafeHtml;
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

export interface Topic extends TopicSummary {
  /** Repository path of the text, so readers can suggest corrections. */
  readonly sourcePath: string;
  readonly explanation: SafeHtml;
  readonly commonMistakes: SafeHtml;
  readonly industryUse: SafeHtml;
  readonly references: readonly BookReference[];
  readonly quiz: readonly QuizQuestion[];
  readonly codeExercises: readonly CodeExercise[];
  readonly practice: readonly PracticeExercise[];
}

export function topicId(disciplineSlug: string, slug: string): TopicId {
  return `${disciplineSlug}/${slug}`;
}
