import type { TopicId } from "./topic";

/** `topic:<topic id>` or `exercise:<topic id>#<exercise id>`. */
export type ProgressItemId = `topic:${TopicId}` | `exercise:${TopicId}#${string}`;

/** Completed items mapped to the ISO 8601 instant they were completed. */
export type Progress = Readonly<Partial<Record<ProgressItemId, string>>>;

/** Format of the slugs and exercise ids that make up an item id. */
export const SLUG_PATTERN = "[a-z0-9]+(?:-[a-z0-9]+)*";

/** The database migration repeats this limit and the format below. */
export const MAX_PROGRESS_ITEM_LENGTH = 200;

const TOPIC_PATH = `${SLUG_PATTERN}/${SLUG_PATTERN}`;
const PROGRESS_ITEM_ID = new RegExp(
  `^(topic:${TOPIC_PATH}|exercise:${TOPIC_PATH}#${SLUG_PATTERN})$`,
);

export function isProgressItemId(value: string): value is ProgressItemId {
  return value.length <= MAX_PROGRESS_ITEM_LENGTH && PROGRESS_ITEM_ID.test(value);
}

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

/** Union of both records; an item already in `stored` keeps its date. */
export function mergeProgress(stored: Progress, added: Progress): Progress {
  return { ...added, ...stored };
}
