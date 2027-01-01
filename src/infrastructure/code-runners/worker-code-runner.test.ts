import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { CodeRunReport } from "@/application/ports";
import type { CodeTest } from "@/domain/topic";
import type { WorkerResponse } from "./protocol";
import { loadError, RUNNER_ERRORS } from "./report";
import { WorkerCodeRunner, type RunnerWorker } from "./worker-code-runner";

const TEST: CodeTest = {
  kind: "output",
  name: "um",
  stdin: [],
  expectedOutput: "1",
};
const REPORT: CodeRunReport = { output: "1\n", results: [] };

class FakeWorker implements RunnerWorker {
  onmessage: Worker["onmessage"] = null;
  onerror: Worker["onerror"] = null;
  terminate = vi.fn();
  postMessage = vi.fn();

  send(response: WorkerResponse) {
    this.onmessage?.call(this as unknown as Worker, { data: response } as MessageEvent);
  }
}

function setup() {
  const workers: FakeWorker[] = [];
  const runner = new WorkerCodeRunner(
    "Python",
    () => {
      const worker = new FakeWorker();
      workers.push(worker);
      return worker;
    },
    { loadMs: 1000, runMs: 100 },
  );
  return { workers, runner };
}

const tick = (ms = 0) => vi.advanceTimersByTimeAsync(ms);

beforeEach(() => {
  vi.useFakeTimers();
  vi.spyOn(console, "error").mockImplementation(() => undefined);
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("WorkerCodeRunner", () => {
  it("starts no worker until the first run", () => {
    expect(setup().workers).toHaveLength(0);
  });

  it("does not count the download as execution time", async () => {
    const { runner, workers } = setup();
    const report = runner.run("print(1)", { tests: [TEST] });
    await tick(900);
    workers[0].send({ type: "ready" });
    await tick(90);
    workers[0].send({ type: "done", report: REPORT });

    expect(await report).toEqual(REPORT);
  });

  it("kills a run that takes too long and starts over on the next", async () => {
    const { runner, workers } = setup();
    const first = runner.run("while True: pass", { tests: [TEST] });
    await tick();
    workers[0].send({ type: "ready" });
    await tick(100);

    expect(await first).toMatchObject({
      error: RUNNER_ERRORS.timeout,
      results: [{ name: "um", passed: false }],
    });
    expect(workers[0].terminate).toHaveBeenCalled();
    expect(console.error).not.toHaveBeenCalled();

    void runner.run("print(1)", { tests: [] });
    await tick();
    expect(workers).toHaveLength(2);
  });

  it("reports a failed download and tries again later", async () => {
    const { runner, workers } = setup();
    const first = runner.run("print(1)", { tests: [] });
    await tick();
    workers[0].send({ type: "load-failed" });

    expect((await first).error).toBe(loadError("Python"));

    void runner.run("print(1)", { tests: [] });
    await tick();
    expect(workers).toHaveLength(2);
  });

  it("runs one request at a time", async () => {
    const { runner, workers } = setup();
    void runner.run("a", { tests: [] });
    void runner.run("b", { tests: [] });
    await tick();
    workers[0].send({ type: "ready" });
    await tick();

    expect(workers[0].postMessage).toHaveBeenCalledTimes(1);
    workers[0].send({ type: "done", report: REPORT });
    await tick();
    expect(workers[0].postMessage).toHaveBeenCalledTimes(2);
  });

  it("settles running and queued requests when disposed", async () => {
    const { runner, workers } = setup();
    const first = runner.run("a", { tests: [] });
    const second = runner.run("b", { tests: [] });
    await tick();
    runner.dispose();

    expect((await first).error).toBe(RUNNER_ERRORS.cancelled);
    expect((await second).error).toBe(RUNNER_ERRORS.cancelled);
    expect(workers).toHaveLength(1);
    expect(workers[0].terminate).toHaveBeenCalled();
    expect(console.error).not.toHaveBeenCalled();
  });

  it("logs why a worker could not be created", async () => {
    const cause = new Error("blocked");
    const runner = new WorkerCodeRunner("Python", () => {
      throw cause;
    });

    const report = await runner.run("print(1)", { tests: [] });

    expect(report.error).toBe(loadError("Python"));
    expect(console.error).toHaveBeenCalledWith(expect.any(String), cause);
  });
});
