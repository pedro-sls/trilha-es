import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { serveWorker } from "./serve-worker";

const worker = {
  postMessage: vi.fn(),
  onmessage: null as null | ((event: { data: object }) => Promise<void>),
};

beforeEach(() => {
  vi.stubGlobal("self", worker);
  vi.spyOn(console, "error").mockImplementation(() => undefined);
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});

const run = (output: string) => () => ({ output, results: [] });
const request = { data: { source: "x", tests: [] } };

describe("serveWorker", () => {
  it("answers with the report, without logging", async () => {
    serveWorker(Promise.resolve(run("1")));
    await worker.onmessage!(request);

    expect(worker.postMessage).toHaveBeenLastCalledWith({
      type: "done",
      report: { output: "1", results: [] },
    });
    expect(console.error).not.toHaveBeenCalled();
  });

  it("logs why the runtime did not load", async () => {
    const cause = new Error("offline");
    serveWorker(Promise.reject(cause));

    await vi.waitFor(() =>
      expect(worker.postMessage).toHaveBeenCalledWith({ type: "load-failed" }),
    );
    expect(console.error).toHaveBeenCalledWith(expect.any(String), cause);
  });

  it("logs why the runtime crashed", async () => {
    const cause = new Error("out of memory");
    serveWorker(
      Promise.resolve(() => {
        throw cause;
      }),
    );
    await worker.onmessage!(request);

    expect(worker.postMessage).toHaveBeenLastCalledWith({ type: "crashed" });
    expect(console.error).toHaveBeenCalledWith(expect.any(String), cause);
  });
});
