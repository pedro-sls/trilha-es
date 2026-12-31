import {
  exerciseItem,
  isProgressItemId,
  MAX_PROGRESS_ITEM_LENGTH,
  SLUG_PATTERN,
  topicItem,
} from "@/domain/progress";
import { topicId, type Topic, type TopicId, type TopicSummary } from "@/domain/topic";
import { ContentError } from "./content-error";
import {
  displayPath,
  listEntries,
  parseDocument,
  readText,
  validate,
  type ContentFile,
} from "./documents";
import { parseMarkdown } from "./markdown";
import { exercisesSchema, frontmatterSchema } from "./schemas";
import { splitSections, type Sections } from "./sections";

const FOLDER = new RegExp(`^(\\d{2})-(${SLUG_PATTERN})$`);
const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;

/** A validated topic whose markdown has not been rendered yet. */
export interface TopicSource {
  readonly summary: TopicSummary;
  readonly file: string;
  readonly sections: Sections;
  readonly details: Pick<Topic, "references" | "quiz" | "codeExercises">;
}

/** Loads `topics/<discipline>/`, ordered by folder number. */
export async function loadDisciplineTopics(
  root: string,
  disciplineSlug: string,
): Promise<TopicSource[]> {
  const directory = { root, path: `topics/${disciplineSlug}` };
  const topics: TopicSource[] = [];

  for (const entry of await listEntries(directory)) {
    const folder = { root, path: `${directory.path}/${entry.name}` };
    const match = entry.isDirectory() ? FOLDER.exec(entry.name) : null;
    if (!match) {
      throw new ContentError(
        displayPath(folder),
        "pasta",
        "esperada uma pasta no padrão NN-nome-do-topico",
      );
    }
    const [, order, slug] = match;
    assertNewTopic(folder, topics, Number(order), slug);
    topics.push(await loadTopic(folder, disciplineSlug, Number(order), slug));
  }
  return topics;
}

function assertNewTopic(
  folder: ContentFile,
  topics: readonly TopicSource[],
  order: number,
  slug: string,
): void {
  if (topics.some((topic) => topic.summary.order === order)) {
    throw new ContentError(displayPath(folder), "ordem", `número ${order} repetido`);
  }
  if (topics.some((topic) => topic.summary.slug === slug)) {
    throw new ContentError(displayPath(folder), "id", `tópico "${slug}" repetido`);
  }
}

async function loadTopic(
  folder: ContentFile,
  disciplineSlug: string,
  order: number,
  slug: string,
): Promise<TopicSource> {
  const textFile = { root: folder.root, path: `${folder.path}/topic.md` };
  const source = await readText(textFile);
  const match = FRONTMATTER.exec(source);
  if (!match) {
    throw new ContentError(displayPath(textFile), "frontmatter", "bloco --- ausente");
  }
  const { references, ...frontmatter } = validate(
    textFile,
    frontmatterSchema,
    parseDocument(textFile, match[1]),
  );
  const body = parseMarkdown(source.slice(match[0].length));
  const id = topicId(disciplineSlug, slug);
  assertStorable(displayPath(folder), topicItem(id));

  return {
    summary: { ...frontmatter, id, slug, disciplineSlug, order },
    file: displayPath(textFile),
    sections: splitSections(displayPath(textFile), body),
    details: { references, ...(await loadExercises(folder, id)) },
  };
}

/** Slugs are already validated, so only the length can still be wrong. */
function assertStorable(file: string, item: string): void {
  if (!isProgressItemId(item)) {
    const reason = `"${item}" passa de ${MAX_PROGRESS_ITEM_LENGTH} caracteres`;
    throw new ContentError(file, "id", reason);
  }
}

async function loadExercises(folder: ContentFile, topic: TopicId) {
  const file = { root: folder.root, path: `${folder.path}/exercises.yaml` };
  const data = parseDocument(file, await readText(file));
  const { quiz, code } = validate(file, exercisesSchema, data);

  const seen = new Set<string>();
  for (const [group, items] of Object.entries({ quiz, code })) {
    items.forEach(({ id }, index) => {
      if (seen.has(id)) {
        const field = `${group}[${index}].id`;
        throw new ContentError(displayPath(file), field, `"${id}" repetido`);
      }
      seen.add(id);
      assertStorable(displayPath(file), exerciseItem(topic, id));
    });
  }
  return { quiz, codeExercises: code };
}

/** Every `requires` must point to an existing topic without forming a cycle. */
export function assertValidRequirements(topics: readonly TopicSource[]): void {
  const byId = new Map(topics.map((topic) => [topic.summary.id, topic]));
  const checked = new Set<TopicId>();

  function visit(topic: TopicSource, trail: readonly TopicId[]): void {
    const { id, requires } = topic.summary;
    if (checked.has(id)) return;

    requires.forEach((requiredId, index) => {
      const fail = (reason: string) => {
        throw new ContentError(topic.file, `requires[${index}]`, reason);
      };
      if (requiredId === id) fail("o tópico não pode exigir a si mesmo");
      const required = byId.get(requiredId);
      if (!required) return fail(`tópico inexistente: ${requiredId}`);
      if (trail.includes(requiredId)) {
        fail(`ciclo de pré-requisitos: ${[...trail, id, requiredId].join(" -> ")}`);
      }
      visit(required, [...trail, id]);
    });
    checked.add(id);
  }

  topics.forEach((topic) => visit(topic, []));
}
