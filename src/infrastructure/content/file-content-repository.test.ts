import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { stringify } from "yaml";
import { buildSearchDocuments } from "@/application/search";
import { ContentError } from "./content-error";
import { FileContentRepository } from "./file-content-repository";

const CURRICULUM = {
  source: "https://example.com",
  disciplines: [
    {
      code: 11,
      slug: "programacao",
      name: "Programação",
      semester: 1,
      hours: 100,
      prerequisites: [],
    },
  ],
};
const BODY =
  "## Explicação\n\nTexto.\n\n## Erros comuns\n\nErro.\n\n## No dia a dia das empresas\n\nUso.\n";
const QUESTION = {
  id: "pergunta",
  prompt: "Quanto é 1 + 1?",
  options: ["1", "2"],
  answerIndex: 1,
  explanation: "Soma.",
};
const EXERCISE = {
  id: "soma",
  title: "Soma",
  prompt: "Some.",
  starterCode: "",
  hints: ["Dica 1", "Dica 2"],
  solution: "print(2)",
  solutionExplanation: "Imprime.",
  tests: [{ kind: "output", name: "dois", stdin: [], expectedOutput: "2" }],
};
const FOLDER = "topics/programacao/01-variaveis";

let root: string;

beforeEach(async () => {
  root = await mkdtemp(path.join(tmpdir(), "content-"));
  await write("curriculum.json", JSON.stringify(CURRICULUM));
});

afterEach(() => rm(root, { recursive: true, force: true }));

async function write(file: string, text: string) {
  await mkdir(path.dirname(path.join(root, file)), { recursive: true });
  await writeFile(path.join(root, file), text);
}

interface TopicFiles {
  frontmatter?: object;
  body?: string;
  quiz?: object[];
  code?: object[];
  practice?: object[];
}

async function writeTopic(folder = FOLDER, files: TopicFiles = {}) {
  const frontmatter = {
    title: "Variáveis",
    summary: "Guardar valores.",
    estimatedMinutes: 20,
    ...files.frontmatter,
  };
  await write(
    `${folder}/topic.md`,
    `---\n${stringify(frontmatter)}---\n\n${files.body ?? BODY}`,
  );
  await write(
    `${folder}/exercises.yaml`,
    stringify({
      quiz: files.quiz ?? [QUESTION],
      code: files.code ?? [EXERCISE],
      ...(files.practice && { practice: files.practice }),
    }),
  );
}

const repository = () => new FileContentRepository(root);

/** Reads every topic, as the build does. */
async function loadEverything() {
  const content = repository();
  for (const { disciplineSlug, slug } of await content.listTopics()) {
    await content.findTopic(disciplineSlug, slug);
  }
}

async function expectContentError(file: string, field: string, reason?: RegExp) {
  const error = await loadEverything().then(
    () => undefined,
    (thrown: unknown) => thrown,
  );
  expect(error).toBeInstanceOf(ContentError);
  expect(error).toMatchObject({ file: `content/${file}`, field });
  if (reason) expect((error as ContentError).message).toMatch(reason);
}

async function renderExplanation(markdown: string) {
  await writeTopic(FOLDER, { body: BODY.replace("Texto.", () => markdown) });
  const topic = await repository().findTopic("programacao", "variaveis");
  return topic!.explanation;
}

describe("FileContentRepository", () => {
  it("accepts a content folder without plans or topics", async () => {
    expect(await repository().listTopics()).toEqual([]);
    expect(await repository().findPlan("programacao")).toBeUndefined();
    expect((await repository().getCurriculum()).disciplines).toHaveLength(1);
  });

  it("reads a discipline plan", async () => {
    await write(
      "disciplines/programacao.yaml",
      stringify({ syllabus: "Ementa.", plannedTopics: ["Um"], basicBibliography: [] }),
    );

    expect(await repository().findPlan("programacao")).toEqual({
      disciplineSlug: "programacao",
      syllabus: "Ementa.",
      plannedTopics: ["Um"],
      basicBibliography: [],
    });
  });

  it("lists topics by folder number and loads one with its sections", async () => {
    await writeTopic("topics/programacao/02-lacos", {
      frontmatter: { requires: ["programacao/variaveis"] },
    });
    await writeTopic();

    const topics = await repository().listTopics();
    expect(topics.map((topic) => [topic.id, topic.order])).toEqual([
      ["programacao/variaveis", 1],
      ["programacao/lacos", 2],
    ]);
    const topic = await repository().findTopic("programacao", "variaveis");
    expect(topic).toMatchObject({
      sourcePath: `content/${FOLDER}/topic.md`,
      explanation: "<p>Texto.</p>",
      commonMistakes: "<p>Erro.</p>",
      industryUse: "<p>Uso.</p>",
      quiz: [QUESTION],
      codeExercises: [{ ...EXERCISE, language: "python" }],
      practice: [],
    });
    expect(await repository().findTopic("programacao", "nada")).toBeUndefined();
  });

  it("accepts CRLF files", async () => {
    await writeTopic();
    const source = `---\ntitle: T\nsummary: S\nestimatedMinutes: 1\n---\n${BODY}`;
    await write(`${FOLDER}/topic.md`, source.replaceAll("\n", "\r\n"));

    expect(await repository().listTopics()).toHaveLength(1);
  });

  it("drops embedded HTML and dangerous URLs", async () => {
    const html = await renderExplanation(
      '<script>alert(1)</script>\n\n<img src=x onerror="alert(1)">\n\n[a](javascript:alert(1)) [b](https://example.com)',
    );

    expect(html).not.toMatch(/script|onerror|alert|<img/);
    expect(html).toContain('<a href="https://example.com">b</a>');
  });

  it("drops images, which could come from other sites", async () => {
    const html = await renderExplanation(
      "antes ![x](https://example.com/x.png) depois",
    );

    expect(html).not.toContain("example.com");
  });

  it("highlights code with CSS variables for both themes", async () => {
    const html = await renderExplanation('```python\nprint("oi")\n```');

    expect(html).toContain("--shiki-light:");
    expect(html).toContain("--shiki-dark:");
  });

  it("renders blocks without a known language", async () => {
    const html = await renderExplanation("```cobol\nMOVE\n```\n\n```\nsaída\n```");

    expect(html.match(/class="shiki/g)).toHaveLength(2);
  });

  it("wraps tables in a focusable scroll container", async () => {
    const html = await renderExplanation("| a |\n| - |\n| 1 |");

    expect(html).toMatch(/<div class="table-scroll"[^>]*tabindex="0"[^>]*>\s*<table>/);
  });

  it("does not split on headings inside code blocks", async () => {
    const html = await renderExplanation(
      "```python\n## comentário\n```\n\n### Detalhe",
    );

    expect(html).toContain("<h3>Detalhe</h3>");
  });

  it("keeps reference links defined in another section", async () => {
    await writeTopic(FOLDER, {
      body: `${BODY.replace("Texto.", "[doc][d]")}\n[d]: https://example.com\n`,
    });

    const topic = await repository().findTopic("programacao", "variaveis");
    expect(topic!.explanation).toContain('href="https://example.com"');
  });
});

describe("content validation", () => {
  it("leaves topic texts unread until they are requested", async () => {
    await writeTopic();
    await writeTopic("topics/programacao/02-lacos", { body: "sem seções" });

    const content = repository();

    expect(await content.listTopics()).toHaveLength(2);
    await expect(content.findTopic("programacao", "variaveis")).resolves.toBeDefined();
    await expect(content.findTopic("programacao", "lacos")).rejects.toThrow(
      "content/topics/programacao/02-lacos/topic.md",
    );
  });

  it("stops the search index, built before the site, on a broken topic", async () => {
    await writeTopic(FOLDER, { quiz: [{ ...QUESTION, answerIndex: 9 }] });

    await expect(buildSearchDocuments(repository())).rejects.toThrow(ContentError);
  });

  it.each(["variaveis", "1-variaveis", "01_variaveis", "01-Variaveis"])(
    "rejects the folder %s",
    async (name) => {
      await writeTopic(`topics/programacao/${name}`);

      await expectContentError(`topics/programacao/${name}`, "pasta");
    },
  );

  it("rejects a repeated order", async () => {
    await writeTopic();
    await writeTopic("topics/programacao/01-lacos");

    await expectContentError(FOLDER, "ordem");
  });

  it("rejects a repeated topic slug", async () => {
    await writeTopic();
    await writeTopic("topics/programacao/02-variaveis");

    await expectContentError("topics/programacao/02-variaveis", "id");
  });

  it("rejects topics of an unknown discipline", async () => {
    await writeTopic("topics/quimica/01-atomos");

    await expectContentError("topics/quimica", "pasta");
  });

  it("rejects a plan of an unknown discipline", async () => {
    await write("disciplines/quimica.yaml", "syllabus: x");

    await expectContentError("disciplines/quimica.yaml", "nome do arquivo");
  });

  it("rejects unknown fields, naming them", async () => {
    await writeTopic(FOLDER, { frontmatter: { titel: "x" } });

    await expectContentError(`${FOLDER}/topic.md`, "titel");
  });

  it("cites the file when YAML cannot be parsed", async () => {
    await writeTopic();
    await write(`${FOLDER}/exercises.yaml`, "quiz: [");

    await expectContentError(`${FOLDER}/exercises.yaml`, "sintaxe");
  });

  it("requires both files of a topic", async () => {
    await writeTopic();
    await rm(path.join(root, FOLDER, "exercises.yaml"));

    await expectContentError(`${FOLDER}/exercises.yaml`, "arquivo");
  });

  it.each([
    ["unknown", ["programacao/nada"], /inexistente/],
    ["self-referencing", ["programacao/variaveis"], /a si mesmo/],
    ["malformed", ["variaveis"], /<matéria>/],
  ])("rejects an %s requirement", async (_, requires, reason) => {
    await writeTopic(FOLDER, { frontmatter: { requires } });

    await expectContentError(`${FOLDER}/topic.md`, "requires[0]", reason);
  });

  it("rejects cyclic requirements", async () => {
    await writeTopic(FOLDER, { frontmatter: { requires: ["programacao/lacos"] } });
    await writeTopic("topics/programacao/02-lacos", {
      frontmatter: { requires: ["programacao/variaveis"] },
    });

    await expectContentError(
      "topics/programacao/02-lacos/topic.md",
      "requires[0]",
      /ciclo/,
    );
  });

  it.each([
    ["missing", "## Explicação\n\na\n\n## Erros comuns\n\nb\n"],
    ["extra", `${BODY}\n## Extra\n\nx\n`],
    ["preceded by text", `Intro.\n\n${BODY}`],
  ])("rejects a body with a section %s", async (_, body) => {
    await writeTopic(FOLDER, { body });

    await expectContentError(`${FOLDER}/topic.md`, "seções");
  });

  it("rejects an empty section", async () => {
    await writeTopic(FOLDER, { body: BODY.replace("Erro.", "") });

    await expectContentError(`${FOLDER}/topic.md`, "Erros comuns");
  });

  it.each([
    [{ quiz: [{ ...QUESTION, answerIndex: 2 }] }, "quiz[0].answerIndex"],
    [{ quiz: [QUESTION, QUESTION] }, "quiz[1].id"],
    [{ code: [{ ...EXERCISE, id: QUESTION.id }] }, "code[0].id"],
    [{ code: [{ ...EXERCISE, hints: ["só uma"] }] }, "code[0].hints"],
    [{ code: [{ ...EXERCISE, tests: [] }] }, "code[0].tests"],
    [{ quiz: [{ ...QUESTION, options: ["1", "1"] }] }, "quiz[0].options"],
    [{ code: [{ ...EXERCISE, hints: ["igual", "igual"] }] }, "code[0].hints"],
    [
      { code: [{ ...EXERCISE, tests: [...EXERCISE.tests, ...EXERCISE.tests] }] },
      "code[0].tests",
    ],
  ])("rejects invalid exercises %#", async (files, field) => {
    await writeTopic(FOLDER, files);

    await expectContentError(`${FOLDER}/exercises.yaml`, field);
  });

  it("rejects ids too long to be stored as progress", async () => {
    const id = "a".repeat(200);
    await writeTopic(FOLDER, { quiz: [{ ...QUESTION, id }] });

    await expectContentError(`${FOLDER}/exercises.yaml`, "id", /200/);
  });

  it.each(["com_sublinhado", "Maiuscula", "com#cerquilha"])(
    "rejects the exercise id %s",
    async (id) => {
      await writeTopic(FOLDER, { quiz: [{ ...QUESTION, id }] });

      await expectContentError(`${FOLDER}/exercises.yaml`, "quiz[0].id");
    },
  );

  it("rejects an invalid curriculum graph", async () => {
    const disciplines = [{ ...CURRICULUM.disciplines[0], prerequisites: [99] }];
    await write("curriculum.json", JSON.stringify({ ...CURRICULUM, disciplines }));

    await expectContentError("curriculum.json", "disciplines");
  });
});

const PRACTICE = {
  id: "derivada",
  title: "Derivada",
  prompt: "Derive:\n\n$$\nf(x) = x^2\n$$\n\n| a |\n| - |\n| 1 |\n",
  hints: ["Use $$x^n$$.", "Regra da `potência`."],
  solution: "1. $$f'(x) = 2x$$\n",
};

async function loadTopic(files: TopicFiles) {
  await writeTopic(FOLDER, files);
  const topic = await repository().findTopic("programacao", "variaveis");
  return topic!;
}

async function expectRenderError(files: TopicFiles, file: string, field: string) {
  await expect(loadTopic(files)).rejects.toMatchObject({
    file: `content/${FOLDER}/${file}`,
    field,
    message: expect.stringContaining("fórmula inválida"),
  });
}

describe("formulas", () => {
  it("renders inline and block formulas as MathML", async () => {
    const html = await renderExplanation(
      "A área é $$A = \\pi r^2$$.\n\n$$\n\\sum_{i=1}^{n} i\n$$",
    );

    expect(html).toContain("<mi>π</mi>");
    expect(html.match(/<math /g)).toHaveLength(2);
    expect(html.match(/display="block"/g)).toHaveLength(1);
    expect(html).toMatch(
      /<span class="math-scroll" tabindex="0"[^>]*><span class="katex"><math/,
    );
    expect(html).not.toMatch(/katex-html|style=|<link/);
  });

  it("keeps a single dollar and code blocks as text", async () => {
    const html = await renderExplanation("Custa R$ 10 ou R$ 20, e `$$` é o PID.");

    expect(html).not.toContain("<math");
    expect(html).toContain("R$ 10 ou R$ 20");
    expect(html).toContain("<code>$$</code>");
  });

  it.each([
    ["an unknown command", "$$\\nada{x}$$"],
    ["a link", "$$\\href{javascript:alert(1)}{x}$$"],
    ["a url", "$$\\url{https://example.com}$$"],
    ["an HTML attribute", "$$\\htmlData{onclick=alert(1)}{x}$$"],
    ["a class", "$$\\htmlClass{x}{y}$$"],
    ["an image", "$$\\includegraphics{https://example.com/a.png}$$"],
    ["a link behind a macro", "$$\\def\\a{\\href{https://example.com}{x}}\\a$$"],
    ["a recursive macro", "$$\\def\\a{\\a}\\a$$"],
    ["a missing delimiter", "o valor $$x + 1"],
  ])("stops the build on %s", async (_, formula) => {
    await expectRenderError(
      { body: BODY.replace("Erro.", () => formula) },
      "topic.md",
      "Erros comuns",
    );
  });

  it("cannot be used to inject HTML", async () => {
    const html = await renderExplanation("$$\\text{<img src=x onerror=alert(1)>}$$");

    expect(html).not.toContain("<img");
  });
});

describe("exercise texts", () => {
  it("become inline HTML with code and formulas, everything else escaped", async () => {
    const prompt = '<b>"a" & `x<y`</b> vale $$x^2$$ por R$ 5';
    const topic = await loadTopic({ quiz: [{ ...QUESTION, prompt }] });

    const html = topic.quiz[0].prompt;
    expect(html).toContain(
      '&lt;b&gt;&quot;a&quot; &amp; <code class="inline-code">x&lt;y</code>&lt;/b&gt; vale <span class="katex"><math',
    );
    expect(html).toContain("por R$ 5");
    expect(html).not.toContain("<p>");
  });

  it("render practice statements and solutions as markdown", async () => {
    const [practice] = (await loadTopic({ practice: [PRACTICE] })).practice;

    expect(practice.prompt).toContain('display="block"');
    expect(practice.prompt).toContain('class="table-scroll"');
    expect(practice.solution).toContain("<ol>");
    expect(practice.hints[1]).toBe(
      'Regra da <code class="inline-code">potência</code>.',
    );
  });

  it.each([
    [{ quiz: [{ ...QUESTION, options: ["1", "$$\\x$$"] }] }, "quiz[0].options[1]"],
    [{ code: [{ ...EXERCISE, hints: ["a", "$$x"] }] }, "code[0].hints[1]"],
    [
      { practice: [{ ...PRACTICE, solution: "$$\\frac{1}$$" }] },
      "practice[0].solution",
    ],
  ])("point at the field with a broken formula %#", async (files, field) => {
    await expectRenderError(files, "exercises.yaml", field);
  });
});

describe("code exercise languages", () => {
  const assertion = { kind: "assertion", name: "teste", code: "check(true)" };
  const output = { kind: "output", name: "teste", expectedOutput: "1" };
  const sql = { ...EXERCISE, language: "sql", setup: "CREATE TABLE t (a);" };

  it.each([
    {
      ...EXERCISE,
      language: "javascript",
      tests: [output, { ...assertion, name: "b" }],
    },
    { ...EXERCISE, language: "html", tests: [assertion] },
    { ...sql, tests: [{ ...output, query: "SELECT a FROM t" }] },
  ])("accepts $language and defaults stdin", async (exercise) => {
    const [loaded] = (await loadTopic({ code: [exercise] })).codeExercises;

    expect(loaded.language).toBe(exercise.language);
    expect(loaded.tests[0].stdin).toEqual([]);
  });

  it.each([
    [{ ...EXERCISE, language: "ruby" }, "language"],
    [{ ...sql, setup: undefined, tests: [output] }, "setup"],
    [{ ...EXERCISE, setup: "SELECT 1" }, "setup"],
    [{ ...EXERCISE, language: "html", tests: [output] }, "tests[0].kind"],
    [{ ...sql, tests: [assertion] }, "tests[0].kind"],
    [{ ...EXERCISE, tests: [{ ...output, query: "SELECT 1" }] }, "tests[0].query"],
    [
      { ...EXERCISE, language: "javascript", tests: [{ ...output, stdin: ["1"] }] },
      "tests[0].stdin",
    ],
  ])("rejects a language rule violation %#", async (exercise, field) => {
    await writeTopic(FOLDER, { code: [exercise] });

    await expectContentError(`${FOLDER}/exercises.yaml`, `code[0].${field}`);
  });

  it.each([
    [{ practice: [{ ...PRACTICE, hints: ["só uma"] }] }, "practice[0].hints"],
    [{ practice: [{ ...PRACTICE, hints: ["a", "a"] }] }, "practice[0].hints"],
    [{ practice: [{ ...PRACTICE, id: QUESTION.id }] }, "practice[0].id"],
  ])("rejects invalid practice %#", async (files, field) => {
    await writeTopic(FOLDER, files);

    await expectContentError(`${FOLDER}/exercises.yaml`, field);
  });
});
