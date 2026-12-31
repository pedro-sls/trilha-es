"use client";

import { disciplinePath } from "@/application/routes";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Curriculum, type Discipline } from "@/domain/curriculum";
import { isCompleted, topicItem } from "@/domain/progress";
import type { TopicId } from "@/domain/topic";
import { useProgress } from "../progress/use-progress";
import { describeRelations, relationTo, type Relation } from "./relations";

interface CurriculumMapProps {
  readonly disciplines: readonly Discipline[];
  /** Topics already written, by discipline slug. */
  readonly topicsBySlug: Readonly<Partial<Record<string, readonly TopicId[]>>>;
}

const CARD_STYLES: Record<Relation | "idle", string> = {
  idle: "border-line bg-surface",
  selected: "border-primary bg-primary text-on-primary",
  required: "border-2 border-ink bg-surface",
  unlocked: "border-2 border-dashed border-primary bg-primary-soft",
  unrelated: "border-line bg-transparent text-ink-muted",
};

const RELATION_TAGS: Partial<Record<Relation, string>> = {
  selected: "Selecionada",
  required: "← Exigida",
  unlocked: "Liberada →",
};

export function CurriculumMap({ disciplines, topicsBySlug }: CurriculumMapProps) {
  const curriculum = useMemo(() => new Curriculum(disciplines), [disciplines]);
  const { progress } = useProgress();
  const [pinned, setPinned] = useState<Discipline | null>(null);
  const [preview, setPreview] = useState<Discipline | null>(null);
  const selected = preview ?? pinned;

  const allTopics = Object.values(topicsBySlug).flatMap((ids) => ids ?? []);
  const studied = (ids: readonly TopicId[]) =>
    ids.filter((id) => isCompleted(progress, topicItem(id))).length;

  function clear() {
    setPinned(null);
    setPreview(null);
  }

  return (
    <section
      aria-labelledby="map-title"
      onKeyDown={(e) => e.key === "Escape" && clear()}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="map-title">Mapa do curso</h2>
        {allTopics.length > 0 && (
          <label className="text-ink-muted flex items-center gap-3 text-sm">
            {studied(allTopics)} de {allTopics.length} tópicos estudados
            <progress
              className="meter"
              value={studied(allTopics)}
              max={allTopics.length}
            />
          </label>
        )}
      </div>

      <div className="panel sticky top-0 z-20 mt-4 flex min-h-20 flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 text-sm">
        <p role="status" className="min-w-52 flex-1">
          {selected
            ? describeRelations(curriculum, selected)
            : "Escolha “Ligações” em uma matéria para ver o que ela exige e o que ela libera."}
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
              className="border-brand mb-3 border-b-4 pb-1 text-base"
            >
              {semester}º semestre
            </h3>
            <ul className="flex flex-col gap-2">
              {curriculum.inSemester(semester).map((discipline) => {
                const relation = selected ? relationTo(selected, discipline) : "idle";
                const topics = topicsBySlug[discipline.slug] ?? [];
                const tag = relation === "idle" ? undefined : RELATION_TAGS[relation];
                const isPinned = pinned?.code === discipline.code;
                return (
                  <li
                    key={discipline.code}
                    data-relation={relation}
                    className={`grid grid-cols-[1fr_auto] content-start items-center gap-x-3 rounded-lg border p-2.5 md:flex md:flex-col md:items-stretch ${CARD_STYLES[relation]}`}
                    onPointerEnter={(e) =>
                      e.pointerType === "mouse" && setPreview(discipline)
                    }
                    onPointerLeave={() => setPreview(null)}
                    onFocus={() => setPreview(discipline)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget)) setPreview(null);
                    }}
                  >
                    {tag && <span className="col-span-2 text-xs font-bold">{tag}</span>}
                    <Link
                      href={disciplinePath(discipline.slug)}
                      className="text-sm leading-snug font-semibold [font-stretch:87.5%] hover:underline"
                    >
                      {discipline.name}
                    </Link>
                    {topics.length > 0 && (
                      <span className="col-start-1 mt-1 text-xs font-semibold">
                        Com conteúdo: {studied(topics)}/{topics.length} estudados
                      </span>
                    )}
                    <span className="col-start-2 row-span-2 flex items-center gap-3 text-xs md:mt-auto md:justify-between md:gap-1 md:pt-2">
                      <span>{discipline.hours} h</span>
                      <button
                        type="button"
                        aria-pressed={isPinned}
                        aria-label={`Ligações de ${discipline.name}`}
                        onClick={() => {
                          setPinned(isPinned ? null : discipline);
                          setPreview(null);
                        }}
                        className="border-line-strong min-h-8 rounded-md border px-2 font-semibold hover:border-current aria-pressed:border-2 aria-pressed:border-current"
                      >
                        Ligações
                      </button>
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
