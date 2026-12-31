import path from "node:path";
import type { ContentRepository } from "@/application/ports";
import { FileContentRepository } from "@/infrastructure/content/file-content-repository";

export const contentRepository: ContentRepository = new FileContentRepository(
  path.join(process.cwd(), "content"),
  // While developing, edits to the content must show up without a restart.
  { cache: process.env.NODE_ENV !== "development" },
);
