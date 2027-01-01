import { describe, expect, it } from "vitest";
import { Curriculum } from "@/domain/curriculum";
import type { SafeHtml, Topic } from "@/domain/topic";
import type { ContentRepository } from "./ports";
import { buildSearchDocuments, createSearch, type SearchDocument } from "./search";

function document(id: string, title: string, text = ""): SearchDocument {
  return { id, url: `/${id}/`, title, kind: "topic", disciplineName: "Base", text };
}

const search = createSearch([
  document("a", "Estruturas de repetição", "laços for e while"),
  document("b", "Funções", "uso de repetição dentro de funções"),
  document("c", "Álgebra Linear", "matrizes"),
]);
const ids = (query: string) => search(query).map((result) => result.id);

describe("createSearch", () => {
  it("ignores accents and case in both directions", () => {
    expect(ids("ALGEBRA")).toEqual(["c"]);
    expect(ids("funçoes")).toEqual(["b"]);
  });

  it("matches prefixes and small typos", () => {
    expect(ids("matri")).toEqual(["c"]);
    expect(ids("matrises")).toEqual(["c"]);
  });

  it("ranks title matches first", () => {
    expect(ids("repetição")).toEqual(["a", "b"]);
  });

  it("requires every word", () => {
    expect(ids("repetição while")).toEqual(["a"]);
  });

  it("returns nothing for an empty or unmatched query", () => {
    expect(ids("  ")).toEqual([]);
    expect(ids("química")).toEqual([]);
  });
});

describe("buildSearchDocuments", () => {
  it("describes disciplines and topics with plain text and their URLs", async () => {
    const summary = {
      id: "prog/lacos",
      slug: "lacos",
      disciplineSlug: "prog",
      order: 1,
      title: "Laços",
      summary: "Repetir.",
      estimatedMinutes: 10,
      requires: [],
    } as const;
    const topic: Topic = {
      ...summary,
      sourcePath: "content/topics/prog/01-lacos/topic.md",
      explanation:
        '<p>a &#x3C; b <span style="x">ok</span> <math><semantics><mi>x</mi><annotation encoding="application/x-tex">\\chi</annotation></semantics></math> &lt; y</p>' as SafeHtml,
      commonMistakes: "<p>erro</p>" as SafeHtml,
      industryUse: "<p>uso</p>" as SafeHtml,
      references: [],
      quiz: [],
      codeExercises: [],
      practice: [],
    };
    const repository: ContentRepository = {
      getCurriculum: async () =>
        new Curriculum([
          {
            code: 11,
            slug: "prog",
            name: "Programação",
            semester: 1,
            hours: 100,
            prerequisites: [],
          },
        ]),
      findPlan: async () => ({
        disciplineSlug: "prog",
        syllabus: "Ementa.",
        plannedTopics: ["Laços"],
        basicBibliography: [],
      }),
      listTopics: async () => [summary],
      findTopic: async () => topic,
    };

    expect(await buildSearchDocuments(repository)).toEqual([
      {
        id: "discipline:prog",
        url: "/materias/prog/",
        title: "Programação",
        kind: "discipline",
        disciplineName: "Programação",
        text: "Ementa. Laços",
      },
      {
        id: "topic:prog/lacos",
        url: "/materias/prog/lacos/",
        title: "Laços",
        kind: "topic",
        disciplineName: "Programação",
        text: "Repetir. a < b ok x < y erro uso",
      },
    ]);
  });
});
