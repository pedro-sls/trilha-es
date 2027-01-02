import Link from "next/link";

/** Stays on every page until teachers have reviewed the content. */
export function ReviewNotice() {
  return (
    <aside
      aria-label="Situação do conteúdo"
      className="border-line bg-warn-soft text-ink border-b text-sm"
    >
      <p className="mx-auto max-w-[96rem] px-4 py-2 sm:px-6">
        <strong className="text-warn">Versão em avaliação.</strong> O conteúdo ainda não
        foi conferido por professores.{" "}
        <Link className="link" href="/sobre/#avaliacao">
          Como ajudar
        </Link>
      </p>
    </aside>
  );
}
