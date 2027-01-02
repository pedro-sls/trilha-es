// @vitest-environment jsdom
import "../testing/setup-dom";
import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { BookList } from "./book-list";

it("writes a single period after an author's initial", () => {
  const books = [
    { author: "KORTH, H.", title: "Banco de dados", publisher: "GEN", year: 2020 },
  ];

  render(<BookList books={books} />);

  expect(screen.getByRole("listitem")).toHaveTextContent(
    "KORTH, H. Banco de dados. GEN, 2020.",
  );
});
