import type { Database, SqlJsStatic, SqlValue } from "sql.js";
import type { CodeRunReport } from "@/application/ports";
import type { CodeTest } from "@/domain/topic";
import { buildReport, type Execution } from "../report";
import { describeSqlError } from "./errors";

/** Protects the page from a query that multiplies rows without end. */
const MAX_ROWS = 1000;

export type RunSql = (
  source: string,
  tests: readonly CodeTest[],
  setup?: string,
) => CodeRunReport;

type Rows = readonly (readonly SqlValue[])[];

class TooManyRows extends Error {}

function format(rows: Rows): string {
  return rows.map((row) => row.map((value) => value ?? "NULL").join("|")).join("\n");
}

/** Runs every statement and returns the rows of the last one that has columns. */
function lastRows(database: Database, sql: string): Rows | undefined {
  let last: Rows | undefined;
  for (const statement of database.iterateStatements(sql)) {
    const isQuery = statement.getColumnNames().length > 0;
    const rows: SqlValue[][] = [];
    while (statement.step()) {
      if (rows.length === MAX_ROWS) throw new TooManyRows();
      rows.push(statement.get());
    }
    if (isQuery) last = rows;
  }
  return last;
}

function explain(error: unknown): string {
  if (error instanceof TooManyRows) {
    return `Sua consulta devolveu mais de ${MAX_ROWS} linhas. Falta uma condição?`;
  }
  return describeSqlError(error instanceof Error ? error.message : String(error));
}

/** Runs on a database of its own, so no test sees what another one changed. */
function execute(
  database: Database,
  source: string,
  setup: string,
  test?: CodeTest,
): Execution {
  try {
    database.run("PRAGMA foreign_keys = ON");
    database.exec(setup);
    let rows = lastRows(database, source);
    if (test?.kind === "output" && test.query) rows = lastRows(database, test.query);
    const missing = test && !rows ? "Nenhum SELECT mostrou um resultado." : null;
    return { output: format(rows ?? []), error: null, failure: missing };
  } catch (error) {
    return { output: "", error: explain(error), failure: null };
  } finally {
    database.close();
  }
}

export function createSqlRunner(sql: SqlJsStatic): RunSql {
  return (source, tests, setup = "") => {
    const run = (test?: CodeTest) => execute(new sql.Database(), source, setup, test);
    return buildReport(tests, tests.length ? tests.map(run) : [run()]);
  };
}
