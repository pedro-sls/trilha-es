import { disciplinePath } from "@/application/routes";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { REPOSITORY_URL, SITE_NAME } from "@/components/site";
import { TopicList } from "@/components/topic/topic-list";
import { contentRepository } from "@/composition/content";
import type { Discipline } from "@/domain/curriculum";
import type { BookReference } from "@/domain/topic";
import { keepNumeralsTogether } from "@/components/ui/discipline-name";
import { BookList } from "@/components/ui/book-list";

export const dynamicParams = false;

export async function generateStaticParams() {
  const curriculum = await contentRepository.getCurriculum();
  return curriculum.disciplines.map(({ slug }) => ({ slug }));
}

async function findDiscipline(slug: string) {
  const curriculum = await contentRepository.getCurriculum();
  const discipline = curriculum.findBySlug(slug);
  if (!discipline) notFound();
  return { curriculum, discipline };
}

export async function generateMetadata({
  params,
}: PageProps<"/materias/[slug]">): Promise<Metadata> {
  const { discipline } = await findDiscipline((await params).slug);
  const description = `${discipline.name}: ${discipline.semester}º semestre, ${discipline.hours} horas. Pré-requisitos, ementa e tópicos no ${SITE_NAME}.`;
  return {
    title: discipline.name,
    description,
    alternates: { canonical: disciplinePath(discipline.slug) },
  };
}

function Links({ items, empty }: { items: readonly Discipline[]; empty: string }) {
  if (!items.length) return <p className="text-ink-muted">{empty}</p>;
  return (
    <ul>
      {items.map((item) => (
        <li key={item.code}>
          <Link className="link" href={disciplinePath(item.slug)}>
            {keepNumeralsTogether(item.name)}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default async function DisciplinePage({
  params,
}: PageProps<"/materias/[slug]">) {
  const { slug } = await params;
  const { curriculum, discipline } = await findDiscipline(slug);
  const plan = await contentRepository.findPlan(slug);
  const topics = (await contentRepository.listTopics()).filter(
    (topic) => topic.disciplineSlug === slug,
  );
  // A topic's number is its position in the official plan.
  const written = new Set(topics.map((topic) => topic.order));
  const missing =
    plan?.plannedTopics.filter((_, index) => !written.has(index + 1)) ?? [];
  const books: readonly BookReference[] = plan?.basicBibliography ?? [];

  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <nav aria-label="Você está em" className="text-sm">
        <Link className="link inline-block py-0.5" href="/">
          Mapa do curso
        </Link>
      </nav>
      <h1 className="mt-3">{keepNumeralsTogether(discipline.name)}</h1>
      <p className="text-ink-muted mt-2">
        {discipline.semester}º semestre, {discipline.hours} horas
      </p>
      {discipline.note && (
        <p className="border-warn bg-warn-soft mt-4 rounded-lg border p-4">
          <strong>Atenção: </strong>
          {discipline.note}
        </p>
      )}

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <section className="panel p-4" aria-labelledby="requires">
          <h2 id="requires" className="text-base">
            Antes, você precisa de
          </h2>
          <div className="mt-2">
            <Links
              items={curriculum.prerequisitesOf(discipline)}
              empty="Nenhum pré-requisito."
            />
          </div>
        </section>
        <section className="panel p-4" aria-labelledby="unlocks">
          <h2 id="unlocks" className="text-base">
            Depois, ela libera
          </h2>
          <div className="mt-2">
            <Links
              items={curriculum.unlockedBy(discipline)}
              empty="Não é pré-requisito de outra matéria."
            />
          </div>
        </section>
      </div>

      {plan && (
        <section className="mt-10">
          <h2>Ementa</h2>
          <p className="mt-3 whitespace-pre-line">{plan.syllabus}</p>
        </section>
      )}

      <section className="mt-10">
        <h2>Tópicos para estudar</h2>
        {topics.length ? (
          <div className="mt-1">
            <TopicList topics={topics} />
          </div>
        ) : (
          <div className="panel mt-3 p-4">
            <p>
              Os tópicos com explicação e exercícios cobrem os semestres iniciais do
              curso. Para esta matéria, esta página reúne o que diz o plano oficial.
            </p>
            <p className="mt-2 text-sm">
              Já cursou?{" "}
              <a className="link" href={REPOSITORY_URL}>
                Contribua com um tópico no GitHub
              </a>
              .
            </p>
          </div>
        )}
      </section>

      {missing.length > 0 && (
        <section className="mt-10">
          <h2>Previsto no plano da matéria</h2>
          <ul className="mt-3 list-disc pl-6">
            {missing.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </section>
      )}

      {books.length > 0 && (
        <section className="mt-10">
          <h2>Bibliografia básica</h2>
          <div className="mt-3">
            <BookList books={books} />
          </div>
        </section>
      )}
    </article>
  );
}
