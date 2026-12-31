import type { CodeRunReport } from "@/application/ports";
import { RichText } from "../ui/rich-text";

export function CodeReport({ report }: { report: CodeRunReport }) {
  return (
    <div className="mt-3 flex flex-col gap-3">
      {report.error && (
        <div className="border-warn bg-warn-soft rounded-lg border p-3">
          <p className="text-warn font-semibold">O programa parou com um erro</p>
          <p className="mt-1 text-sm whitespace-pre-wrap">
            <RichText text={report.error} />
          </p>
        </div>
      )}
      <ul className="flex flex-col gap-2">
        {report.results.map((result) => (
          <li
            key={result.name}
            className={`rounded-lg border px-3 py-2 ${result.passed ? "border-primary bg-primary-soft" : "border-warn bg-warn-soft"}`}
          >
            <strong>{result.passed ? "✓ Passou: " : "✗ Falhou: "}</strong>
            {result.name}
            {result.message && (
              <span className="block text-sm whitespace-pre-wrap">
                <RichText text={result.message} />
              </span>
            )}
          </li>
        ))}
      </ul>
      {report.output && (
        <div>
          <p className="text-sm font-semibold">Saída do programa</p>
          <pre className="code-block mt-1 max-h-60" tabIndex={0}>
            {report.output}
          </pre>
        </div>
      )}
    </div>
  );
}
