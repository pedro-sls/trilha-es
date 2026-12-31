import { StartHere } from "@/components/home/start-here";
import { CurriculumMap } from "@/components/map/curriculum-map";
import { CURRICULUM_SOURCE_URL } from "@/components/site";
import { contentRepository } from "@/composition/content";
import type { Curriculum } from "@/domain/curriculum";
import type { TopicId, TopicSummary } from "@/domain/topic";

function groupByDiscipline(topics: readonly TopicSummary[]) {
  const groups: Partial<Record<string, TopicId[]>> = {};
  for (const topic of topics) (groups[topic.disciplineSlug] ??= []).push(topic.id);
  return groups;
}

function publishedTopics(curriculum: Curriculum, topics: readonly TopicSummary[]) {
  return topics.map(({ id, title, disciplineSlug }) => ({
    id,
    title,
    disciplineName: curriculum.findBySlug(disciplineSlug)?.name ?? "",
  }));
}

export default async function HomePage() {
  const curriculum = await contentRepository.getCurriculum();
  const topics = await contentRepository.listTopics();

  return (
    <>
      <div className="on-band">
        <div className="mx-auto grid max-w-[96rem] gap-6 px-4 pt-6 pb-8 sm:px-6 lg:grid-cols-[1fr_26rem] lg:items-center">
          <div>
            <h1>O curso inteiro, matéria por matéria</h1>
            <p className="mt-2 max-w-prose">
              Engenharia de Software no IFPB João Pessoa: o que cada matéria exige, o
              que ela libera e o que você pode estudar aqui. Fonte:{" "}
              <a className="underline underline-offset-4" href={CURRICULUM_SOURCE_URL}>
                fluxograma oficial
              </a>
              .
            </p>
          </div>
          <StartHere topics={publishedTopics(curriculum, topics)} />
        </div>
      </div>
      <div className="mx-auto max-w-[96rem] px-4 py-8 sm:px-6">
        <CurriculumMap
          disciplines={curriculum.disciplines}
          topicsBySlug={groupByDiscipline(topics)}
        />
      </div>
    </>
  );
}
