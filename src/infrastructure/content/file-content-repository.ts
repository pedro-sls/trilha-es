import type { ContentRepository } from "@/application/ports";
import { Curriculum, InvalidCurriculumError } from "@/domain/curriculum";
import { topicId, type DisciplinePlan, type Topic } from "@/domain/topic";
import { ContentError } from "./content-error";
import {
  displayPath,
  listEntries,
  parseDocument,
  readText,
  validate,
} from "./documents";
import {
  assertValidRequirements,
  loadDisciplineTopics,
  type TopicSource,
} from "./load-topics";
import { renderMarkdown } from "./markdown";
import { curriculumSchema, planSchema } from "./schemas";

interface Catalog {
  readonly curriculum: Curriculum;
  readonly plans: ReadonlyMap<string, DisciplinePlan>;
  /** In curriculum order, then topic order. */
  readonly topics: ReadonlyMap<string, TopicSource>;
}

/** Reads the `content/` directory, validating all of it on first access. */
export class FileContentRepository implements ContentRepository {
  private catalog?: Promise<Catalog>;

  constructor(
    private readonly root: string,
    private readonly options: { readonly cache: boolean } = { cache: true },
  ) {}

  async getCurriculum(): Promise<Curriculum> {
    return (await this.load()).curriculum;
  }

  async findPlan(disciplineSlug: string) {
    return (await this.load()).plans.get(disciplineSlug);
  }

  async listTopics() {
    return [...(await this.load()).topics.values()].map((topic) => topic.summary);
  }

  async findTopic(disciplineSlug: string, slug: string): Promise<Topic | undefined> {
    const { topics } = await this.load();
    const source = topics.get(topicId(disciplineSlug, slug));
    if (!source) return undefined;

    const { explanation, commonMistakes, industryUse } = source.sections;
    return {
      ...source.summary,
      ...source.details,
      sourcePath: source.file,
      explanation: await renderMarkdown(explanation),
      commonMistakes: await renderMarkdown(commonMistakes),
      industryUse: await renderMarkdown(industryUse),
    };
  }

  private load(): Promise<Catalog> {
    if (!this.options.cache) return loadCatalog(this.root);
    this.catalog ??= loadCatalog(this.root);
    return this.catalog;
  }
}

async function loadCatalog(root: string): Promise<Catalog> {
  const curriculum = await loadCurriculum(root);
  const plans = await loadPlans(root, curriculum);

  await assertKnownDisciplines(root, curriculum);
  const perDiscipline = await Promise.all(
    curriculum.disciplines.map(({ slug }) => loadDisciplineTopics(root, slug)),
  );
  const topics = perDiscipline.flat();
  assertValidRequirements(topics);

  return {
    curriculum,
    plans,
    topics: new Map(topics.map((topic) => [topic.summary.id, topic])),
  };
}

async function loadCurriculum(root: string): Promise<Curriculum> {
  const file = { root, path: "curriculum.json" };
  const data = parseDocument(file, await readText(file));
  const { disciplines } = validate(file, curriculumSchema, data);
  try {
    return new Curriculum(disciplines);
  } catch (error) {
    if (!(error instanceof InvalidCurriculumError)) throw error;
    throw new ContentError(displayPath(file), "disciplines", error.message);
  }
}

async function loadPlans(root: string, curriculum: Curriculum) {
  const plans = new Map<string, DisciplinePlan>();
  for (const entry of await listEntries({ root, path: "disciplines" })) {
    const file = { root, path: `disciplines/${entry.name}` };
    const disciplineSlug = entry.name.replace(/\.yaml$/, "");
    const isYaml = entry.name.endsWith(".yaml");
    if (!isYaml || !curriculum.findBySlug(disciplineSlug)) {
      throw new ContentError(
        displayPath(file),
        "nome do arquivo",
        "esperado <matéria>.yaml com uma matéria de curriculum.json",
      );
    }
    const data = parseDocument(file, await readText(file));
    plans.set(disciplineSlug, {
      disciplineSlug,
      ...validate(file, planSchema, data),
    });
  }
  return plans;
}

async function assertKnownDisciplines(root: string, curriculum: Curriculum) {
  for (const entry of await listEntries({ root, path: "topics" })) {
    if (!entry.isDirectory() || !curriculum.findBySlug(entry.name)) {
      throw new ContentError(
        displayPath({ root, path: `topics/${entry.name}` }),
        "pasta",
        "matéria inexistente em curriculum.json",
      );
    }
  }
}
