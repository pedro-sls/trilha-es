"use client";

import { useEffect, useRef } from "react";
import { showHtmlPreview } from "@/composition/browser";

interface HtmlPreviewProps {
  readonly source: string;
  /** Changes on each run, so that the same code is rendered again. */
  readonly revision: number;
}

/**
 * The page as last run, in an isolated frame. It is not refreshed while typing:
 * a half written endless loop could freeze the tab.
 */
export function HtmlPreview({ source, revision }: HtmlPreviewProps) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => showHtmlPreview(host.current!, source), [source, revision]);

  return (
    <div className="mt-3">
      <p className="text-sm font-semibold">Prévia da página</p>
      <p className="text-ink-muted text-xs">Atualiza quando você executa.</p>
      <div
        ref={host}
        className="border-line-strong mt-1 h-80 overflow-hidden rounded-lg border"
      />
    </div>
  );
}
