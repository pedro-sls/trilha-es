import { expect, test } from "@playwright/test";
import { publishedExercises } from "../support/exercises";

const [first] = publishedExercises("sql");

test("a student solves a SQL exercise in the browser", async ({ page }) => {
  test.skip(!first, "No SQL exercise published yet.");
  test.slow();
  const [discipline, folder] = first.label.split("#")[0].split("/");
  await page.goto(`/materias/${discipline}/${folder.replace(/^\d+-/, "")}/`);
  const card = page
    .getByRole("article")
    .filter({ has: page.getByRole("heading", { name: first.exercise.title }) })
    .last();
  await card.getByRole("button", { name: "Resolver no navegador" }).click();
  const editor = card.getByRole("textbox", { name: /Código de/ });
  const runButton = card.getByRole("button", { name: "Executar" });

  await editor.fill("SELECT * FROM tabela_que_nao_existe;");
  await runButton.click();
  await expect(card.getByText(/tabela_que_nao_existe.*não existe/).first()).toBeVisible(
    {
      timeout: 60_000,
    },
  );
  await editor.fill(first.exercise.solution);
  await runButton.click();
  await expect(card.getByText(/Tudo certo/)).toBeVisible();
});
