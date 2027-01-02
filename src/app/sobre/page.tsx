import type { Metadata } from "next";
import Link from "next/link";
import { CURRICULUM_SOURCE_URL, REPOSITORY_URL } from "@/components/site";

export const metadata: Metadata = {
  title: "Sobre",
  description: "O que é o Trilha ES, quem faz e como contribuir.",
  alternates: { canonical: "/sobre/" },
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <h1>Sobre o Trilha ES</h1>
      <div className="prose mt-4">
        <p>
          Um guia de estudos para quem cursa Engenharia de Software no IFPB, em João
          Pessoa. Aqui você vê o que cada matéria exige e libera, estuda os assuntos já
          escritos, pratica e descobre onde aquilo aparece no trabalho.
        </p>
        <p>
          <strong>
            É um projeto independente de estudantes, não um canal oficial do IFPB.
          </strong>{" "}
          A matriz segue o{" "}
          <a href={CURRICULUM_SOURCE_URL}>fluxograma publicado pelo curso</a>. Para
          decisões de matrícula, confirme com a coordenação.
        </p>
        <h2 id="avaliacao">Conteúdo em avaliação</h2>
        <p>
          Os textos seguem os planos de ensino e a bibliografia do curso, mas ainda não
          foram conferidos por professores das matérias. Se você dá aula de uma delas,
          sua leitura é muito bem-vinda. No fim de cada tópico, “Avaliar este tópico”
          abre um formulário curto, que não pede login.
        </p>
        <h2>Como contribuir</h2>
        <p>
          Os textos e exercícios ficam no{" "}
          <a href={REPOSITORY_URL}>repositório no GitHub</a> e passam por revisão antes
          de entrar no site. Em cada tópico, o link “Sugerir correção no GitHub” abre o
          arquivo certo para editar.
        </p>
        <h2>Programas de terceiros</h2>
        <p>
          Os exercícios de Python rodam com o{" "}
          <a href="https://github.com/pyodide/pyodide">Pyodide</a>, sob a licença MPL
          2.0, e os de SQL, com o <a href="https://github.com/sql-js/sql.js">sql.js</a>,
          sob a licença MIT. Os links levam ao código-fonte.
        </p>
        <h2>Seus dados</h2>
        <p>
          O site funciona sem conta. Veja o que é guardado na{" "}
          <Link href="/privacidade/">página de privacidade</Link>.
        </p>
      </div>
    </article>
  );
}
