import { createPythonRunner, type RunPython } from "./harness";
import type { RunRequest, WorkerResponse } from "./protocol";

/** Copied from the `pyodide` package into `public/` before each build. */
const PYODIDE_URL = "/pyodide/";

/**
 * Exercises come from contributors and share the site's origin. These channels
 * would let them read the student's session, which Supabase broadcasts to tabs.
 */
function removeSharedChannels(): void {
  for (const name of ["BroadcastChannel", "indexedDB", "caches"]) {
    for (let owner: object | null = self; owner; owner = Object.getPrototypeOf(owner)) {
      Reflect.deleteProperty(owner, name);
    }
  }
}

async function load(): Promise<RunPython> {
  removeSharedChannels();
  // The bundler starts a classic worker, which Pyodide detects through
  // `importScripts` and refuses. Every chunk of this worker is loaded by now.
  Object.assign(self, {
    importScripts: () => {
      throw new TypeError("importScripts is disabled");
    },
  });
  // Loaded from our own origin at run time: the bundler must not rewrite it.
  const { loadPyodide } = (await import(
    /* turbopackIgnore: true */ /* webpackIgnore: true */ `${PYODIDE_URL}pyodide.mjs`
  )) as typeof import("pyodide");
  return createPythonRunner(await loadPyodide({ indexURL: PYODIDE_URL }));
}

const reply = (response: WorkerResponse) => self.postMessage(response);

const runner = load();
runner.then(
  () => reply({ type: "ready" }),
  () => reply({ type: "load-failed" }),
);

self.onmessage = async ({ data }: MessageEvent<RunRequest>) => {
  try {
    const run = await runner;
    reply({ type: "done", report: run(data.source, data.tests) });
  } catch {
    reply({ type: "crashed" });
  }
};
