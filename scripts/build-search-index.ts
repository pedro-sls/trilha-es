import { mkdir, writeFile } from "node:fs/promises";
import { buildSearchDocuments } from "@/application/search";
import { contentRepository } from "@/composition/content";

async function main(): Promise<void> {
  const documents = await buildSearchDocuments(contentRepository);
  await mkdir("public", { recursive: true });
  await writeFile("public/search-index.json", JSON.stringify(documents));
  console.log(`Search index: ${documents.length} documents`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
