import initSqlJs from "sql.js";
import { beforeAll } from "vitest";
import {
  createSqlRunner,
  type RunSql,
} from "@/infrastructure/code-runners/sql/harness";
import { publishedExercises } from "../support/exercises";
import { describeSolutions } from "../support/solutions";

let run: RunSql;

beforeAll(async () => {
  run = createSqlRunner(await initSqlJs());
});

describeSolutions("SQL exercises", publishedExercises("sql"), (source, exercise) =>
  run(source, exercise.tests, exercise.setup),
);
