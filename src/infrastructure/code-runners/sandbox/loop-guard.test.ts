import { describe, expect, it } from "vitest";
import { GUARD_CALL, guardLoops } from "./loop-guard";

const script = (code: string) => `<p>for (;;)</p><script>${code}</script>`;

/** Runs the guarded script with a check that gives up after a few rounds. */
async function rounds(code: string): Promise<number> {
  const guarded = await guardLoops(script(code));
  const body = guarded.slice(guarded.indexOf("<script>") + 8, -"</script>".length);
  let count = 0;
  const guard = () => {
    if (++count > 5) throw new Error("stop");
  };
  try {
    new Function("__trilhaLoop", body)(guard);
  } catch {
    // Expected for endless loops.
  }
  return count;
}

describe("guardLoops", () => {
  it.each([
    "while (true) {}",
    "for (;;);",
    "do ; while (true)",
    "for (;;) for (;;);",
    "if (1) while (true) 1; else 2;",
    "const f = () => { for (const k in { a: 1 }) while (true) {} }; f()",
    "while (true) { try { null.x } catch {} }",
  ])("interrupts %j", async (code) => {
    expect(await rounds(code)).toBe(6);
  });

  it("changes only the loops inside scripts", async () => {
    const html = script("const a = 1;");

    expect(await guardLoops(html)).toBe(html);
    expect(await guardLoops("<p>while (true)</p>")).not.toContain(GUARD_CALL);
  });

  it("leaves a script it cannot read for the browser to report", async () => {
    const html = script("while (");

    expect(await guardLoops(html)).toBe(html);
  });
});
