import type { Execution } from "../report";

export interface SandboxRequest {
  readonly kind: "javascript" | "html";
  readonly source: string;
  readonly assertion: string | null;
  /** Source of the JavaScript harness, which the isolated page cannot fetch. */
  readonly harness?: string;
}

/** One isolated page, good for a single execution. */
export interface Sandbox {
  readonly ready: Promise<void>;
  /** Resolves to `null` when the code broke the harness itself. */
  run(request: SandboxRequest): Promise<Execution | null>;
  close(): void;
}
