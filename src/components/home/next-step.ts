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

/** Topics come in curriculum order, so the first one not studied is the next. */
export function nextStep(
  topics: readonly PublishedTopic[],
  progress: Progress,
): NextStep {
  const pending = topics.filter((topic) => !isCompleted(progress, topicItem(topic.id)));
  if (!pending.length) return { kind: "done" };
  const kind = pending.length === topics.length ? "start" : "continue";
  return { kind, topic: pending[0] };
}
