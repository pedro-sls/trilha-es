import initSqlJs from "sql.js";
import { serveWorker } from "../serve-worker";
import { createSqlRunner } from "./harness";

/** Copied from the `sql.js` package into `public/` before each build. */
const WASM_URL = "/sqlite/sql-wasm-browser.wasm";

serveWorker(initSqlJs({ locateFile: () => WASM_URL }).then(createSqlRunner));
