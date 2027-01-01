import initSqlJs from "sql.js";
import { beforeAll, describe, expect, it } from "vitest";
import type { CodeTest } from "@/domain/topic";
import { createSqlRunner, type RunSql } from "./harness";

const SETUP = `
  CREATE TABLE aluno (id INTEGER PRIMARY KEY, nome TEXT NOT NULL, nota REAL);
  INSERT INTO aluno VALUES (1, 'Ana', 9.5), (2, 'Bia', NULL);
`;

let run: RunSql;

beforeAll(async () => {
  run = createSqlRunner(await initSqlJs());
});

const output = (expectedOutput: string, query?: string): CodeTest => ({
  kind: "output",
  name: "linhas",
  stdin: [],
  expectedOutput,
  ...(query && { query }),
});

const check = (source: string, test: CodeTest) => run(source, [test], SETUP).results[0];

describe("SQL harness", () => {
  it("compares the rows of the last SELECT, with NULL written out", () => {
    const source = "SELECT 1; SELECT nome, nota FROM aluno ORDER BY id;";

    expect(check(source, output("Ana|9.5\nBia|NULL")).passed).toBe(true);
    expect(check(source, output("Ana|9.5")).message).toContain("Sua saída:");
  });

  it("accepts a query that returns no rows", () => {
    expect(check("SELECT * FROM aluno WHERE id = 9", output("")).passed).toBe(true);
  });

  it("requires a SELECT when there is no query to check with", () => {
    expect(check("DELETE FROM aluno", output("")).message).toContain("SELECT");
  });

  it("checks changes with the query of the test", () => {
    const test = output("1", "SELECT COUNT(*) FROM aluno");

    expect(check("DELETE FROM aluno WHERE id = 2", test).passed).toBe(true);
    expect(check("SELECT 1", test).passed).toBe(false);
  });

  it("starts every test from a clean database", () => {
    const test = output("1", "SELECT COUNT(*) FROM aluno");
    const report = run("DELETE FROM aluno WHERE id = 2", [test, test], SETUP);

    expect(report.results.map((result) => result.passed)).toEqual([true, true]);
  });

  it.each([
    ["SELECT * FROM turma", "A tabela `turma` não existe."],
    ["SELECT idade FROM aluno", "A coluna `idade` não existe."],
    ["SELEC 1", "Erro de sintaxe perto de `SELEC`."],
    ["SELECT (1", "Comando incompleto"],
    ["INSERT INTO aluno (id) VALUES (3)", "precisa de um valor"],
    ["INSERT INTO aluno VALUES (1, 'C', 1)", "Valor repetido"],
    ["INSERT INTO aluno VALUES (3)", "quantidade de valores"],
    ["SELECT nome FROM aluno WHERE AVG(nota) > 1", "HAVING"],
    [
      "WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n) SELECT i FROM n",
      "mais de 1000 linhas",
    ],
  ])("explains %j", (source, message) => {
    expect(run(source, [], SETUP).error).toContain(message);
  });
});
