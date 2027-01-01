import type { Curriculum } from "@/domain/curriculum";
import type { Progress, ProgressItemId } from "@/domain/progress";
import type { CodeExercise, DisciplinePlan, Topic, TopicSummary } from "@/domain/topic";

/** Read access to the versioned content. Only used while building the site. */
export interface ContentRepository {
  getCurriculum(): Promise<Curriculum>;
  findPlan(disciplineSlug: string): Promise<DisciplinePlan | undefined>;
  listTopics(): Promise<readonly TopicSummary[]>;
  findTopic(disciplineSlug: string, slug: string): Promise<Topic | undefined>;
}

export interface ProgressRepository {
  load(): Promise<Progress>;
  /** Adds items without dropping others. An item already stored keeps its date. */
  save(progress: Progress): Promise<void>;
  remove(item: ProgressItemId): Promise<void>;
}

/** Progress kept on this device, possibly written by several tabs. */
export interface LocalProgressRepository extends ProgressRepository {
  /** Reports writes made elsewhere, such as another tab. */
  onExternalChange(listener: () => void): () => void;
}

export interface User {
  readonly id: string;
  readonly displayName: string;
}

export interface AuthGateway {
  getCurrentUser(): Promise<User | null>;
  /** Returns a function that stops the subscription. */
  onUserChange(listener: (user: User | null) => void): () => void;
  signInWithGoogle(): Promise<void>;
  signOut(): Promise<void>;
  /** Permanently removes the account and everything linked to it. */
  deleteAccount(): Promise<void>;
}

export interface TestResult {
  readonly name: string;
  readonly passed: boolean;
  /** What went wrong, in words a beginner can act on. */
  readonly message?: string;
}

export interface CodeRunReport {
  readonly output: string;
  readonly error?: string;
  readonly results: readonly TestResult[];
}

/** The parts of an exercise needed to check a solution. */
export type CodeRunRequest = Pick<CodeExercise, "tests" | "setup">;

export interface CodeRunner {
  run(source: string, exercise: CodeRunRequest): Promise<CodeRunReport>;
  dispose(): void;
}
