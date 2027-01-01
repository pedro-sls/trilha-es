"use client";

import { getProgressService } from "@/composition/browser";
import { exerciseItem, isCompleted } from "@/domain/progress";
import type { PracticeExercise, TopicId } from "@/domain/topic";
import { useProgress } from "../progress/use-progress";
import { useHints } from "./hints";
import { SolutionReveal } from "./solution-reveal";

interface PracticeExercisesProps {
  readonly topicId: TopicId;
  readonly exercises: readonly PracticeExercise[];
}

/** No automatic check: the student compares and says when it is done. */
function PracticeCard({
  topicId,
  exercise,
}: {
  topicId: TopicId;
  exercise: PracticeExercise;
}) {
  const { progress, status } = useProgress();
  const hints = useHints(exercise.hints);
  const item = exerciseItem(topicId, exercise.id);
  const done = isCompleted(progress, item);

  return (
    <article className="panel p-4 sm:p-5">
      <h3>{exercise.title}</h3>
      <div
        className="prose mt-2"
        dangerouslySetInnerHTML={{ __html: exercise.prompt }}
      />
      <div className="mt-3 flex flex-wrap gap-2">
        {hints.button}
        <button
          type="button"
          className="button"
          aria-pressed={done}
          disabled={status === "loading"}
          onClick={() => getProgressService().toggle(item)}
        >
          {done ? "✓ Feito" : "Marcar como feito"}
        </button>
      </div>
      {hints.list}
      <div className="mt-3 flex">
        <SolutionReveal>
          <div
            className="prose mt-2"
            dangerouslySetInnerHTML={{ __html: exercise.solution }}
          />
        </SolutionReveal>
      </div>
    </article>
  );
}

export function PracticeExercises({ topicId, exercises }: PracticeExercisesProps) {
  return (
    <div className="flex flex-col gap-4">
      {exercises.map((exercise) => (
        <PracticeCard key={exercise.id} topicId={topicId} exercise={exercise} />
      ))}
    </div>
  );
}
