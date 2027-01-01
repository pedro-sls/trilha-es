import { expect, type Page } from "@playwright/test";
import { buildSync } from "esbuild";
import type { CodeRunReport } from "@/application/ports";
import type { CodeTest } from "@/domain/topic";

type Kind = "javascript" | "html";

declare global {
  interface Window {
    runSandboxed(
      kind: Kind,
      source: string,
      tests: readonly CodeTest[],
    ): Promise<CodeRunReport>;
  }
}

/** The same runner the site uses, exposed to the test through the home page. */
const [bundle] = buildSync({
  stdin: {
    contents: `
      import { SandboxCodeRunner } from "@/infrastructure/code-runners/sandbox/sandbox-code-runner";
      import { openSandbox } from "@/infrastructure/code-runners/sandbox/sandbox-frame";
      window.runSandboxed = (kind, source, tests) =>
        new SandboxCodeRunner(kind, openSandbox).run(source, { tests });
    `,
    resolveDir: process.cwd(),
    loader: "ts",
  },
  bundle: true,
  format: "iife",
  tsconfig: "tsconfig.json",
  write: false,
}).outputFiles;

export async function openRunners(page: Page): Promise<void> {
  await page.goto("/");
  await page.addScriptTag({ content: bundle.text });
  await expect
    .poll(() => page.evaluate(() => typeof window.runSandboxed))
    .toBe("function");
}

export function run(
  page: Page,
  kind: Kind,
  source: string,
  tests: readonly CodeTest[],
): Promise<CodeRunReport> {
  return page.evaluate((args) => window.runSandboxed(...args), [
    kind,
    source,
    tests,
  ] as const);
}

export const assertion = (code: string): CodeTest => ({
  kind: "assertion",
  name: "verificação",
  stdin: [],
  code,
});
