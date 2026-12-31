"use client";

import Link from "next/link";
import { topicPath } from "@/application/routes";
import { useProgress } from "../progress/use-progress";
import { nextStep, type NextStep, type PublishedTopic } from "./next-step";

function Suggestion({ step }: { step: NextStep }) {
  if (step.kind === "done") {
    return <p className="font-bold">Você estudou todos os tópicos publicados.</p>;
  }
  const { topic } = step;
  const starting = step.kind === "start";
  return (
    <>
      <Link href={topicPath(topic.id)} className="link text-lg font-bold">
        {starting ? `Comece por ${topic.disciplineName}` : `Continue: ${topic.title}`}
      </Link>
      <p className="text-ink-muted text-sm">
        {starting ? `Primeiro tópico: ${topic.title}` : topic.disciplineName}
      </p>
    </>
  );
}

export function StartHere({ topics }: { topics: readonly PublishedTopic[] }) {
  const { progress } = useProgress();
  const step = nextStep(topics, progress);
  const studied = topics.filter((topic) => progress[`topic:${topic.id}`]).length;

  if (!topics.length) return null;

  return (
    <div className="panel text-ink flex gap-3 p-4">
      <span
        aria-hidden="true"
        className="bg-accent mt-2 size-3 shrink-0 rounded-full"
      />
      <div className="min-w-0 flex-1">
        <Suggestion step={step} />
        {studied > 0 ? (
          <label className="mt-3 block text-sm font-semibold">
            {studied} de {topics.length} tópicos estudados
            <progress className="meter mt-1" value={studied} max={topics.length} />
          </label>
        ) : (
          <p className="text-ink-muted mt-2 text-sm">
            {topics.length} tópicos disponíveis para estudar.
          </p>
        )}
      </div>
    </div>
  );
}
