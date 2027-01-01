// @vitest-environment jsdom
import "../testing/setup-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { InlineHtml, PracticeExercise, SafeHtml } from "@/domain/topic";
import { createFakeProgressService } from "../testing/fake-progress-service";
import { PracticeExercises } from "./practice-exercises";

const service = createFakeProgressService();
vi.mock("@/composition/browser", () => ({ getProgressService: () => service }));

const exercise: PracticeExercise = {
  id: "derivada",
  title: "Derivada",
  prompt: "<p>Derive o produto.</p>" as SafeHtml,
  hints: ["Regra do produto" as InlineHtml, "Some as parcelas" as InlineHtml],
  solution: "<p>Resultado comentado.</p>" as SafeHtml,
};

const click = (name: string | RegExp) =>
  userEvent.click(screen.getByRole("button", { name }));

function renderExercise() {
  render(<PracticeExercises topicId="calculo/derivadas" exercises={[exercise]} />);
}

describe("practice exercise", () => {
  beforeEach(() => {
    service.set({});
    vi.clearAllMocks();
  });

  it("gives hints one by one and the solution only after confirmation", async () => {
    renderExercise();

    await click("Ver dica 1 de 2");
    await click("Ver solução");
    expect(screen.queryByText("Resultado comentado.")).not.toBeInTheDocument();
    await click("Mostrar solução");

    expect(screen.getByText("Regra do produto")).toBeInTheDocument();
    expect(screen.queryByText("Some as parcelas")).not.toBeInTheDocument();
    expect(screen.getByText("Resultado comentado.")).toBeInTheDocument();
  });

  it("lets the student mark it as done, and shows that it is", async () => {
    renderExercise();
    await click("Marcar como feito");
    expect(service.toggle).toHaveBeenCalledWith("exercise:calculo/derivadas#derivada");
  });

  it("shows an exercise already done as pressed", () => {
    service.set({
      progress: { "exercise:calculo/derivadas#derivada": "2026-01-01T00:00:00Z" },
    });

    renderExercise();

    expect(screen.getByRole("button", { name: "✓ Feito" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });
});
