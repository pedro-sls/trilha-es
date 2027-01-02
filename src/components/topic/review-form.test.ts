import { describe, expect, it } from "vitest";
import { REVIEW_FORM_TOPIC_FIELD, REVIEW_FORM_URL } from "../site";
import { reviewFormUrl } from "./review-form";

describe("reviewFormUrl", () => {
  it("opens the form with the topic filled in", () => {
    const url = new URL(reviewFormUrl("Banco de Dados I", "Junções & subconsultas"));

    expect(url.origin + url.pathname).toBe(REVIEW_FORM_URL);
    expect(url.searchParams.get("usp")).toBe("pp_url");
    expect(url.searchParams.get(REVIEW_FORM_TOPIC_FIELD)).toBe(
      "Banco de Dados I: Junções & subconsultas",
    );
  });
});
