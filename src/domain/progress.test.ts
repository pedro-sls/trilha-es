import { describe, expect, it } from "vitest";
import { mergeProgress } from "./progress";

const OLD = "2026-01-01T00:00:00.000Z";
const NEW = "2026-02-01T00:00:00.000Z";

describe("mergeProgress", () => {
  it("unites both records", () => {
    expect(mergeProgress({ "topic:a/b": OLD }, { "topic:a/c": NEW })).toEqual({
      "topic:a/b": OLD,
      "topic:a/c": NEW,
    });
  });

  it.each([
    [OLD, NEW],
    [NEW, OLD],
  ])("keeps the stored date %s over %s", (stored, added) => {
    expect(mergeProgress({ "topic:a/b": stored }, { "topic:a/b": added })).toEqual({
      "topic:a/b": stored,
    });
  });
});
