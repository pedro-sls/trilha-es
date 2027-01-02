import { readdirSync, readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { parse } from "yaml";

const TOPIC = "/materias/introducao-a-programacao/algoritmos/";
const JAVASCRIPT_TOPIC = "programacao-para-web-2/01-linguagem-de-script-e-padroes";
const HTML_TOPIC = "programacao-para-web-1/02-documento-html";
const FORMULA_TOPIC =
  "arquitetura-e-organizacao-de-computadores/01-conceitos-e-historia";

interface ExerciseFile {
  code: { language?: string; title: string; solution: string }[];
  practice?: { title: string }[];
}

/** Titles and solutions come from the content, so editing it keeps the tests valid. */
function exercisesOf(folder: string): ExerciseFile {
  return parse(readFileSync(`content/topics/${folder}/exercises.yaml`, "utf8"));
}

/** The folder carries the order (`01-`), the address does not. */
function pathOf(folder: string): string {
  return `/materias/${folder.replace(/\/\d+-/, "/")}/`;
}

const PAGES = [
  "/",
  "/materias/introducao-a-programacao/",
  "/materias/sociologia/",
  TOPIC,
  pathOf(FORMULA_TOPIC),
  pathOf(HTML_TOPIC),
  "/materias/algebra-linear/sistemas-lineares/",
  // Quiz options made only of formulas, and one with code wider than a phone.
  "/materias/calculo-diferencial-e-integral-1/funcoes-elementares-e-graficos/",
  "/materias/programacao-para-web-2/api-dom/",
  "/sobre/",
  "/privacidade/",
  "/nao-existe/",
];
const WIDTHS = [360, 768, 1440];

/**
 * Empties the editor through its own keymap before filling it: on a slow machine
 * a bare `fill` can insert next to the old code instead of replacing it.
 */
async function replaceCode(editor: Locator, code: string) {
  await editor.press("ControlOrMeta+a");
  await editor.press("Delete");
  await editor.fill(code);
}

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
  const scan = new AxeBuilder({ page }).withTags([
    "wcag2a",
    "wcag2aa",
    "wcag21aa",
    "wcag22aa",
  ]);
  // Firefox gives inline formulas a zero client size, which axe reads as scrollable.
  if (page.context().browser()?.browserType().name() === "firefox") {
    scan.disableRules("scrollable-region-focusable");
  }
  const { violations } = await scan.analyze();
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
  const editor = page.getByRole("textbox", { name: /Código de/ });
  const run = page.getByRole("button", { name: "Executar" });

  async function runCode(code: string) {
    await replaceCode(editor, code);
    await run.click();
  }

  await test.step("opens the editor without trapping the keyboard", async () => {
    await page.goto(TOPIC);
    await page.getByRole("button", { name: "Resolver no navegador" }).first().click();
    await editor.press("Tab");
    await expect(editor).not.toBeFocused();
  });

  await test.step("fails with the starter code", async () => {
    await run.click();
    await expect(page.getByText(/de \d+ testes passaram/)).toBeVisible({
      timeout: 60_000,
    });
  });

  await test.step("passes with a correct program", async () => {
    await runCode(
      "pago = int(input())\npreco = int(input())\ntroco = pago - preco\nprint(troco)",
    );
    await expect(page.getByText(/Tudo certo/)).toBeVisible({ timeout: 60_000 });
    await expect(page.getByText("✓ Resolvido")).toBeVisible();
  });

  await test.step("interrupts an endless loop and keeps working", async () => {
    await runCode("while True:\n    pass");
    await expect(page.getByText(/foi interrompido/).first()).toBeVisible({
      timeout: 30_000,
    });
    await runCode("print(0)");
    await expect(page.getByText(/1 de 3 testes passaram/)).toBeVisible({
      timeout: 60_000,
    });
  });

  await expectAccessible(page);
  expect(problems).toEqual([]);
});

/** The first written topic in curriculum order, where a newcomer should start. */
function firstTopic(): { disciplineName: string; path: string } {
  const { disciplines } = JSON.parse(
    readFileSync("content/curriculum.json", "utf8"),
  ) as { disciplines: { slug: string; name: string }[] };
  const written = new Set(readdirSync("content/topics"));
  const { slug, name } = disciplines.find((item) => written.has(item.slug))!;
  const [folder] = readdirSync(`content/topics/${slug}`).toSorted();
  return { disciplineName: name, path: pathOf(`${slug}/${folder}`) };
}

test("the home page leads a newcomer to the first topic", async ({ page }) => {
  const { disciplineName, path } = firstTopic();
  await page.goto("/");

  await page.getByRole("link", { name: `Comece por ${disciplineName}` }).click();

  await expect(page).toHaveURL(path);
});

test("a visitor learns the content is under review and can review a topic", async ({
  page,
}) => {
  const response = await page.goto(TOPIC);

  expect(response?.headers()["x-robots-tag"]).toBe("noindex");
  await expect(page.getByText("Versão em avaliação.")).toBeVisible();
  const form = page.getByRole("link", { name: "Avaliar este tópico" });
  const address = new URL((await form.getAttribute("href"))!);
  const title = await page.getByRole("heading", { level: 1 }).innerText();
  expect(address.host).toBe("docs.google.com");
  expect([...address.searchParams.values()]).toContain(
    `Introdução à Programação: ${title}`,
  );
});

test("the header fits one line on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");

  const header = await page.getByRole("banner").boundingBox();

  expect(header?.height).toBeLessThan(72);
});

/** Opens the first exercise in `language` and returns it with its card. */
async function openExercise(page: Page, folder: string, language: string) {
  const exercise = exercisesOf(folder).code.find((item) => item.language === language)!;
  await page.goto(pathOf(folder));
  const card = page.locator("article article").filter({
    has: page.getByRole("heading", { name: exercise.title, exact: true }),
  });
  await card.getByRole("button", { name: "Resolver no navegador" }).click();
  return { exercise, card };
}

for (const [language, folder] of [
  ["javascript", JAVASCRIPT_TOPIC],
  ["html", HTML_TOPIC],
]) {
  test(`a student solves a ${language} exercise`, async ({ page }) => {
    test.slow();
    const problems = watchForProblems(page);
    const { exercise, card } = await openExercise(page, folder, language);

    await replaceCode(card.getByRole("textbox"), exercise.solution);
    await card.getByRole("button", { name: "Executar" }).click();

    await expect(card.getByText(/Tudo certo/)).toBeVisible({ timeout: 30_000 });
    if (language === "html") {
      await expect(card.getByTitle("Prévia da sua página")).toBeVisible();
    }
    await expectAccessible(page);
    expect(problems).toEqual([]);
  });
}

test("formulas render and a practice exercise can be marked as done", async ({
  page,
}) => {
  const [practice] = exercisesOf(FORMULA_TOPIC).practice!;
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto(pathOf(FORMULA_TOPIC));
  await expect(page.locator("math").first()).toBeVisible();

  const card = page.locator("article article").filter({
    has: page.getByRole("heading", { name: practice.title, exact: true }),
  });
  await card.getByRole("button", { name: "Marcar como feito" }).click();
  await page.reload();

  await expect(card.getByRole("button", { name: "✓ Feito" })).toBeVisible();
});
