import type { CodeLanguage } from "@/domain/topic";

export const LANGUAGE_LABELS: Record<CodeLanguage, string> = {
  python: "Python",
  javascript: "JavaScript",
  html: "HTML",
  sql: "SQL",
};

/** Shown under the exercises of a topic: what runs, and where. */
export const LANGUAGE_NOTES: Record<CodeLanguage, string> = {
  python: "O Python roda no seu navegador.",
  javascript: "O JavaScript roda no seu navegador.",
  html: "A página é montada no seu navegador.",
  sql: "O banco SQLite roda no seu navegador.",
};
