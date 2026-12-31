import Link from "next/link";
import { REPOSITORY_URL } from "../site";

export function SiteFooter() {
  return (
    <footer className="border-line bg-surface text-ink-muted mt-16 border-t text-sm">
      <div className="mx-auto flex max-w-[96rem] flex-col gap-3 px-4 py-8 sm:flex-row sm:justify-between sm:px-6">
        <p className="max-w-prose">
          Projeto independente feito por estudantes. Não é um canal oficial do IFPB.
          Para decisões de matrícula, confirme com a coordenação do curso.
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li>
            <Link className="link" href="/sobre/">
              Sobre
            </Link>
          </li>
          <li>
            <Link className="link" href="/privacidade/">
              Privacidade
            </Link>
          </li>
          <li>
            <a className="link" href={REPOSITORY_URL}>
              Código no GitHub
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
