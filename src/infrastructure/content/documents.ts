import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import { z } from "zod";
import { ContentError } from "./content-error";

/** Content files are addressed relative to the root, so errors are readable. */
export interface ContentFile {
  readonly root: string;
  readonly path: string;
}

export function displayPath(file: ContentFile): string {
  return `content/${file.path}`;
}

export async function readText(file: ContentFile): Promise<string> {
  try {
    return await readFile(path.join(file.root, file.path), "utf8");
  } catch (error) {
    if (!isMissing(error)) throw error;
    throw new ContentError(displayPath(file), "arquivo", "não encontrado");
  }
}

/** Visible entries of a content directory; a missing directory is empty. */
export async function listEntries(file: ContentFile) {
  try {
    const entries = await readdir(path.join(file.root, file.path), {
      withFileTypes: true,
    });
    return entries
      .filter((entry) => !entry.name.startsWith("."))
      .sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    if (!isMissing(error)) throw error;
    return [];
  }
}

export function parseDocument(file: ContentFile, source: string): unknown {
  try {
    return parseYaml(source);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new ContentError(displayPath(file), "sintaxe", reason);
  }
}

export function validate<Schema extends z.ZodType>(
  file: ContentFile,
  schema: Schema,
  data: unknown,
): z.output<Schema> {
  const result = schema.safeParse(data, { error: z.locales.ptBR().localeError });
  if (result.success) return result.data;

  const [issue] = result.error.issues;
  const keys = issue.code === "unrecognized_keys" ? issue.keys.slice(0, 1) : [];
  const field = formatField([...issue.path, ...keys]);
  throw new ContentError(displayPath(file), field, issue.message);
}

function formatField(segments: readonly PropertyKey[]): string {
  const field = segments
    .map((part) => (typeof part === "number" ? `[${part}]` : `.${String(part)}`))
    .join("");
  return field.replace(/^\./, "") || "(raiz)";
}

function isMissing(error: unknown): boolean {
  return error instanceof Error && "code" in error && error.code === "ENOENT";
}
