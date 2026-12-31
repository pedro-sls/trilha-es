import type { TopicId } from "./topic";

/** `topic:<topic id>` or `exercise:<topic id>#<exercise id>`. */
export type ProgressItemId = `topic:${TopicId}` | `exercise:${TopicId}#${string}`;

/** Completed items mapped to the ISO 8601 instant they were completed. */
export type Progress = Readonly<Partial<Record<ProgressItemId, string>>>;

export const EMPTY_PROGRESS: Progress = Object.freeze({});

export function topicItem(id: TopicId): ProgressItemId {
  return `topic:${id}`;
}

export function exerciseItem(id: TopicId, exerciseId: string): ProgressItemId {
  return `exercise:${id}#${exerciseId}`;
}

export function isCompleted(progress: Progress, item: ProgressItemId): boolean {
  return progress[item] !== undefined;
}

/** Union of both records; the earliest completion wins. */
export function mergeProgress(first: Progress, second: Progress): Progress {
  const merged: Partial<Record<ProgressItemId, string>> = { ...first };
  for (const [key, completedAt] of Object.entries(second) as [
    ProgressItemId,
    string,
  ][]) {
    const current = merged[key];
    if (!current || Date.parse(completedAt) < Date.parse(current)) {
      merged[key] = completedAt;
    }
  }
  return merged;
}
