"use client";

import dynamic from "next/dynamic";
import { useId, useState } from "react";
import type { CodeRunner, CodeRunReport } from "@/application/ports";
import { getProgressService } from "@/composition/browser";
import { exerciseItem, isCompleted } from "@/domain/progress";
import type { CodeExercise, TopicId } from "@/domain/topic";
import { useProgress } from "../progress/use-progress";
import { RichText } from "../ui/rich-text";
import { CodeReport } from "./code-report";
import { CodeSolution } from "./code-solution";

const CodeEditor = dynamic(() => import("./code-editor"), {
  ssr: false,
  loading: () => <p className="text-ink-muted p-4 text-sm">Carregando o editor…</p>,
});

interface CodeExerciseCardProps {
  readonly topicId: TopicId;
  readonly exercise: CodeExercise;
  readonly getRunner: () => CodeRunner;
  readonly busy: boolean;
  readonly onBusyChange: (busy: boolean) => void;
}

type Run =
  | { readonly state: "idle" }
  | { readonly state: "running" }
  | { readonly state: "failed" }
  | { readonly state: "done"; readonly report: CodeRunReport };

function allPassed(report: CodeRunReport): boolean {
  return !report.error && report.results.every((result) => result.passed);
}

function summarize(run: Run): string {
  if (run.state === "running")
    return "Executando… a primeira vez demora um pouco mais.";
  if (run.state === "failed") {
    return "Não foi possível executar o código. Verifique a conexão e tente de novo.";
  }
  if (run.state === "idle") return "";
  const passed = run.report.results.filter((result) => result.passed).length;
  const total = run.report.results.length;
  if (allPassed(run.report))
    return `Tudo certo: ${passed} de ${total} testes passaram.`;
  return `${passed} de ${total} testes passaram. Veja abaixo o que ajustar.`;
}

function Workbench(props: CodeExerciseCardProps) {
  const { exercise, topicId } = props;
  const [code, setCode] = useState(exercise.starterCode);
  const [version, setVersion] = useState(0);
  const [run, setRun] = useState<Run>({ state: "idle" });
  const [revealedHints, setRevealedHints] = useState(0);
  const helpId = useId();

  async function execute() {
    props.onBusyChange(true);
    setRun({ state: "running" });
    const report = await runCode().catch(() => null);
    props.onBusyChange(false);
    if (!report) {
      setRun({ state: "failed" });
      return;
    }
    setRun({ state: "done", report });
    if (allPassed(report)) {
      await getProgressService().complete(exerciseItem(topicId, exercise.id));
    }
  }

  async function runCode() {
    return props.getRunner().run(code, exercise.tests);
  }

  function reset() {
    setCode(exercise.starterCode);
    setVersion(version + 1);
    setRun({ state: "idle" });
  }

  return (
    <div className="mt-4">
      <div className="border-line-strong overflow-hidden rounded-lg border">
        <CodeEditor
          key={version}
          initialCode={exercise.starterCode}
          label={`Código de ${exercise.title}`}
          describedBy={helpId}
          onChange={setCode}
        />
      </div>
      <p id={helpId} className="text-ink-muted mt-1 text-xs">
        Python. Tab sai do editor; para recuar uma linha use Ctrl+] e para voltar
        Ctrl+[.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          className="button button-primary"
          onClick={execute}
          disabled={props.busy}
        >
          Executar
        </button>
        <button type="button" className="button" onClick={reset} disabled={props.busy}>
          Resetar código
        </button>
        {revealedHints < exercise.hints.length && (
          <button
            type="button"
            className="button"
            onClick={() => setRevealedHints(revealedHints + 1)}
          >
            Ver dica {revealedHints + 1} de {exercise.hints.length}
          </button>
        )}
      </div>
      <p role="status" className="mt-3 font-semibold">
        {summarize(run)}
      </p>
      {run.state === "done" && <CodeReport report={run.report} />}
      <ol aria-live="polite" className="mt-3 flex flex-col gap-2">
        {exercise.hints.slice(0, revealedHints).map((hint, index) => (
          <li key={hint} className="border-line bg-sunken rounded-lg border px-3 py-2">
            <strong>Dica {index + 1}: </strong>
            <RichText text={hint} />
          </li>
        ))}
      </ol>
      <div className="mt-3 flex">
        <CodeSolution exercise={exercise} />
      </div>
    </div>
  );
}

export function CodeExerciseCard(props: CodeExerciseCardProps) {
  const { progress } = useProgress();
  const [started, setStarted] = useState(false);
  const { exercise } = props;
  const solved = isCompleted(progress, exerciseItem(props.topicId, exercise.id));

  return (
    <article className="panel p-4 sm:p-5">
      <h3>{exercise.title}</h3>
      {solved && <p className="text-primary text-sm font-bold">✓ Resolvido</p>}
      <p className="mt-2 whitespace-pre-line">
        <RichText text={exercise.prompt} />
      </p>
      {started ? (
        <Workbench {...props} />
      ) : (
        <button type="button" className="button mt-3" onClick={() => setStarted(true)}>
          Resolver no navegador
        </button>
      )}
    </article>
  );
}
