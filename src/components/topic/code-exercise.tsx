"use client";

import dynamic from "next/dynamic";
import { useId, useState } from "react";
import type { CodeRunner, CodeRunReport } from "@/application/ports";
import { getProgressService } from "@/composition/browser";
import { exerciseItem, isCompleted } from "@/domain/progress";
import type { CodeExercise, CodeLanguage, TopicId } from "@/domain/topic";
import { useProgress } from "../progress/use-progress";
import { InlineHtml } from "../ui/inline-html";
import { CodeReport } from "./code-report";
import { CodeSolution } from "./code-solution";
import { useHints } from "./hints";
import { HtmlPreview } from "./html-preview";
import { LANGUAGE_LABELS } from "./languages";
import { SqlSetup } from "./sql-setup";

const CodeEditor = dynamic(() => import("./code-editor"), {
  ssr: false,
  loading: () => <p className="text-ink-muted p-4 text-sm">Carregando o editor…</p>,
});

interface CodeExerciseCardProps {
  readonly topicId: TopicId;
  readonly exercise: CodeExercise;
  readonly getRunner: (language: CodeLanguage) => CodeRunner;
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
  const hints = useHints(exercise.hints);
  const [preview, setPreview] = useState({
    source: exercise.starterCode,
    revision: 0,
  });
  const helpId = useId();

  function showPreview(source: string) {
    setPreview(({ revision }) => ({ source, revision: revision + 1 }));
  }

  async function execute() {
    showPreview(code);
    props.onBusyChange(true);
    setRun({ state: "running" });
    const report = await runCode().catch((error: unknown) => {
      console.error("Could not run the code", error);
      return null;
    });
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

  // Async, so that a runner that cannot be created also rejects.
  async function runCode() {
    return props.getRunner(exercise.language).run(code, exercise);
  }

  function reset() {
    setCode(exercise.starterCode);
    setVersion(version + 1);
    setRun({ state: "idle" });
    showPreview(exercise.starterCode);
  }

  return (
    <div className="mt-4">
      <div className="border-line-strong overflow-hidden rounded-lg border">
        <CodeEditor
          key={version}
          language={exercise.language}
          initialCode={exercise.starterCode}
          label={`Código de ${exercise.title}`}
          describedBy={helpId}
          onChange={setCode}
        />
      </div>
      <p id={helpId} className="text-ink-muted mt-1 text-xs">
        {LANGUAGE_LABELS[exercise.language]}. Tab sai do editor; para recuar uma linha
        use Ctrl+] e para voltar Ctrl+[.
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
        {hints.button}
      </div>
      <p role="status" className="mt-3 font-semibold">
        {summarize(run)}
      </p>
      {run.state === "done" && <CodeReport report={run.report} />}
      {exercise.language === "html" && <HtmlPreview {...preview} />}
      {hints.list}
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
      <p className="text-ink-muted text-sm">{LANGUAGE_LABELS[exercise.language]}</p>
      {solved && <p className="text-primary text-sm font-bold">✓ Resolvido</p>}
      <p className="mt-2 whitespace-pre-line">
        <InlineHtml html={exercise.prompt} />
      </p>
      {exercise.setup && <SqlSetup setup={exercise.setup} />}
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
