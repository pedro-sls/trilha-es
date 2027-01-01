import { createPythonRunner, type RunPython } from "./harness";
import { serveWorker } from "../serve-worker";

/** Copied from the `pyodide` package into `public/` before each build. */
const PYODIDE_URL = "/pyodide/";

/**
 * Exercises come from contributors and share the site's origin. The channels
 * would let them read the student's session, which Supabase broadcasts to tabs,
 * and so would a new worker, where the channels exist again. The sockets would
 * let them send it away. `fetch` stays: the policy limits it to this site.
 */
const FORBIDDEN_GLOBALS = [
  "BroadcastChannel",
  "indexedDB",
  "caches",
  "Worker",
  "SharedWorker",
  "WebSocket",
  "WebTransport",
  "EventSource",
];

function removeForbiddenGlobals(): void {
  for (const name of FORBIDDEN_GLOBALS) {
    for (let owner: object | null = self; owner; owner = Object.getPrototypeOf(owner)) {
      Reflect.deleteProperty(owner, name);
    }
  }
}

async function load(): Promise<RunPython> {
  removeForbiddenGlobals();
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

serveWorker(load());
