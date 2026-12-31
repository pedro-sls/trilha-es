import { CurriculumMap } from "@/components/map/curriculum-map";
import { CURRICULUM_SOURCE_URL } from "@/components/site";
import { contentRepository } from "@/composition/content";
import type { TopicId, TopicSummary } from "@/domain/topic";

function groupByDiscipline(topics: readonly TopicSummary[]) {
  const groups: Partial<Record<string, TopicId[]>> = {};
  for (const topic of topics) (groups[topic.disciplineSlug] ??= []).push(topic.id);
  return groups;
}

export default async function HomePage() {
  const curriculum = await contentRepository.getCurriculum();
  const topics = await contentRepository.listTopics();

  return (
    <div className="mx-auto max-w-[96rem] px-4 py-8 sm:px-6">
      <h1>O curso inteiro, matéria por matéria</h1>
      <p className="text-ink-muted mt-2 mb-8 max-w-prose">
        Engenharia de Software no IFPB João Pessoa: o que cada matéria exige, o que ela
        libera e o que você pode estudar aqui. Fonte:{" "}
        <a className="link" href={CURRICULUM_SOURCE_URL}>
          fluxograma oficial
        </a>
        .
      </p>
      <CurriculumMap
        disciplines={curriculum.disciplines}
        topicsBySlug={groupByDiscipline(topics)}
      />
    </div>
  );
}
