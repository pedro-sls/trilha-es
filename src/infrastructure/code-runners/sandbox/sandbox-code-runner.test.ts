import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { CodeTest } from "@/domain/topic";
import { loadError, RUNNER_ERRORS, type Execution } from "../report";
import type { Sandbox } from "./sandbox";
import { SandboxCodeRunner } from "./sandbox-code-runner";

const TEST: CodeTest = { kind: "assertion", name: "um", stdin: [], code: "x" };
const PASSED: Execution = { output: "", error: null, failure: null };

function setup(answer: () => Promise<Execution | null>) {
  const opened: Sandbox[] = [];
  const open = () => {
    const sandbox = {
      ready: Promise.resolve(),
      run: vi.fn(answer),
      close: vi.fn(),
    };
    opened.push(sandbox);
    return sandbox;
  };
  const load = vi.fn(async () => "harness");
  const runner = new SandboxCodeRunner("javascript", open, load, {
    loadMs: 1000,
    runMs: 100,
  });
  return { opened, load, runner };
}

const never = () => new Promise<never>(() => undefined);

beforeEach(() => {
  vi.useFakeTimers();
  vi.spyOn(console, "error").mockImplementation(() => undefined);
});
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("SandboxCodeRunner", () => {
  it("gives each test a page of its own and closes it", async () => {
    const { runner, opened, load } = setup(async () => PASSED);
    const report = await runner.run("code", { tests: [TEST, TEST] });

    expect(report.results.map((result) => result.passed)).toEqual([true, true]);
    expect(opened).toHaveLength(2);
    expect(opened[0].close).toHaveBeenCalled();
    expect(load).toHaveBeenCalledTimes(1);
  });

  it("removes a page that takes too long and stops there", async () => {
    const { runner, opened } = setup(never);
    const report = runner.run("while (true) {}", { tests: [TEST, TEST] });
    await vi.advanceTimersByTimeAsync(100);

    expect((await report).error).toBe(RUNNER_ERRORS.timeout);
    expect(console.error).not.toHaveBeenCalled();
    expect(opened).toHaveLength(1);
    expect(opened[0].close).toHaveBeenCalled();
  });

  it("reports a harness that cannot be loaded and tries again later", async () => {
    const { runner, load } = setup(async () => PASSED);
    const cause = new Error("offline");
    load.mockRejectedValueOnce(cause);

    const first = await runner.run("code", { tests: [TEST] });
    expect(first.error).toBe(loadError("ambiente de execução"));
    expect(console.error).toHaveBeenCalledWith(expect.any(String), cause);
    const second = await runner.run("code", { tests: [TEST] });
    expect(second.error).toBeUndefined();
  });

  it("opens a second page when the first does not load", async () => {
    const closed = vi.fn();
    let opened = 0;
    const runner = new SandboxCodeRunner(
      "javascript",
      () => ({
        ready: opened++ === 0 ? never() : Promise.resolve(),
        run: async () => PASSED,
        close: closed,
      }),
      async () => "harness",
      { loadMs: 1000, runMs: 100 },
    );
    const report = runner.run("code", { tests: [TEST] });
    await vi.advanceTimersByTimeAsync(1000);

    expect((await report).error).toBeUndefined();
    expect(closed).toHaveBeenCalledTimes(2);
  });

  it("cancels running and queued requests when disposed", async () => {
    const { runner, opened } = setup(never);
    const first = runner.run("a", { tests: [] });
    const second = runner.run("b", { tests: [] });
    await vi.advanceTimersByTimeAsync(0);
    runner.dispose();

    expect((await first).error).toBe(RUNNER_ERRORS.cancelled);
    expect((await second).error).toBe(RUNNER_ERRORS.cancelled);
    expect(opened).toHaveLength(1);
    expect(console.error).not.toHaveBeenCalled();
  });
});
