import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1>Esta página não existe</h1>
      <p className="text-ink-muted mt-3">
        O endereço pode ter mudado. Use a busca no topo ou volte para o mapa do curso.
      </p>
      <Link href="/" className="button button-primary mt-5">
        Ver o mapa do curso
      </Link>
    </div>
  );
}
