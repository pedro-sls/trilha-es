// Runs one JavaScript exercise test inside a disposable worker. The same file is
// executed by the automated tests, so it must not depend on anything else.
(() => {
  const MAX_OUTPUT = 10_000;
  const MAX_MESSAGE = 300;
  // Kept here so that the student's code cannot post a result of its own.
  const send = self.postMessage.bind(self);
  Object.defineProperty(self, "postMessage", { value: undefined });
  const AsyncFunction = (async () => {}).constructor;

  class CheckFailed extends Error {}
  class OutputLimit extends Error {}

  let output = "";

  const show = (value) => {
    if (typeof value === "string") return value;
    if (typeof value !== "object" || value === null) return String(value);
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  };

  const log = (...values) => {
    output += `${values.map(show).join(" ")}\n`;
    if (output.length > MAX_OUTPUT) {
      output = output.slice(0, MAX_OUTPUT);
      throw new OutputLimit();
    }
  };

  const console = { log, info: log, debug: log, warn() {}, error() {} };

  const check = (condition, message) => {
    if (!condition) throw new CheckFailed(message ?? "O resultado não é o esperado.");
  };

  function describe(error) {
    if (error instanceof OutputLimit) {
      return "Seu programa imprimiu texto demais. Há um laço que nunca termina?";
    }
    const text = String(error?.message ?? error).slice(0, MAX_MESSAGE);
    if (error instanceof SyntaxError) {
      return `Erro de sintaxe: confira parênteses, chaves e aspas (${text}).`;
    }
    if (error instanceof ReferenceError) {
      const name = /^(\S+) is not defined/.exec(text)?.[1];
      if (name) return `O nome \`${name}\` não foi definido. Confira a grafia.`;
      return `Uma variável foi usada antes de ser declarada (${text}).`;
    }
    if (error instanceof RangeError && text.includes("call stack")) {
      return "Recursão sem fim: confira a condição de parada.";
    }
    if (error instanceof TypeError) return `Operação com tipo incompatível (${text}).`;
    return `Erro ${error?.name ?? ""}: ${text}`;
  }

  async function execute(source, assertion) {
    output = "";
    let printed = null;
    let error = null;
    let failure = null;
    let checked = false;
    const finished = () => {
      printed = output;
      checked = true;
    };
    try {
      // Alone first, so that a syntax error is reported against the student's code.
      new AsyncFunction(source);
      // In one function, the test sees every name the program declared.
      const body =
        assertion === null ? source : `${source}\n;__finished();\n${assertion}`;
      const program = new AsyncFunction("console", "check", "__finished", body);
      await program(console, check, finished);
      // Lets already settled promises and zero-delay timers print.
      await new Promise((resolve) => setTimeout(resolve, 0));
      if (assertion !== null && !checked) {
        failure = "O programa terminou antes da verificação. Há um `return` sobrando?";
      }
    } catch (thrown) {
      if (thrown instanceof CheckFailed) failure = thrown.message.slice(0, MAX_MESSAGE);
      else if (checked && thrown instanceof ReferenceError) {
        failure = `Seu código precisa definir o que o teste usa. ${describe(thrown)}`;
      } else if (checked) failure = describe(thrown);
      else error = describe(thrown);
    }
    return { output: printed ?? output, error, failure };
  }

  self.onmessage = async ({ data }) => {
    send(await execute(data.source, data.assertion));
  };
})();
