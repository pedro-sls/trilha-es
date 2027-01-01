import {
  isProgressItemId,
  MAX_PROGRESS_ITEM_LENGTH,
  SLUG_PATTERN,
  topicItem,
} from "@/domain/progress";
import {
  topicId,
  type BookReference,
  type TopicId,
  type TopicSummary,
} from "@/domain/topic";
import { ContentError } from "./content-error";
import {
  displayPath,
  listEntries,
  parseDocument,
  readText,
  validate,
  type ContentFile,
} from "./documents";
import { frontmatterSchema } from "./schemas";

const FOLDER = new RegExp(`^(\\d{2})-(${SLUG_PATTERN})$`);
export const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;

/** What the index knows about a topic without reading its texts. */
export interface TopicEntry {
  readonly summary: TopicSummary;
  readonly references: readonly BookReference[];
  readonly folder: ContentFile;
}

/** Loads `topics/<discipline>/`, ordered by folder number. */
export async function loadDisciplineTopics(
  root: string,
  disciplineSlug: string,
): Promise<TopicEntry[]> {
  const directory = { root, path: `topics/${disciplineSlug}` };
  const topics: TopicEntry[] = [];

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
    topics.push(await indexTopic(folder, disciplineSlug, Number(order), slug));
  }
  return topics;
}

function assertNewTopic(
  folder: ContentFile,
  topics: readonly TopicEntry[],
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

async function indexTopic(
  folder: ContentFile,
  disciplineSlug: string,
  order: number,
  slug: string,
): Promise<TopicEntry> {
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
  const id = topicId(disciplineSlug, slug);
  assertStorable(displayPath(folder), topicItem(id));

  return {
    summary: { ...frontmatter, id, slug, disciplineSlug, order },
    references,
    folder,
  };
}

/** Slugs are already validated, so only the length can still be wrong. */
export function assertStorable(file: string, item: string): void {
  if (!isProgressItemId(item)) {
    const reason = `"${item}" passa de ${MAX_PROGRESS_ITEM_LENGTH} caracteres`;
    throw new ContentError(file, "id", reason);
  }
}

/** Every `requires` must point to an existing topic without forming a cycle. */
export function assertValidRequirements(topics: readonly TopicEntry[]): void {
  const byId = new Map(topics.map((topic) => [topic.summary.id, topic]));
  const checked = new Set<TopicId>();

  function visit(topic: TopicEntry, trail: readonly TopicId[]): void {
    const { id, requires } = topic.summary;
    if (checked.has(id)) return;

    requires.forEach((requiredId, index) => {
      const fail = (reason: string) => {
        const file = displayPath({
          root: topic.folder.root,
          path: `${topic.folder.path}/topic.md`,
        });
        throw new ContentError(file, `requires[${index}]`, reason);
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
