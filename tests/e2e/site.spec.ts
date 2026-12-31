import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const TOPIC = "/materias/introducao-a-programacao/algoritmos/";
const PAGES = [
  "/",
  "/materias/introducao-a-programacao/",
  "/materias/sociologia/",
  TOPIC,
  "/sobre/",
  "/privacidade/",
  "/nao-existe/",
];
const WIDTHS = [360, 768, 1440];

/** Collects script errors and Content-Security-Policy violations. */
function watchForProblems(page: Page): string[] {
  const problems: string[] = [];
  page.on("pageerror", (error) => problems.push(error.message));
  page.on("console", (message) => {
    const isExpected404 = message.text().includes("status of 404");
    if (message.type() === "error" && !isExpected404) problems.push(message.text());
  });
  return problems;
}

async function expectAccessible(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(violations).toEqual([]);
}

for (const colorScheme of ["light", "dark"] as const) {
  for (const width of WIDTHS) {
    test(`pages are accessible and fit ${width}px in ${colorScheme}`, async ({
      page,
    }) => {
      test.slow();
      const problems = watchForProblems(page);
      await page.emulateMedia({ colorScheme });
      await page.setViewportSize({ width, height: 900 });
      for (const path of PAGES) {
        await page.goto(path);
        await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(overflow, `horizontal scroll on ${path}`).toBeLessThanOrEqual(0);
        await expectAccessible(page);
      }
      expect(problems).toEqual([]);
    });
  }
}

test("the map shows what a discipline requires and unlocks", async ({ page }) => {
  await page.goto("/");

  await page
    .getByRole("button", { name: "Ligações de Algoritmos e Estruturas de Dados" })
    .click();

  await expect(
    page.getByText(/Algoritmos e Estruturas de Dados exige Introdução à Programação/),
  ).toBeVisible();
  await expectAccessible(page);
});

test("search finds a topic and opens it", async ({ page }) => {
  await page.goto("/");

  await page.keyboard.press("Control+k");
  await page.getByRole("combobox").fill("algoritmos e programacao");
  await expect(page.getByRole("option").first()).toBeVisible();
  await expectAccessible(page);
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL(/\/materias\/.+/);
});

test("the chosen theme survives a reload", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");

  await page.getByRole("button", { name: /Alternar entre tema/ }).click();
  await page.reload();

  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("a studied topic stays marked", async ({ page }) => {
  await page.goto(TOPIC);

  await page.getByRole("button", { name: "Marcar como estudado" }).click();
  await page.reload();

  await expect(page.getByRole("button", { name: "Desmarcar" })).toBeVisible();
});

test("a student solves a code exercise in the browser", async ({ page }) => {
  test.slow();
  const problems = watchForProblems(page);
  await page.goto(TOPIC);
  await page.getByRole("button", { name: "Resolver no navegador" }).first().click();
  const editor = page.getByRole("textbox", { name: /Código de/ });

  await editor.press("Tab");
  await expect(editor).not.toBeFocused();

  await page.getByRole("button", { name: "Executar" }).click();
  await expect(page.getByText(/de \d+ testes passaram/)).toBeVisible({
    timeout: 60_000,
  });

  await editor.fill(
    "pago = int(input())\npreco = int(input())\ntroco = pago - preco\nprint(troco)",
  );
  await page.getByRole("button", { name: "Executar" }).click();
  await expect(page.getByText(/Tudo certo/)).toBeVisible({ timeout: 60_000 });
  await expect(page.getByText("✓ Resolvido")).toBeVisible();

  await editor.fill("while True:\n    pass");
  await page.getByRole("button", { name: "Executar" }).click();
  await expect(page.getByText(/foi interrompido/).first()).toBeVisible({
    timeout: 30_000,
  });

  await editor.fill("print(0)");
  await page.getByRole("button", { name: "Executar" }).click();
  await expect(page.getByText(/1 de 3 testes passaram/)).toBeVisible({
    timeout: 60_000,
  });
  await expectAccessible(page);
  expect(problems).toEqual([]);
});
