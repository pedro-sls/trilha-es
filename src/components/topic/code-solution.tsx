import type { CodeExercise } from "@/domain/topic";
import { InlineHtml } from "../ui/inline-html";
import { SolutionReveal } from "./solution-reveal";

export function CodeSolution({ exercise }: { exercise: CodeExercise }) {
  return (
    <SolutionReveal>
      <pre className="code-block mt-2" tabIndex={0}>
        {exercise.solution}
      </pre>
      <p className="mt-2">
        <InlineHtml html={exercise.solutionExplanation} />
      </p>
    </SolutionReveal>
  );
}
