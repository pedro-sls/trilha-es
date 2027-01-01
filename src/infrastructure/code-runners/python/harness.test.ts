import { loadPyodide } from "pyodide";
import { beforeAll, describe, expect, it } from "vitest";
import type { CodeTest } from "@/domain/topic";
import { createPythonRunner, type RunPython } from "./harness";

let run: RunPython;

beforeAll(async () => {
  run = createPythonRunner(await loadPyodide());
}, 60_000);

const output = (expectedOutput: string, stdin: string[] = []): CodeTest => ({
  kind: "output",
  name: "saída",
  stdin,
  expectedOutput,
});

const assertion = (code: string, stdin: string[] = []): CodeTest => ({
  kind: "assertion",
  name: "verificação",
  stdin,
  code,
});

const passes = (source: string, test: CodeTest) => run(source, [test]).results[0];

describe("output tests", () => {
  it("does not echo the input prompt", () => {
    const source = 'n = int(input("Número: "))\nprint(n * 2)';

    expect(passes(source, output("10", ["5"])).passed).toBe(true);
    expect(passes('input("10")', output("10", ["5"])).passed).toBe(false);
  });

  it("ignores trailing spaces and blank lines only", () => {
    expect(passes('print("a  ")\nprint()', output("a")).passed).toBe(true);
    expect(passes('print(" a")', output("a")).passed).toBe(false);
  });

  it("shows what was expected and what came out", () => {
    expect(passes("print(1)", output("2")).message).toContain("Sua saída:\n1");
  });

  it("lets programs read standard input directly", () => {
    const source = "import sys\nprint(sum(int(n) for n in sys.stdin))";

    expect(passes(source, output("3", ["1", "2"])).passed).toBe(true);
  });

  it("accepts a program that ends with exit()", () => {
    expect(passes("print(1)\nexit()", output("1")).passed).toBe(true);
  });
});

describe("assertion tests", () => {
  it("checks the names the program defined", () => {
    const test = assertion('assert total == 6, "total deveria ser 6"');

    expect(passes("total = 6", test).passed).toBe(true);
    expect(passes("total = 5", test).message).toBe("total deveria ser 6");
    expect(passes("print('total deveria ser 6')", test).message).toBe(
      "Seu código precisa definir `total`.",
    );
  });

  it("still checks a program that exits early", () => {
    expect(passes("raise SystemExit", assertion("assert False")).passed).toBe(false);
  });
});

describe("errors", () => {
  it.each([
    ["x = 1\nprint(y)", "Linha 2: O nome `y` não foi definido."],
    ["if True\n  pass", "Linha 1: Erro de sintaxe"],
    ["x = 1\n  y = 2", "Linha 2: Erro de indentação"],
    ["def f():\n    return 1 / 0\nf()", "Linha 2: Divisão por zero."],
    ["int(input())", "Linha 1: Seu programa chamou input() mais vezes"],
    ["import numpy", "Linha 1: O módulo `numpy` não está disponível"],
    ["def f():\n    f()\nf()", "Linha 2: Recursão sem fim"],
    ["while True:\n    print('a' * 100)", "imprimiu texto demais"],
    [
      "while True:\n    try:\n        print('a')\n    except Exception:\n        pass",
      "demais",
    ],
  ])("explains %j", (source, message) => {
    const report = run(source, []);

    expect(report.error).toContain(message);
    expect(report.error).not.toContain("Traceback");
    expect(report.output.length).toBeLessThanOrEqual(10_000);
  });

  it("fails the test of a program that breaks after printing the answer", () => {
    expect(passes("print(1)\nboom", output("1")).passed).toBe(false);
  });
});

describe("isolation between runs", () => {
  it.each([
    ["namespace", "x = 1", "print(x)", "`x` não foi definido"],
    ["files", "open('a.txt', 'w').write('1')", "open('a.txt')", "FileNotFoundError"],
  ])("does not leak the %s", (_what, first, second, message) => {
    expect(run(first, []).error).toBeUndefined();

    expect(run(second, []).error).toContain(message);
  });

  it.each([
    ["builtins", "import builtins\nbuiltins.len = None", "len([])"],
    [
      "modules",
      "import math\nmath.answer = 1",
      "import sys\nassert 'a' not in sys.modules",
    ],
    [
      "own modules",
      "open('mine.py', 'w').write('v = 1')\nimport mine",
      "import sys\nassert 'mine' not in sys.modules",
    ],
  ])("restores the %s", (_what, first, second) => {
    expect(run(first, []).error).toBeUndefined();

    expect(run(second, []).error).toBeUndefined();
  });
});

describe("access to JavaScript", () => {
  it.each([
    "import js",
    "import pyodide_js",
    "from pyodide.code import run_js",
    "import _pyodide_core",
    "import sys\ndel sys.modules['js']\nimport js",
    "__import__('j' + 's')",
  ])("is blocked for %j", (source) => {
    expect(run(source, []).error).toMatch(/O módulo `\w+(\.\w+)*` não está disponível/);
  });
});
