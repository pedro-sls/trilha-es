import MiniSearch from "minisearch";
import type { Curriculum, Discipline } from "@/domain/curriculum";
import type { TopicSummary } from "@/domain/topic";
import type { ContentRepository } from "./ports";
import { disciplinePath, topicPath } from "./routes";

export interface SearchDocument {
  readonly id: string;
  readonly url: string;
  readonly title: string;
  readonly kind: "discipline" | "topic";
  readonly disciplineName: string;
  readonly text: string;
}

export type Search = (query: string) => readonly SearchDocument[];

/** Ignores accents, matches prefixes and forgives small typos. */
export function createSearch(documents: readonly SearchDocument[]): Search {
  const byId = new Map(documents.map((document) => [document.id, document]));
  const index = new MiniSearch<SearchDocument>({
    fields: ["title", "disciplineName", "text"],
    processTerm: normalize,
    searchOptions: {
      boost: { title: 4, disciplineName: 2 },
      prefix: true,
      // Short words have too many neighbours one letter away.
      fuzzy: (term) => (term.length > 3 ? 0.2 : false),
      combineWith: "AND",
    },
  });
  index.addAll(documents);

  return (query) => index.search(query).flatMap(({ id }) => byId.get(String(id)) ?? []);
}

function normalize(term: string): string {
  return term
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

/** One entry per discipline and per published topic. */
export async function buildSearchDocuments(
  repository: ContentRepository,
): Promise<SearchDocument[]> {
  const curriculum = await repository.getCurriculum();
  const topics = await repository.listTopics();

  return Promise.all([
    ...curriculum.disciplines.map((item) => disciplineDocument(repository, item)),
    ...topics.map((item) => topicDocument(repository, curriculum, item)),
  ]);
}

async function disciplineDocument(
  repository: ContentRepository,
  discipline: Discipline,
): Promise<SearchDocument> {
  const plan = await repository.findPlan(discipline.slug);
  return {
    id: `discipline:${discipline.slug}`,
    url: disciplinePath(discipline.slug),
    title: discipline.name,
    kind: "discipline",
    disciplineName: discipline.name,
    text: [plan?.syllabus, ...(plan?.plannedTopics ?? [])].join(" ").trim(),
  };
}

async function topicDocument(
  repository: ContentRepository,
  curriculum: Curriculum,
  summary: TopicSummary,
): Promise<SearchDocument> {
  const topic = await repository.findTopic(summary.disciplineSlug, summary.slug);
  const sections = [topic?.explanation, topic?.commonMistakes, topic?.industryUse];
  return {
    id: `topic:${summary.id}`,
    url: topicPath(summary.id),
    title: summary.title,
    kind: "topic",
    disciplineName: curriculum.findBySlug(summary.disciplineSlug)?.name ?? "",
    text: toPlainText([summary.summary, ...sections].join(" ")),
  };
}

/** Only meant for our own rendered HTML, to feed the index; not a sanitizer. */
function toPlainText(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/\s+/g, " ")
    .trim();
}
