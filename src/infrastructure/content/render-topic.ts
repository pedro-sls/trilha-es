import type {
  CodeExercise,
  InlineHtml,
  PracticeExercise,
  QuizQuestion,
  SafeHtml,
  Topic,
} from "@/domain/topic";
import { ContentError } from "./content-error";
import { FormulaError } from "./formulas";
import { renderInline } from "./inline-text";
import type { TopicSource } from "./load-topic";
import { parseMarkdown, renderMarkdown } from "./markdown";

/** Turns every text of a topic into HTML, blaming broken formulas on their field. */
export async function renderTopic(source: TopicSource): Promise<Topic> {
  const { explanation, commonMistakes, industryUse } = source.sections;
  const section = (title: string, tree: typeof explanation) =>
    blame(source.file, title, () => renderMarkdown(tree));
  const { quiz, code, practice } = source.exercises;
  const file = source.exercisesFile;

  return {
    ...source.summary,
    sourcePath: source.file,
    references: source.references,
    explanation: await section("Explicação", explanation),
    commonMistakes: await section("Erros comuns", commonMistakes),
    industryUse: await section("No dia a dia das empresas", industryUse),
    quiz: quiz.map((item, index) => renderQuestion(file, `quiz[${index}]`, item)),
    codeExercises: code.map((item, index) =>
      renderCodeExercise(file, `code[${index}]`, item),
    ),
    practice: await Promise.all(
      practice.map((item, index) => renderPractice(file, `practice[${index}]`, item)),
    ),
  };
}

type Exercises = TopicSource["exercises"];

function renderQuestion(
  file: string,
  field: string,
  question: Exercises["quiz"][number],
): QuizQuestion {
  const inline = inlineRenderer(file, field);
  return {
    ...question,
    prompt: inline("prompt", question.prompt),
    options: question.options.map((option, i) => inline(`options[${i}]`, option)),
    explanation: inline("explanation", question.explanation),
  };
}

function renderCodeExercise(
  file: string,
  field: string,
  exercise: Exercises["code"][number],
): CodeExercise {
  const inline = inlineRenderer(file, field);
  return {
    ...exercise,
    prompt: inline("prompt", exercise.prompt),
    hints: exercise.hints.map((hint, i) => inline(`hints[${i}]`, hint)),
    solutionExplanation: inline("solutionExplanation", exercise.solutionExplanation),
  };
}

async function renderPractice(
  file: string,
  field: string,
  exercise: Exercises["practice"][number],
): Promise<PracticeExercise> {
  const inline = inlineRenderer(file, field);
  const block = (key: string, text: string): Promise<SafeHtml> =>
    blame(file, `${field}.${key}`, () => renderMarkdown(parseMarkdown(text)));
  return {
    ...exercise,
    prompt: await block("prompt", exercise.prompt),
    hints: exercise.hints.map((hint, i) => inline(`hints[${i}]`, hint)),
    solution: await block("solution", exercise.solution),
  };
}

function inlineRenderer(file: string, field: string) {
  return (key: string, text: string): InlineHtml => {
    try {
      return renderInline(text);
    } catch (error) {
      throw toContentError(file, `${field}.${key}`, error);
    }
  };
}

async function blame<T>(
  file: string,
  field: string,
  render: () => Promise<T>,
): Promise<T> {
  try {
    return await render();
  } catch (error) {
    throw toContentError(file, field, error);
  }
}

function toContentError(file: string, field: string, error: unknown): unknown {
  return error instanceof FormulaError
    ? new ContentError(file, field, error.message)
    : error;
}
