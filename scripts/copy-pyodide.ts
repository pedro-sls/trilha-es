import { copyFile, mkdir, rm } from "node:fs/promises";

// The site serves its own copy of Python, so running code needs no third party.
const RUNTIME_FILES = [
  "pyodide.mjs",
  "pyodide.asm.mjs",
  "pyodide.asm.wasm",
  "python_stdlib.zip",
  "pyodide-lock.json",
];
const SOURCE = "node_modules/pyodide";
const TARGET = "public/pyodide";

async function main(): Promise<void> {
  await rm(TARGET, { recursive: true, force: true });
  await mkdir(TARGET, { recursive: true });
  await Promise.all(
    RUNTIME_FILES.map((file) => copyFile(`${SOURCE}/${file}`, `${TARGET}/${file}`)),
  );
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
