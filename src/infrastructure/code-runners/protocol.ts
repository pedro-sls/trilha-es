import type { CodeRunReport } from "@/application/ports";
import type { CodeTest } from "@/domain/topic";

export interface RunRequest {
  readonly source: string;
  readonly tests: readonly CodeTest[];
  /** SQL only: creates and fills the tables before each test. */
  readonly setup?: string;
}

/** `ready` or `load-failed` comes once; then one answer for each request. */
export type WorkerResponse =
  | { readonly type: "ready" }
  | { readonly type: "load-failed" }
  | { readonly type: "done"; readonly report: CodeRunReport }
  | { readonly type: "crashed" };
