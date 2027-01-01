export function createSqlWorker(): Worker {
  return new Worker(new URL("./sql.worker.ts", import.meta.url), { type: "module" });
}
