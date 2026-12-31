import type { TopicId } from "@/domain/topic";

export function disciplinePath(slug: string): string {
  return `/materias/${slug}/`;
}

export function topicPath(id: TopicId): string {
  return `/materias/${id}/`;
}
