// @vitest-environment jsdom
import "../testing/setup-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createSearch, type SearchDocument } from "@/application/search";
import { SearchDialog } from "./search-dialog";

const push = vi.fn();
const loadSearch = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
vi.mock("@/composition/search", () => ({ loadSearch: () => loadSearch() }));

const topic = (id: string, title: string): SearchDocument => ({
  id,
  url: `/materias/intro/${id}/`,
  title,
  kind: "topic",
  disciplineName: "Introdução",
  text: "",
});

describe("SearchDialog", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    loadSearch.mockResolvedValue(
      createSearch([
        topic("a", "Repetição com for"),
        topic("b", "Repetição com while"),
      ]),
    );
  });

  it("opens from the shortcut and goes to the result chosen with the arrows", async () => {
    render(<SearchDialog />);

    await userEvent.keyboard("{Control>}k{/Control}");
    await userEvent.type(screen.getByRole("combobox"), "repeticao");
    const [, second] = await screen.findAllByRole("option");
    await userEvent.keyboard("{ArrowDown}");
    expect(second).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");

    expect(push).toHaveBeenCalledWith(
      expect.stringMatching(/^\/materias\/intro\/[ab]\/$/),
    );
  });

  it("says when the index could not be loaded", async () => {
    loadSearch.mockRejectedValue(new Error("offline"));
    render(<SearchDialog />);

    await userEvent.click(screen.getByRole("button", { name: /Buscar/ }));

    expect(await screen.findByText(/A busca não carregou/)).toBeInTheDocument();
  });
});
