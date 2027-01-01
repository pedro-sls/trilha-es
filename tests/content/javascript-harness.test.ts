import { describe, expect, it } from "vitest";
import type { CodeTest } from "@/domain/topic";
import { runJavaScript } from "../support/javascript-harness";

const output = (expectedOutput: string): CodeTest => ({
  kind: "output",
  name: "saída",
  stdin: [],
  expectedOutput,
});

const assertion = (code: string): CodeTest => ({
  kind: "assertion",
  name: "verificação",
  stdin: [],
  code,
});

const check = async (source: string, test: CodeTest) =>
  (await runJavaScript(source, [test])).results[0];

describe("JavaScript harness", () => {
  it("compares what console.log showed, with await at the top", async () => {
    const source = 'const n = await Promise.resolve(2);\nconsole.log("n =", n, true);';

    expect((await check(source, output("n = 2 true"))).passed).toBe(true);
  });

  it("lets assertions use the names of the program", async () => {
    const test = assertion('check(total === 6, "total deveria ser 6")');

    expect((await check("const total = 6;", test)).passed).toBe(true);
    expect((await check("const total = 5;", test)).message).toBe("total deveria ser 6");
    expect((await check("", test)).message).toContain("`total` não foi definido");
  });

  it("does not pass a program that leaves before the test", async () => {
    const result = await check("return;", assertion("check(false)"));

    expect(result.message).toContain("`return`");
  });

  it("keeps the program from posting its own result", async () => {
    const source = 'self?.postMessage({ output: "1" });';
    const report = await runJavaScript(source, [output("1")]);

    expect(report.results[0].passed).toBe(false);
  });

  it.each([
    ["const = 1", "Erro de sintaxe"],
    ["console.log(idade)", "O nome `idade` não foi definido"],
    ["null.x", "tipo incompatível"],
    ["function f() { f() }\nf()", "Recursão sem fim"],
    ["while (true) console.log('a'.repeat(100))", "imprimiu texto demais"],
    ['throw new Error("opa")', "opa"],
  ])("explains %j", async (source, message) => {
    expect((await runJavaScript(source, [])).error).toContain(message);
  });
});
