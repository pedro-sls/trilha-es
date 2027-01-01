import type { CodeRunner, CodeRunReport, CodeRunRequest } from "@/application/ports";
import type { CodeTest } from "@/domain/topic";
import {
  buildReport,
  failureReport,
  loadError,
  RUNNER_ERRORS,
  type Execution,
} from "../report";
import { RunQueue } from "../run-queue";
import type { TimeLimits } from "../worker-code-runner";
import { guardLoops } from "./loop-guard";
import type { Sandbox, SandboxRequest } from "./sandbox";

const DEFAULT_LIMITS: TimeLimits = { loadMs: 10_000, runMs: 5_000 };
const HARNESS_URL = "/sandbox/javascript-harness.js";
const LOAD_ERROR = loadError("ambiente de execução");

/** Why an execution produced nothing. */
class Stopped extends Error {}

export async function fetchJavaScriptHarness(): Promise<string> {
  const response = await fetch(HARNESS_URL);
  if (!response.ok) throw new Error(`Harness unavailable: ${response.status}`);
  return response.text();
}

/**
 * Runs JavaScript and HTML exercises in an isolated page, a new one per test so
 * that none sees what another changed. Removing the page stops endless loops.
 */
export class SandboxCodeRunner implements CodeRunner {
  private cancelWait: (() => void) | null = null;
  private readonly queue = new RunQueue();
  private harness: string | undefined;

  constructor(
    private readonly kind: SandboxRequest["kind"],
    private readonly open: () => Sandbox,
    private readonly loadHarness = fetchJavaScriptHarness,
    private readonly limits: TimeLimits = DEFAULT_LIMITS,
  ) {}

  run(source: string, { tests }: CodeRunRequest): Promise<CodeRunReport> {
    return this.queue.add((isCancelled) => this.runAll(source, tests, isCancelled));
  }

  dispose(): void {
    this.queue.cancel();
    this.cancelWait?.();
  }

  private async runAll(
    source: string,
    tests: readonly CodeTest[],
    isCancelled: () => boolean,
  ): Promise<CodeRunReport> {
    try {
      const program = this.kind === "html" ? await guardLoops(source) : source;
      const executions: Execution[] = [];
      for (const test of tests.length ? tests : [undefined]) {
        if (isCancelled()) throw new Stopped(RUNNER_ERRORS.cancelled);
        const assertion = test?.kind === "assertion" ? test.code : null;
        executions.push(await this.runOnce(program, assertion));
      }
      return buildReport(tests, executions);
    } catch (error) {
      if (error instanceof Stopped) return failureReport(tests, error.message);
      console.error("Could not run the code in the sandbox", error);
      return failureReport(tests, LOAD_ERROR);
    }
  }

  private async runOnce(source: string, assertion: string | null): Promise<Execution> {
    if (this.kind === "javascript") this.harness ??= await this.loadHarness();
    const sandbox = await this.openReady();
    try {
      const request = { kind: this.kind, source, assertion, harness: this.harness };
      const execution = await this.within(
        sandbox.run(request),
        this.limits.runMs,
        RUNNER_ERRORS.timeout,
      );
      if (!execution) throw new Stopped(RUNNER_ERRORS.crash);
      return execution;
    } finally {
      sandbox.close();
    }
  }

  /**
   * After an endless loop the browser may still hand the next frame to the
   * process that is stuck. Removing that frame ends it, so one more try works.
   */
  private async openReady(retries = 1): Promise<Sandbox> {
    const sandbox = this.open();
    try {
      await this.within(sandbox.ready, this.limits.loadMs, LOAD_ERROR);
      return sandbox;
    } catch (error) {
      sandbox.close();
      const cancelled =
        error instanceof Stopped && error.message === RUNNER_ERRORS.cancelled;
      if (retries === 0 || cancelled) throw error;
      return this.openReady(retries - 1);
    }
  }

  private async within<T>(
    work: Promise<T>,
    limitMs: number,
    lateMessage: string,
  ): Promise<T> {
    const stop = Promise.withResolvers<never>();
    const timer = setTimeout(() => stop.reject(new Stopped(lateMessage)), limitMs);
    this.cancelWait = () => stop.reject(new Stopped(RUNNER_ERRORS.cancelled));
    try {
      return await Promise.race([work, stop.promise]);
    } finally {
      clearTimeout(timer);
      this.cancelWait = null;
    }
  }
}
