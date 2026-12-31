import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { CodeRunReport } from "@/application/ports";
import type { CodeTest } from "@/domain/topic";
import type { WorkerResponse } from "./protocol";
import {
  PyodideCodeRunner,
  RUNNER_ERRORS,
  type PythonWorker,
} from "./pyodide-code-runner";

const TEST: CodeTest = {
  kind: "output",
  name: "um",
  stdin: [],
  expectedOutput: "1",
};
const REPORT: CodeRunReport = { output: "1\n", results: [] };

class FakeWorker implements PythonWorker {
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
  const runner = new PyodideCodeRunner(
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

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe("PyodideCodeRunner", () => {
  it("starts no worker until the first run", () => {
    expect(setup().workers).toHaveLength(0);
  });

  it("does not count the download as execution time", async () => {
    const { runner, workers } = setup();
    const report = runner.run("print(1)", [TEST]);
    await tick(900);
    workers[0].send({ type: "ready" });
    await tick(90);
    workers[0].send({ type: "done", report: REPORT });

    expect(await report).toEqual(REPORT);
  });

  it("kills a run that takes too long and starts over on the next", async () => {
    const { runner, workers } = setup();
    const first = runner.run("while True: pass", [TEST]);
    await tick();
    workers[0].send({ type: "ready" });
    await tick(100);

    expect(await first).toMatchObject({
      error: RUNNER_ERRORS.timeout,
      results: [{ name: "um", passed: false }],
    });
    expect(workers[0].terminate).toHaveBeenCalled();

    void runner.run("print(1)", []);
    await tick();
    expect(workers).toHaveLength(2);
  });

  it("reports a failed download and tries again later", async () => {
    const { runner, workers } = setup();
    const first = runner.run("print(1)", []);
    await tick();
    workers[0].send({ type: "load-failed" });

    expect((await first).error).toBe(RUNNER_ERRORS.load);

    void runner.run("print(1)", []);
    await tick();
    expect(workers).toHaveLength(2);
  });

  it("runs one request at a time", async () => {
    const { runner, workers } = setup();
    void runner.run("a", []);
    void runner.run("b", []);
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
    const first = runner.run("a", []);
    const second = runner.run("b", []);
    await tick();
    runner.dispose();

    expect((await first).error).toBe(RUNNER_ERRORS.cancelled);
    expect((await second).error).toBe(RUNNER_ERRORS.cancelled);
    expect(workers).toHaveLength(1);
    expect(workers[0].terminate).toHaveBeenCalled();
  });
});
