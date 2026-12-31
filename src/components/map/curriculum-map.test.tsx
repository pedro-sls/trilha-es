// @vitest-environment jsdom
import "../testing/setup-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Discipline } from "@/domain/curriculum";
import { createFakeProgressService } from "../testing/fake-progress-service";
import { CurriculumMap } from "./curriculum-map";

const service = createFakeProgressService();
vi.mock("@/composition/browser", () => ({ getProgressService: () => service }));

const discipline = (
  code: number,
  name: string,
  prerequisites: number[] = [],
): Discipline => ({
  code,
  name,
  slug: name.toLowerCase(),
  semester: Math.floor(code / 10),
  hours: 67,
  prerequisites,
});

const disciplines = [
  discipline(11, "Lógica"),
  discipline(12, "Redes"),
  discipline(21, "Algoritmos", [11]),
  discipline(31, "Grafos", [21]),
];

const card = (name: string) => screen.getByRole("link", { name }).closest("li")!;
const toggle = (name: string) =>
  screen.getByRole("button", { name: `Ligações de ${name}` });

function renderMap() {
  render(
    <CurriculumMap
      disciplines={disciplines}
      topicsBySlug={{ lógica: ["lógica/a", "lógica/b"] }}
    />,
  );
}

describe("CurriculumMap", () => {
  beforeEach(() => service.set({}));

  it("marks what the selected discipline requires and unlocks, in words too", async () => {
    renderMap();

    await userEvent.click(toggle("Algoritmos"));

    expect(card("Lógica")).toHaveTextContent("Exigida");
    expect(card("Grafos")).toHaveTextContent("Liberada");
    expect(card("Redes")).toHaveAttribute("data-relation", "unrelated");
    expect(
      screen.getByText(/Algoritmos exige Lógica\. Libera Grafos\./),
    ).toBeInTheDocument();
  });

  it("keeps the selection from the keyboard until Escape", async () => {
    renderMap();
    toggle("Grafos").focus();
    await userEvent.keyboard("{Enter}");
    expect(toggle("Grafos")).toHaveAttribute("aria-pressed", "true");
    expect(card("Algoritmos")).toHaveAttribute("data-relation", "required");

    await userEvent.keyboard("{Escape}");

    expect(toggle("Grafos")).toHaveAttribute("aria-pressed", "false");
    expect(card("Algoritmos")).toHaveAttribute("data-relation", "idle");
  });

  it("shows how much of the written content was studied", () => {
    service.set({ progress: { "topic:lógica/a": "2026-01-01T00:00:00Z" } });

    renderMap();

    expect(card("Lógica")).toHaveTextContent("1/2 estudados");
    expect(card("Redes")).not.toHaveTextContent("Tem conteúdo");
  });
});
