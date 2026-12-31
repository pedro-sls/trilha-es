"use client";

import { useMemo, useState } from "react";
import { Curriculum, type Discipline } from "@/domain/curriculum";
import { isCompleted, topicItem } from "@/domain/progress";
import type { TopicId } from "@/domain/topic";
import { useProgress } from "../progress/use-progress";
import { DisciplineCard } from "./discipline-card";
import { describeRelations, relationTo } from "./relations";

interface CurriculumMapProps {
  readonly disciplines: readonly Discipline[];
  /** Topics already written, by discipline slug. */
  readonly topicsBySlug: Readonly<Partial<Record<string, readonly TopicId[]>>>;
}

export function CurriculumMap({ disciplines, topicsBySlug }: CurriculumMapProps) {
  const curriculum = useMemo(() => new Curriculum(disciplines), [disciplines]);
  const { progress } = useProgress();
  const [pinned, setPinned] = useState<Discipline | null>(null);
  const [preview, setPreview] = useState<Discipline | null>(null);
  const selected = preview ?? pinned;

  const studied = (ids: readonly TopicId[]) =>
    ids.filter((id) => isCompleted(progress, topicItem(id))).length;

  function clear() {
    setPinned(null);
    setPreview(null);
  }

  function togglePin(discipline: Discipline) {
    setPinned(pinned?.code === discipline.code ? null : discipline);
    setPreview(null);
  }

  return (
    <section
      aria-labelledby="map-title"
      onKeyDown={(e) => e.key === "Escape" && clear()}
    >
      <h2 id="map-title">Mapa do curso</h2>

      <div className="panel sticky top-0 z-20 mt-3 flex min-h-20 flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 text-sm">
        <p role="status" className="min-w-52 flex-1">
          {selected
            ? describeRelations(curriculum, selected)
            : "Use o botão de ligações de uma matéria para ver o que ela exige e o que ela libera."}
        </p>
        {pinned && (
          <button type="button" className="button min-h-9 py-1" onClick={clear}>
            Limpar seleção
          </button>
        )}
      </div>

      <div className="mt-4 grid gap-x-2 gap-y-8 md:grid-cols-4 xl:grid-cols-8">
        {curriculum.semesters.map((semester) => (
          <section key={semester} aria-labelledby={`semester-${semester}`}>
            <h3
              id={`semester-${semester}`}
              className="bg-band text-on-band mb-2 rounded-md px-3 py-1.5 text-base"
            >
              {semester}º semestre
            </h3>
            <ul className="flex flex-col gap-2">
              {curriculum.inSemester(semester).map((discipline) => {
                const topics = topicsBySlug[discipline.slug] ?? [];
                return (
                  <DisciplineCard
                    key={discipline.code}
                    discipline={discipline}
                    relation={selected ? relationTo(selected, discipline) : "idle"}
                    topicCount={topics.length}
                    studiedCount={studied(topics)}
                    pinned={pinned?.code === discipline.code}
                    onPreview={setPreview}
                    onTogglePin={() => togglePin(discipline)}
                  />
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
