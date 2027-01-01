import { ProgressService, type AccountServices } from "@/application/progress-service";
import type { CodeRunner } from "@/application/ports";
import type { CodeLanguage } from "@/domain/topic";
import { SupabaseAuthGateway } from "@/infrastructure/auth/supabase-auth-gateway";
import { createSupabaseClient } from "@/infrastructure/auth/supabase-client";
import { LocalStorageProgressRepository } from "@/infrastructure/progress/local-storage-progress-repository";
import { SupabaseProgressRepository } from "@/infrastructure/progress/supabase-progress-repository";
import { createPythonWorker } from "@/infrastructure/code-runners/python/create-python-worker";
import { SandboxCodeRunner } from "@/infrastructure/code-runners/sandbox/sandbox-code-runner";
import { openSandbox } from "@/infrastructure/code-runners/sandbox/sandbox-frame";
import { createSqlWorker } from "@/infrastructure/code-runners/sql/create-sql-worker";
import { WorkerCodeRunner } from "@/infrastructure/code-runners/worker-code-runner";

/** Without both variables the site works, only without accounts. */
function createAccountServices(): AccountServices | null {
  // Next.js only inlines these when each one is read by its full name.
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;

  const client = createSupabaseClient(url, key);
  return {
    auth: new SupabaseAuthGateway(
      client,
      () => window.location.origin + window.location.pathname,
    ),
    repositoryFor: (userId) => new SupabaseProgressRepository(client, userId),
  };
}

let progressService: ProgressService | undefined;

/** One instance per tab. Also safe to call while the page is pre-rendered. */
export function getProgressService(): ProgressService {
  progressService ??= new ProgressService(
    new LocalStorageProgressRepository(
      () => window.localStorage,
      typeof window === "undefined" ? new EventTarget() : window,
    ),
    typeof window === "undefined" ? null : createAccountServices(),
  );
  return progressService;
}

/** Each runtime is only downloaded when its first exercise runs. */
const RUNNERS: Readonly<Record<CodeLanguage, () => CodeRunner>> = {
  python: () => new WorkerCodeRunner("Python", createPythonWorker),
  sql: () => new WorkerCodeRunner("SQLite", createSqlWorker),
  javascript: () => new SandboxCodeRunner("javascript", openSandbox),
  html: () => new SandboxCodeRunner("html", openSandbox),
};

export function createCodeRunner(language: CodeLanguage): CodeRunner {
  return RUNNERS[language]();
}

export { showHtmlPreview } from "@/infrastructure/code-runners/sandbox/sandbox-frame";
