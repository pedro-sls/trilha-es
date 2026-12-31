// @vitest-environment jsdom
import "../testing/setup-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Quiz } from "./quiz";

const question = {
  id: "q1",
  prompt: "Quantas vezes `range(3)` repete?",
  options: ["2", "3"],
  answerIndex: 1,
  explanation: "`range(3)` produz três números.",
};

describe("Quiz", () => {
  it("only explains the answer once the student gets it right", async () => {
    render(<Quiz questions={[question]} />);
    const check = screen.getByRole("button", { name: "Conferir resposta" });
    expect(check).toBeDisabled();

    await userEvent.click(screen.getByRole("radio", { name: "2" }));
    await userEvent.click(check);
    expect(screen.getByRole("status")).toHaveTextContent("Ainda não");
    expect(screen.getByRole("status")).not.toHaveTextContent("três números");

    await userEvent.click(screen.getByRole("radio", { name: "3" }));
    await userEvent.click(check);
    expect(screen.getByRole("status")).toHaveTextContent("Correto");
    expect(screen.getByRole("status")).toHaveTextContent("três números");
  });
});
