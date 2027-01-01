"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CodeRunner } from "@/application/ports";
import { createCodeRunner } from "@/composition/browser";
import type { CodeExercise, CodeLanguage, TopicId } from "@/domain/topic";
import { CodeExerciseCard } from "./code-exercise";

interface CodeExercisesProps {
  readonly topicId: TopicId;
  readonly exercises: readonly CodeExercise[];
}

/** Exercises in the same language share one runtime, which can be costly to start. */
export function CodeExercises({ topicId, exercises }: CodeExercisesProps) {
  const runners = useRef(new Map<CodeLanguage, CodeRunner>());
  const [busy, setBusy] = useState(false);
  const getRunner = useCallback((language: CodeLanguage) => {
    const runner = runners.current.get(language) ?? createCodeRunner(language);
    runners.current.set(language, runner);
    return runner;
  }, []);

  useEffect(() => {
    const started = runners.current;
    return () => {
      started.forEach((runner) => runner.dispose());
      started.clear();
    };
  }, []);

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
