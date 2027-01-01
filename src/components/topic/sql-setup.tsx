/** The script that creates the tables the query runs against. */
export function SqlSetup({ setup }: { setup: string }) {
  return (
    <details className="border-line mt-3 rounded-lg border px-3">
      <summary className="cursor-pointer py-2 font-semibold">
        Tabelas e dados deste exercício
      </summary>
      <pre
        className="code-block mb-3 max-h-80"
        tabIndex={0}
        aria-label="SQL que cria e preenche as tabelas"
      >
        {setup.trim()}
      </pre>
    </details>
  );
}
