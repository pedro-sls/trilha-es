import { z } from "zod";
import { SLUG_PATTERN } from "@/domain/progress";
import type { CodeLanguage, TopicId } from "@/domain/topic";

const text = z.string().trim().min(1);
const code = z.string().min(1);
/** Repeated items would confuse readers, who could not tell them apart. */
const distinctTexts = z.array(text).refine(isDistinct, "há textos repetidos");
const TOPIC_ID = new RegExp(`^${SLUG_PATTERN}/${SLUG_PATTERN}$`);
const slug = z
  .string()
  .regex(new RegExp(`^${SLUG_PATTERN}$`), "use o formato nome-com-hifens");
const topicRef = z.custom<TopicId>(
  (value) => typeof value === "string" && TOPIC_ID.test(value),
  "use o formato <matéria>/<tópico>",
);

const bookSchema = z.strictObject({
  author: text,
  title: text,
  publisher: text.optional(),
  year: z.int().optional(),
});

export const curriculumSchema = z.strictObject({
  source: text,
  disciplines: z.array(
    z.strictObject({
      code: z.int().positive(),
      slug,
      name: text,
      semester: z.int().positive(),
      hours: z.int().positive(),
      prerequisites: z.array(z.int().positive()),
      note: text.optional(),
    }),
  ),
});

export const planSchema = z.strictObject({
  syllabus: text,
  plannedTopics: distinctTexts,
  basicBibliography: z.array(bookSchema),
});

export const frontmatterSchema = z.strictObject({
  title: text,
  summary: text,
  estimatedMinutes: z.int().positive(),
  requires: z.array(topicRef).default([]),
  references: z.array(bookSchema).default([]),
});

const quizSchema = z
  .strictObject({
    id: slug,
    prompt: text,
    options: distinctTexts.min(2),
    answerIndex: z.int().nonnegative(),
    explanation: text,
  })
  .refine((question) => question.answerIndex < question.options.length, {
    path: ["answerIndex"],
    message: "não corresponde a nenhuma das opções",
  });

const stdin = z.array(z.string()).default([]);

const codeTestSchema = z.discriminatedUnion("kind", [
  z.strictObject({
    kind: z.literal("output"),
    name: text,
    stdin,
    expectedOutput: z.string(),
    query: code.optional(),
  }),
  z.strictObject({ kind: z.literal("assertion"), name: text, stdin, code }),
]);

const codeExerciseSchema = z
  .strictObject({
    id: slug,
    language: z.enum(["python", "javascript", "html", "sql"]).default("python"),
    title: text,
    prompt: text,
    starterCode: z.string(),
    hints: distinctTexts.min(2),
    setup: code.optional(),
    solution: code,
    solutionExplanation: text,
    tests: z
      .array(codeTestSchema)
      .min(1)
      .refine(
        (tests) => isDistinct(tests.map(({ name }) => name)),
        "há nomes repetidos",
      ),
  })
  .superRefine(checkLanguageRules);

const practiceSchema = z.strictObject({
  id: slug,
  title: text,
  prompt: text,
  hints: distinctTexts.min(2),
  solution: text,
});

export const exercisesSchema = z.strictObject({
  quiz: z.array(quizSchema),
  code: z.array(codeExerciseSchema),
  practice: z.array(practiceSchema).default([]),
});

interface LanguageFields {
  readonly language: CodeLanguage;
  readonly setup?: string;
  readonly tests: readonly z.output<typeof codeTestSchema>[];
}

/** What each language's runner supports. */
function checkLanguageRules(exercise: LanguageFields, context: z.RefinementCtx) {
  const { language, setup, tests } = exercise;
  const reject = (path: PropertyKey[], message: string) =>
    context.addIssue({ code: "custom", path, message });

  if (language === "sql" && setup === undefined) {
    reject(["setup"], "obrigatório em exercícios de sql");
  }
  if (language !== "sql" && setup !== undefined) {
    reject(["setup"], "só existe em exercícios de sql");
  }
  tests.forEach((test, index) => {
    const at = (field: string) => ["tests", index, field];
    if (language === "html" && test.kind !== "assertion") {
      reject(at("kind"), "exercícios de html só aceitam testes assertion");
    }
    if (language === "sql" && test.kind !== "output") {
      reject(at("kind"), "exercícios de sql só aceitam testes output");
    }
    if (language !== "sql" && test.kind === "output" && test.query !== undefined) {
      reject(at("query"), "só existe em exercícios de sql");
    }
    if (language !== "python" && test.stdin.length > 0) {
      reject(at("stdin"), "só existe em exercícios de python");
    }
  });
}

function isDistinct(values: readonly string[]): boolean {
  return new Set(values).size === values.length;
}
