import { copyFile, mkdir, rm } from "node:fs/promises";

// The site serves its own copy of each runtime, so running code needs no third party.
const RUNTIMES = [
  {
    source: "node_modules/pyodide",
    target: "public/pyodide",
    files: [
      "pyodide.mjs",
      "pyodide.asm.mjs",
      "pyodide.asm.wasm",
      "python_stdlib.zip",
      "pyodide-lock.json",
    ],
  },
  {
    source: "node_modules/sql.js/dist",
    target: "public/sqlite",
    files: ["sql-wasm-browser.wasm"],
  },
];

async function main(): Promise<void> {
  for (const { source, target, files } of RUNTIMES) {
    await rm(target, { recursive: true, force: true });
    await mkdir(target, { recursive: true });
    await Promise.all(
      files.map((file) => copyFile(`${source}/${file}`, `${target}/${file}`)),
    );
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
