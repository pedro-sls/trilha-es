import { isCompleted, topicItem, type Progress } from "@/domain/progress";
import type { TopicId } from "@/domain/topic";

export interface PublishedTopic {
  readonly id: TopicId;
  readonly title: string;
  readonly disciplineName: string;
}

export type NextStep =
  | { readonly kind: "start" | "continue"; readonly topic: PublishedTopic }
  | { readonly kind: "done" };

function lastStudied(topics: readonly PublishedTopic[], progress: Progress) {
  const completedAt = (topic: PublishedTopic) =>
    Date.parse(progress[topicItem(topic.id)] ?? "");
  return topics
    .filter((topic) => isCompleted(progress, topicItem(topic.id)))
    .toSorted((a, b) => completedAt(b) - completedAt(a))[0];
}

/**
 * Stays in the discipline studied last; otherwise follows the curriculum order
 * the topics come in.
 */
export function nextStep(
  topics: readonly PublishedTopic[],
  progress: Progress,
): NextStep {
  const pending = topics.filter((topic) => !isCompleted(progress, topicItem(topic.id)));
  if (!pending.length) return { kind: "done" };
  const kind = pending.length === topics.length ? "start" : "continue";
  const current = lastStudied(topics, progress)?.disciplineName;
  const next = pending.find((topic) => topic.disciplineName === current);
  return { kind, topic: next ?? pending[0] };
}
