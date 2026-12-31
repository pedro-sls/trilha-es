import { describe, expect, it } from "vitest";
import { nextStep, type PublishedTopic } from "./next-step";

const topic = (slug: string): PublishedTopic => ({
  id: `intro/${slug}`,
  title: slug,
  disciplineName: "Introdução",
});
const topics = [topic("a"), topic("b")];
const at = "2026-01-01T00:00:00Z";

describe("nextStep", () => {
  it("sends a newcomer to the first topic", () => {
    expect(nextStep(topics, {})).toEqual({ kind: "start", topic: topics[0] });
  });

  it("resumes at the first topic not yet studied", () => {
    expect(nextStep(topics, { "topic:intro/a": at })).toEqual({
      kind: "continue",
      topic: topics[1],
    });
  });

  it("knows when everything published was studied", () => {
    const all = { "topic:intro/a": at, "topic:intro/b": at };

    expect(nextStep(topics, all)).toEqual({ kind: "done" });
  });
});
