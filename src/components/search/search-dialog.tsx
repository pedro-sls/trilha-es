"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Search, SearchDocument } from "@/application/search";
import { loadSearch } from "@/composition/search";

const KIND_LABELS: Record<SearchDocument["kind"], string> = {
  discipline: "Matéria",
  topic: "Tópico",
};

const MAX_RESULTS = 8;

function isTyping(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

interface Status {
  readonly failed: boolean;
  readonly loaded: boolean;
  readonly query: string;
  readonly count: number;
}

function describeStatus({ failed, loaded, query, count }: Status): string {
  if (failed) return "A busca não carregou. Verifique a conexão, feche e abra de novo.";
  if (!loaded) return "Carregando a busca…";
  if (!query.trim()) {
    return "Digite o nome de uma matéria ou um assunto, como “repetição”.";
  }
  if (!count) return "Nada encontrado. Tente outro termo.";
  return `${count} ${count === 1 ? "resultado" : "resultados"}`;
}

export function SearchDialog() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [search, setSearch] = useState<Search | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const results = search && query.trim() ? search(query).slice(0, MAX_RESULTS) : [];

  function open() {
    if (dialog.current?.open) return;
    dialog.current?.showModal();
    if (search) return;
    setFailed(false);
    loadSearch().then(
      (loaded) => setSearch(() => loaded),
      () => setFailed(true),
    );
  }

  useEffect(() => {
    function onKeyDown(event: globalThis.KeyboardEvent) {
      const shortcut =
        (event.key === "k" && (event.ctrlKey || event.metaKey)) ||
        (event.key === "/" && !isTyping(event.target));
      if (!shortcut) return;
      event.preventDefault();
      open();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  });

  function go(url: string) {
    dialog.current?.close();
    setQuery("");
    router.push(url);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (!results.length) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((active + step + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      go(results[active].url);
    }
  }

  return (
    <>
      <button
        type="button"
        className="button button-band max-sm:w-11 max-sm:px-0"
        onClick={open}
        aria-keyshortcuts="Control+K /"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.500"
          strokeLinecap="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
        <span className="max-sm:sr-only">Buscar</span>
        <kbd className="hidden rounded border border-current px-1.5 text-xs font-normal md:inline">
          Ctrl K
        </kbd>
      </button>
      <dialog
        ref={dialog}
        aria-label="Buscar matérias e tópicos"
        className="panel text-ink mx-auto mt-[10vh] w-[min(36rem,calc(100%-2rem))] p-4 backdrop:bg-black/60"
      >
        <div className="flex gap-2">
          <input
            type="search"
            role="combobox"
            aria-label="Buscar matérias e tópicos"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-activedescendant={
              results.length ? `search-result-${active}` : undefined
            }
            aria-autocomplete="list"
            placeholder="Matéria ou assunto"
            autoFocus
            autoComplete="off"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            className="border-line-strong bg-bg min-h-11 min-w-0 flex-1 rounded-lg border px-3"
          />
          <button
            type="button"
            className="button"
            onClick={() => dialog.current?.close()}
          >
            Fechar
          </button>
        </div>
        <ul id="search-results" role="listbox" aria-label="Resultados" className="mt-3">
          {results.map((result, index) => (
            <li
              key={result.id}
              id={`search-result-${index}`}
              role="option"
              aria-selected={index === active}
              onPointerEnter={() => setActive(index)}
              onClick={() => go(result.url)}
              className="aria-selected:border-primary aria-selected:bg-primary-soft cursor-pointer rounded-lg border border-transparent px-3 py-2"
            >
              <span className="block font-semibold">{result.title}</span>
              <span className="text-ink-muted block text-sm">
                {KIND_LABELS[result.kind]}
                {result.kind === "topic" && ` de ${result.disciplineName}`}
              </span>
            </li>
          ))}
        </ul>
        <p role="status" className="text-ink-muted mt-2 text-sm">
          {describeStatus({
            failed,
            loaded: search !== null,
            query,
            count: results.length,
          })}
        </p>
      </dialog>
    </>
  );
}
