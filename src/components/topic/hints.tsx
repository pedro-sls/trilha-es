"use client";

import { useState } from "react";
import type { InlineHtml as Html } from "@/domain/topic";
import { InlineHtml } from "../ui/inline-html";

/** Hints revealed one at a time, from the gentlest to the most explicit. */
export function useHints(hints: readonly Html[]) {
  const [revealed, setRevealed] = useState(0);

  const button = revealed < hints.length && (
    <button type="button" className="button" onClick={() => setRevealed(revealed + 1)}>
      Ver dica {revealed + 1} de {hints.length}
    </button>
  );

  const list = (
    <ol aria-live="polite" className="mt-3 flex flex-col gap-2">
      {hints.slice(0, revealed).map((hint, index) => (
        <li key={hint} className="border-line bg-sunken rounded-lg border px-3 py-2">
          <strong>Dica {index + 1}: </strong>
          <InlineHtml html={hint} />
        </li>
      ))}
    </ol>
  );

  return { button, list };
}
