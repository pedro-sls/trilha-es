"use client";

import { getProgressService } from "@/composition/browser";
import { isCompleted, topicItem } from "@/domain/progress";
import type { TopicId } from "@/domain/topic";
import { useProgress } from "../progress/use-progress";

export function StudyButton({ topicId }: { topicId: TopicId }) {
  const { progress, status } = useProgress();
  const item = topicItem(topicId);
  const studied = isCompleted(progress, item);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        className={`button ${studied ? "" : "button-primary"}`}
        disabled={status === "loading"}
        onClick={() => getProgressService().toggle(item)}
      >
        {studied ? "Desmarcar" : "Marcar como estudado"}
      </button>
      <p role="status" className="text-ink-muted text-sm">
        {studied ? "✓ Você já estudou este tópico." : ""}
      </p>
    </div>
  );
}
