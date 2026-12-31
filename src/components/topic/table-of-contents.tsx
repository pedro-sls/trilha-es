"use client";

interface Entry {
  readonly id: string;
  readonly label: string;
}

function Links({
  entries,
  onFollow,
}: {
  entries: readonly Entry[];
  onFollow?: () => void;
}) {
  return (
    <ul>
      {entries.map((entry) => (
        <li key={entry.id}>
          <a
            href={`#${entry.id}`}
            onClick={onFollow}
            className="hover:border-primary hover:text-primary border-line block border-l-2 py-2 pl-3"
          >
            {entry.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** A sidebar on wide screens; a collapsible bar that stays on top on narrow ones. */
export function TableOfContents({ entries }: { entries: readonly Entry[] }) {
  return (
    <>
      <details className="panel sticky top-0 z-10 mb-6 px-4 text-sm lg:hidden">
        <summary className="cursor-pointer py-3 font-bold">Neste tópico</summary>
        <nav aria-label="Neste tópico" className="pb-3">
          <Links
            entries={entries}
            onFollow={() => document.querySelector("details")?.removeAttribute("open")}
          />
        </nav>
      </details>
      <nav
        aria-label="Neste tópico"
        className="sticky top-6 hidden self-start text-sm lg:block"
      >
        <p className="mb-2 font-bold">Neste tópico</p>
        <Links entries={entries} />
      </nav>
    </>
  );
}
