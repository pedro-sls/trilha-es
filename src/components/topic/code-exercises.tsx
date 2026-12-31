"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CodeRunner } from "@/application/ports";
import { createCodeRunner } from "@/composition/browser";
import type { CodeExercise, TopicId } from "@/domain/topic";
import { CodeExerciseCard } from "./code-exercise";

interface CodeExercisesProps {
  readonly topicId: TopicId;
  readonly exercises: readonly CodeExercise[];
}

/** All exercises of the page share one Python runtime, which is costly to start. */
export function CodeExercises({ topicId, exercises }: CodeExercisesProps) {
  const runner = useRef<CodeRunner | null>(null);
  const [busy, setBusy] = useState(false);
  const getRunner = useCallback(() => (runner.current ??= createCodeRunner()), []);

  useEffect(
    () => () => {
      runner.current?.dispose();
      runner.current = null;
    },
    [],
  );

  return (
    <div className="flex flex-col gap-4">
      {exercises.map((exercise) => (
        <CodeExerciseCard
          key={exercise.id}
          topicId={topicId}
          exercise={exercise}
          getRunner={getRunner}
          busy={busy}
          onBusyChange={setBusy}
        />
      ))}
    </div>
  );
}
