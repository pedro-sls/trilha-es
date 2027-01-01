import type { CodeRunReport } from "@/application/ports";
import type { RunRequest, WorkerResponse } from "./protocol";

type Run = (
  source: string,
  tests: RunRequest["tests"],
  setup?: string,
) => CodeRunReport;

const reply = (response: WorkerResponse) => self.postMessage(response);

/** The worker side of the protocol, the same for every runtime. */
export function serveWorker(loading: Promise<Run>): void {
  loading.then(
    () => reply({ type: "ready" }),
    (error: unknown) => {
      console.error("Could not load the runtime", error);
      reply({ type: "load-failed" });
    },
  );

  self.onmessage = async ({ data }: MessageEvent<RunRequest>) => {
    try {
      const run = await loading;
      reply({ type: "done", report: run(data.source, data.tests, data.setup) });
    } catch (error) {
      // The student's own errors come back in the report, not as exceptions.
      console.error("The runtime failed while running the code", error);
      reply({ type: "crashed" });
    }
  };
}
