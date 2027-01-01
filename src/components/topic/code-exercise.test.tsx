// @vitest-environment jsdom
import "../testing/setup-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { CodeRunReport } from "@/application/ports";
import type { CodeExercise, InlineHtml } from "@/domain/topic";
import { createFakeProgressService } from "../testing/fake-progress-service";
import { CodeExercises } from "./code-exercises";

const service = createFakeProgressService();
const showHtmlPreview = vi.fn<(container: HTMLElement, source: string) => () => void>(
  () => () => {},
);
const runner = { run: vi.fn<() => Promise<CodeRunReport>>(), dispose: vi.fn() };
vi.mock("@/composition/browser", () => ({
  getProgressService: () => service,
  createCodeRunner: () => runner,
  showHtmlPreview: (container: HTMLElement, source: string) =>
    showHtmlPreview(container, source),
}));
vi.mock("./code-editor", () => ({
  default: (props: {
    initialCode: string;
    label: string;
    onChange: (code: string) => void;
  }) => (
    <textarea
      aria-label={props.label}
      defaultValue={props.initialCode}
      onChange={(event) => props.onChange(event.target.value)}
    />
  ),
}));

const exercise: CodeExercise = {
  id: "soma",
  language: "python",
  title: "Soma",
  prompt: "Some os números." as InlineHtml,
  starterCode: "total = 0",
  hints: ["Primeira pista", "Segunda pista"] as InlineHtml[],
  solution: "print(1 + 2)",
  solutionExplanation: "Basta somar." as InlineHtml,
  tests: [{ kind: "output", name: "soma", stdin: [], expectedOutput: "3" }],
};

async function openExercise(overrides: Partial<CodeExercise> = {}) {
  const exercises = [{ ...exercise, ...overrides }];
  const view = render(<CodeExercises topicId="intro/soma" exercises={exercises} />);
  await userEvent.click(screen.getByRole("button", { name: "Resolver no navegador" }));
  await screen.findByRole("textbox", { name: "Código de Soma" });
  return view;
}

const click = (name: string | RegExp) =>
  userEvent.click(screen.getByRole("button", { name }));

describe("code exercise", () => {
  beforeEach(() => {
    service.set({});
    vi.clearAllMocks();
  });

  it("completes the exercise when every test passes", async () => {
    runner.run.mockResolvedValue({
      output: "3",
      results: [{ name: "soma", passed: true }],
    });
    await openExercise();

    await click("Executar");

    expect(await screen.findByText(/Tudo certo: 1 de 1/)).toBeInTheDocument();
    expect(service.complete).toHaveBeenCalledWith("exercise:intro/soma#soma");
  });

  it("shows what failed without completing the exercise", async () => {
    runner.run.mockResolvedValue({
      output: "0",
      results: [{ name: "soma", passed: false, message: "Esperava 3." }],
    });
    await openExercise();

    await click("Executar");

    expect(await screen.findByText("Esperava 3.")).toBeInTheDocument();
    expect(service.complete).not.toHaveBeenCalled();
  });

  it("reports when the code could not be run at all", async () => {
    runner.run.mockRejectedValue(new Error("offline"));
    await openExercise();

    await click("Executar");

    expect(await screen.findByText(/Não foi possível executar/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Executar" })).toBeEnabled();
  });

  it("reveals hints one at a time", async () => {
    await openExercise();

    await click("Ver dica 1 de 2");

    expect(screen.getByText("Primeira pista")).toBeInTheDocument();
    expect(screen.queryByText("Segunda pista")).not.toBeInTheDocument();
  });

  it("asks before showing the solution", async () => {
    await openExercise();

    await click("Ver solução");
    expect(screen.queryByText("print(1 + 2)")).not.toBeInTheDocument();
    await click("Mostrar solução");

    expect(screen.getByText("print(1 + 2)")).toBeInTheDocument();
  });

  it("restores the starter code", async () => {
    await openExercise();
    await userEvent.type(screen.getByRole("textbox"), "0");

    await click("Resetar código");

    expect(await screen.findByRole("textbox")).toHaveValue("total = 0");
  });

  it("shows the tables of an SQL exercise before the editor is opened", () => {
    const sql = { ...exercise, language: "sql" as const, setup: "CREATE TABLE t (a);" };

    render(<CodeExercises topicId="banco/select" exercises={[sql]} />);

    expect(screen.getByText("Tabelas e dados deste exercício")).toBeInTheDocument();
    expect(screen.getByText("CREATE TABLE t (a);")).toBeInTheDocument();
  });

  it("previews an HTML page on opening and on each run, never while typing", async () => {
    runner.run.mockResolvedValue({ output: "", results: [] });
    await openExercise({ language: "html", starterCode: "<h1>Oi</h1>" });
    const shown = () => showHtmlPreview.mock.calls.map(([, source]) => source);

    await userEvent.type(screen.getByRole("textbox"), "!");
    expect(shown()).toEqual(["<h1>Oi</h1>"]);
    await click("Executar");

    expect(shown()).toEqual(["<h1>Oi</h1>", "<h1>Oi</h1>!"]);
  });

  it("frees the Python runtime when the student leaves", async () => {
    runner.run.mockResolvedValue({ output: "", results: [] });
    const view = await openExercise();
    await click("Executar");

    view.unmount();

    expect(runner.dispose).toHaveBeenCalled();
  });
});
