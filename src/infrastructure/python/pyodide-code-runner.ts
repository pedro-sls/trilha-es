import type { CodeRunner, CodeRunReport } from "@/application/ports";
import type { CodeTest } from "@/domain/topic";
import type { RunRequest, WorkerResponse } from "./protocol";

export type PythonWorker = Pick<
  Worker,
  "postMessage" | "terminate" | "onmessage" | "onerror"
>;

export interface TimeLimits {
  /** Downloading and starting Python, only paid by the first run. */
  readonly loadMs: number;
  readonly runMs: number;
}

const DEFAULT_LIMITS: TimeLimits = { loadMs: 120_000, runMs: 10_000 };

export const RUNNER_ERRORS = {
  load: "Não foi possível carregar o Python. Verifique sua conexão e tente de novo.",
  timeout: "O código demorou demais e foi interrompido. Há um laço que nunca termina?",
  crash:
    "O Python parou de forma inesperada. Há uma recursão ou uma lista grande demais?",
  cancelled: "Execução cancelada.",
} as const;

type Answer = WorkerResponse | { readonly type: "timeout" | "cancelled" };

function failure(tests: readonly CodeTest[], error: string): CodeRunReport {
  return {
    output: "",
    error,
    results: tests.map(({ name }) => ({ name, passed: false, message: error })),
  };
}

/**
 * Runs Python in a worker, which is the only way to stop an endless loop: the
 * worker is terminated and a new one is started on the next run.
 */
export class PyodideCodeRunner implements CodeRunner {
  private worker: PythonWorker | null = null;
  private cancelWait: (() => void) | null = null;
  private queue: Promise<unknown> = Promise.resolve();
  /** Grows on `dispose`, to drop the runs requested before it. */
  private generation = 0;

  constructor(
    private readonly createWorker: () => PythonWorker,
    private readonly limits: TimeLimits = DEFAULT_LIMITS,
  ) {}

  run(source: string, tests: readonly CodeTest[]): Promise<CodeRunReport> {
    const generation = this.generation;
    const report = this.queue.then(() =>
      generation === this.generation
        ? this.execute({ source, tests })
        : failure(tests, RUNNER_ERRORS.cancelled),
    );
    this.queue = report;
    return report;
  }

  dispose(): void {
    this.generation += 1;
    this.cancelWait?.();
    this.stop();
  }

  private async execute(request: RunRequest): Promise<CodeRunReport> {
    try {
      if (!this.worker) {
        this.worker = this.createWorker();
        const loaded = await this.answer(this.worker, this.limits.loadMs);
        if (loaded.type !== "ready") {
          return this.abort(request, loaded, RUNNER_ERRORS.load);
        }
      }
      const answer = this.answer(this.worker, this.limits.runMs);
      this.worker.postMessage(request);
      const result = await answer;
      if (result.type === "done") return result.report;
      const error =
        result.type === "timeout" ? RUNNER_ERRORS.timeout : RUNNER_ERRORS.crash;
      return this.abort(request, result, error);
    } catch {
      // The worker could not even be created or reached.
      this.stop();
      return failure(request.tests, RUNNER_ERRORS.load);
    }
  }

  private abort(request: RunRequest, answer: Answer, error: string): CodeRunReport {
    this.stop();
    const cancelled = answer.type === "cancelled";
    return failure(request.tests, cancelled ? RUNNER_ERRORS.cancelled : error);
  }

  private answer(worker: PythonWorker, limitMs: number): Promise<Answer> {
    return new Promise((resolve) => {
      const settle = (answer: Answer) => {
        clearTimeout(timer);
        this.cancelWait = null;
        resolve(answer);
      };
      const timer = setTimeout(() => settle({ type: "timeout" }), limitMs);
      this.cancelWait = () => settle({ type: "cancelled" });
      worker.onmessage = ({ data }: MessageEvent<WorkerResponse>) => settle(data);
      worker.onerror = () => settle({ type: "crashed" });
    });
  }

  private stop(): void {
    this.worker?.terminate();
    this.worker = null;
  }
}
