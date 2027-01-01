import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { parse } from "yaml";
import type { CodeExercise, CodeLanguage, CodeTest } from "@/domain/topic";

const TOPICS = resolve("content/topics");

export interface PublishedExercise {
  readonly label: string;
  readonly exercise: CodeExercise;
}

/** Fills in the fields the content files may leave out. */
function complete(raw: CodeExercise): CodeExercise {
  return {
    ...raw,
    language: raw.language ?? "python",
    tests: raw.tests.map((test): CodeTest => ({ ...test, stdin: test.stdin ?? [] })),
  };
}

/** A file the content loader would reject is reported by its own tests. */
function codeExercisesIn(file: string): readonly CodeExercise[] {
  try {
    const { code } = parse(readFileSync(file, "utf8")) as { code?: CodeExercise[] };
    return (code ?? []).map(complete);
  } catch {
    return [];
  }
}

/**
 * Code exercises of one language found in `content/`. `shard` splits them into
 * groups that different test files can run in parallel.
 */
export function publishedExercises(
  language: CodeLanguage,
  shard = { index: 0, total: 1 },
): PublishedExercise[] {
  if (!existsSync(TOPICS)) return [];
  return readdirSync(TOPICS, { recursive: true, encoding: "utf8" })
    .filter((path) => path.endsWith("exercises.yaml"))
    .sort()
    .filter((_, position) => position % shard.total === shard.index)
    .flatMap((path) => {
      const file = join(TOPICS, path);
      const topic = relative(TOPICS, dirname(file)).replaceAll("\\", "/");
      return codeExercisesIn(file).map((exercise) => ({
        label: `${topic}#${exercise.id}`,
        exercise,
      }));
    })
    .filter(({ exercise }) => exercise.language === language);
}
