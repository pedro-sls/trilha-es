"use client";

import { topicPath } from "@/application/routes";
import Link from "next/link";
import { isCompleted, topicItem } from "@/domain/progress";
import type { TopicSummary } from "@/domain/topic";
import { useProgress } from "../progress/use-progress";

export function TopicList({ topics }: { topics: readonly TopicSummary[] }) {
  const { progress } = useProgress();
  const studied = topics.filter((topic) => isCompleted(progress, topicItem(topic.id)));

  return (
    <>
      <p className="text-ink-muted text-sm">
        {studied.length} de {topics.length} estudados
      </p>
      <ol className="mt-3 flex flex-col gap-2">
        {topics.map((topic) => (
          <li key={topic.id}>
            <Link
              href={topicPath(topic.id)}
              className="panel hover:border-primary flex gap-4 p-4"
            >
              <span aria-hidden="true" className="text-ink-muted w-6 font-bold">
                {topic.order}
              </span>
              <span className="flex-1">
                <span className="text-primary block font-bold">{topic.title}</span>
                <span className="text-ink-muted block text-sm">{topic.summary}</span>
                <span className="text-ink-muted mt-1 block text-xs">
                  {topic.estimatedMinutes} min
                  {isCompleted(progress, topicItem(topic.id)) && (
                    <strong className="text-primary ml-3">✓ Estudado</strong>
                  )}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
