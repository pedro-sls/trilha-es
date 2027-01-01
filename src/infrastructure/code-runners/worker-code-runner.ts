import type { CodeRunner, CodeRunReport, CodeRunRequest } from "@/application/ports";
import type { RunRequest, WorkerResponse } from "./protocol";
import { failureReport, loadError, RUNNER_ERRORS } from "./report";
import { RunQueue } from "./run-queue";

export type RunnerWorker = Pick<
  Worker,
  "postMessage" | "terminate" | "onmessage" | "onerror"
>;

export interface TimeLimits {
  /** Downloading and starting the runtime, only paid by the first run. */
  readonly loadMs: number;
  readonly runMs: number;
}

const DEFAULT_LIMITS: TimeLimits = { loadMs: 120_000, runMs: 10_000 };

type Answer = WorkerResponse | { readonly type: "timeout" | "cancelled" };

/**
 * Runs code in a worker, which is the only way to stop an endless loop: the
 * worker is terminated and a new one is started on the next run.
 */
export class WorkerCodeRunner implements CodeRunner {
  private worker: RunnerWorker | null = null;
  private cancelWait: (() => void) | null = null;
  private readonly queue = new RunQueue();

  constructor(
    /** Shown when it cannot be loaded, such as "Python". */
    private readonly runtime: string,
    private readonly createWorker: () => RunnerWorker,
    private readonly limits: TimeLimits = DEFAULT_LIMITS,
  ) {}

  run(source: string, { tests, setup }: CodeRunRequest): Promise<CodeRunReport> {
    return this.queue.add((isCancelled) =>
      isCancelled()
        ? failureReport(tests, RUNNER_ERRORS.cancelled)
        : this.execute({ source, tests, setup }),
    );
  }

  dispose(): void {
    this.queue.cancel();
    this.cancelWait?.();
    this.stop();
  }

  private async execute(request: RunRequest): Promise<CodeRunReport> {
    try {
      if (!this.worker) {
        this.worker = this.createWorker();
        const loaded = await this.answer(this.worker, this.limits.loadMs);
        if (loaded.type !== "ready") {
          return this.abort(request, loaded, loadError(this.runtime));
        }
      }
      const answer = this.answer(this.worker, this.limits.runMs);
      this.worker.postMessage(request);
      const result = await answer;
      if (result.type === "done") return result.report;
      const error =
        result.type === "timeout" ? RUNNER_ERRORS.timeout : RUNNER_ERRORS.crash;
      return this.abort(request, result, error);
    } catch (error) {
      // The worker could not even be created or reached.
      console.error("Could not start the code runner", error);
      this.stop();
      return failureReport(request.tests, loadError(this.runtime));
    }
  }

  private abort(request: RunRequest, answer: Answer, error: string): CodeRunReport {
    this.stop();
    const cancelled = answer.type === "cancelled";
    return failureReport(request.tests, cancelled ? RUNNER_ERRORS.cancelled : error);
  }

  private answer(worker: RunnerWorker, limitMs: number): Promise<Answer> {
    return new Promise((resolve) => {
      const settle = (answer: Answer) => {
        clearTimeout(timer);
        this.cancelWait = null;
        resolve(answer);
      };
      const timer = setTimeout(() => settle({ type: "timeout" }), limitMs);
      this.cancelWait = () => settle({ type: "cancelled" });
      worker.onmessage = ({ data }: MessageEvent<WorkerResponse>) => settle(data);
      worker.onerror = (event) => {
        console.error("The code runner worker failed", event);
        settle({ type: "crashed" });
      };
    });
  }

  private stop(): void {
    this.worker?.terminate();
    this.worker = null;
  }
}
