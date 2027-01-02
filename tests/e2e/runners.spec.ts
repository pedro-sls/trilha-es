import { expect, test } from "@playwright/test";
import { assertion, openRunners, run } from "./sandbox";

test.beforeEach(({ page }) => openRunners(page));

const PAGE = `<style>h1 { color: red }</style>
<h1>Olá</h1>
<button onclick="this.textContent = 'clicado'">Botão</button>
<script>const total = 2; console.log("pronto");</script>`;

test("checks the page the student wrote", async ({ page }) => {
  const report = await run(page, "html", PAGE, [
    assertion(
      `check(getComputedStyle(document.querySelector("h1")).color === "rgb(255, 0, 0)")`,
    ),
    assertion(`document.querySelector("button").click();
      check(document.querySelector("button").textContent === "clicado" && total === 2)`),
    assertion(`check(document.querySelector("h2"), "Falta um h2.")`),
  ]);

  expect(report.output).toBe("pronto\n");
  expect(report.results.map((result) => result.passed)).toEqual([true, true, false]);
  expect(report.results[2].message).toBe("Falta um h2.");
});

test("reports an error in the script of the page", async ({ page, browserName }) => {
  const report = await run(page, "html", "<script>naoExiste()</script>", [
    assertion("check(true)"),
  ]);

  // WebKit hides the details of errors in a page with an opaque origin.
  expect(report.error).toContain(
    browserName === "webkit" ? "este navegador não diz qual" : "naoExiste",
  );
});

test("runs JavaScript and reports what it printed", async ({ page }) => {
  const source = "const n = await Promise.resolve(3);\nconsole.log(n * 2);";
  const report = await run(page, "javascript", source, [
    { kind: "output", name: "dobro", stdin: [], expectedOutput: "6" },
    assertion(`check(n === 3)`),
  ]);

  expect(report.results.map((result) => result.passed)).toEqual([true, true]);
});

const ENDLESS = [
  ["JavaScript", "javascript", "while (true) {}", "demorou demais"],
  // Stopped by the check inserted in the loops of the page's scripts.
  [
    "a script of the page",
    "html",
    "<script>while (true) {}</script>",
    "demorou demais",
  ],
  // Not inserted here: stopped because the browser runs the frame apart.
  [
    "an event attribute",
    "html",
    `<button onclick="while (true) {}">x</button>`,
    "demorou demais",
  ],
] as const;

for (const [where, kind, source, message] of ENDLESS) {
  test(`stops an endless loop in ${where} and keeps the page usable`, async ({
    page,
    browserName,
  }) => {
    test.skip(
      where === "an event attribute" && browserName !== "chromium",
      "Only Chromium runs the sandboxed frame apart from the page.",
    );
    test.slow();
    const report = await run(page, kind, source, [
      assertion("document.querySelector('button')?.click()"),
    ]);

    expect(report.error).toContain(message);
    await expect(page.locator("iframe")).toHaveCount(0);
    const next = await run(page, "javascript", "console.log(1)", []);
    expect(next.output).toBe("1\n");
  });
}
