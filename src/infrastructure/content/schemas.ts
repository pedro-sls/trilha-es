import { z } from "zod";
import { SLUG_PATTERN } from "@/domain/progress";
import type { TopicId } from "@/domain/topic";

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

const testBase = { name: text, stdin: z.array(z.string()) };

const codeExerciseSchema = z.strictObject({
  id: slug,
  title: text,
  prompt: text,
  starterCode: z.string(),
  hints: distinctTexts.min(2),
  solution: code,
  solutionExplanation: text,
  tests: z
    .array(
      z.discriminatedUnion("kind", [
        z.strictObject({
          kind: z.literal("output"),
          ...testBase,
          expectedOutput: z.string(),
        }),
        z.strictObject({ kind: z.literal("assertion"), ...testBase, code }),
      ]),
    )
    .min(1)
    .refine((tests) => isDistinct(tests.map(({ name }) => name)), "há nomes repetidos"),
});

export const exercisesSchema = z.strictObject({
  quiz: z.array(quizSchema),
  code: z.array(codeExerciseSchema),
});

function isDistinct(values: readonly string[]): boolean {
  return new Set(values).size === values.length;
}
