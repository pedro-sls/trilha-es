import { disciplinePath, topicPath } from "@/application/routes";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { REPOSITORY_URL } from "@/components/site";
import { CodeExercises } from "@/components/topic/code-exercises";
import { Quiz } from "@/components/topic/quiz";
import { StudyButton } from "@/components/topic/study-button";
import { BookList } from "@/components/ui/book-list";
import { contentRepository } from "@/composition/content";
import type { SafeHtml, TopicSummary } from "@/domain/topic";

export const dynamicParams = false;

export async function generateStaticParams() {
  const topics = await contentRepository.listTopics();
  return topics.map((topic) => ({ slug: topic.disciplineSlug, topico: topic.slug }));
}

type Props = PageProps<"/materias/[slug]/[topico]">;

async function findTopic({ params }: Props) {
  const { slug, topico } = await params;
  const topic = await contentRepository.findTopic(slug, topico);
  if (!topic) notFound();
  return topic;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const topic = await findTopic(props);
  return {
    title: topic.title,
    description: topic.summary,
    alternates: { canonical: topicPath(topic.id) },
  };
}

function Section({ id, title, html }: { id: string; title: string; html: SafeHtml }) {
  return (
    <section className="mt-10" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <div className="prose mt-3" dangerouslySetInnerHTML={{ __html: html }} />
    </section>
  );
}

function NeighbourLink({ topic, label }: { topic: TopicSummary; label: string }) {
  return (
    <Link href={topicPath(topic.id)} className="panel hover:border-primary block p-4">
      <span className="text-ink-muted block text-sm">{label}</span>
      <span className="text-primary font-bold">{topic.title}</span>
    </Link>
  );
}

export default async function TopicPage(props: Props) {
  const topic = await findTopic(props);
  const curriculum = await contentRepository.getCurriculum();
  const discipline = curriculum.findBySlug(topic.disciplineSlug);
  const allTopics = await contentRepository.listTopics();
  const siblings = allTopics
    .filter((item) => item.disciplineSlug === topic.disciplineSlug)
    .toSorted((a, b) => a.order - b.order);
  const position = siblings.findIndex((item) => item.id === topic.id);
  const previous = siblings[position - 1];
  const next = siblings[position + 1];
  const required = allTopics.filter((item) => topic.requires.includes(item.id));

  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <nav aria-label="Você está em" className="flex flex-wrap gap-x-2 text-sm">
        <Link className="link" href="/">
          Mapa do curso
        </Link>
        <span aria-hidden="true">/</span>
        <Link className="link" href={disciplinePath(topic.disciplineSlug)}>
          {discipline?.name}
        </Link>
      </nav>
      <h1 className="mt-3">{topic.title}</h1>
      <p className="text-ink-muted mt-2 text-lg">{topic.summary}</p>
      <p className="text-ink-muted mt-1 text-sm">
        Cerca de {topic.estimatedMinutes} minutos
      </p>

      {required.length > 0 && (
        <aside
          aria-labelledby="before"
          className="panel border-l-brand mt-6 border-l-4 p-4"
        >
          <h2 id="before" className="text-base">
            Antes deste tópico, veja
          </h2>
          <ul className="mt-2">
            {required.map((item) => (
              <li key={item.id}>
                <Link className="link" href={topicPath(item.id)}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}

      <Section id="explanation" title="Explicação" html={topic.explanation} />
      <Section id="mistakes" title="Erros comuns" html={topic.commonMistakes} />
      <Section
        id="industry"
        title="No dia a dia das empresas"
        html={topic.industryUse}
      />

      {topic.quiz.length > 0 && (
        <section className="mt-10" aria-labelledby="quiz">
          <h2 id="quiz">Exercícios de fixação</h2>
          <div className="mt-3">
            <Quiz key={topic.id} questions={topic.quiz} />
          </div>
        </section>
      )}

      {topic.codeExercises.length > 0 && (
        <section className="mt-10" aria-labelledby="code">
          <h2 id="code">Exercícios de código</h2>
          <p className="text-ink-muted mt-1 text-sm">
            O Python roda no seu navegador. Nada do que você escreve é enviado.
          </p>
          <div className="mt-3">
            <CodeExercises
              key={topic.id}
              topicId={topic.id}
              exercises={topic.codeExercises}
            />
          </div>
        </section>
      )}

      {topic.references.length > 0 && (
        <section className="mt-10" aria-labelledby="references">
          <h2 id="references">Referências</h2>
          <div className="mt-3">
            <BookList books={topic.references} />
          </div>
        </section>
      )}

      <div className="border-line mt-10 border-t pt-6">
        <StudyButton topicId={topic.id} />
        <p className="mt-4 text-sm">
          Achou um erro?{" "}
          <a className="link" href={`${REPOSITORY_URL}/edit/main/${topic.sourcePath}`}>
            Sugerir correção
          </a>
        </p>
      </div>

      {(previous || next) && (
        <nav aria-label="Outros tópicos" className="mt-8 grid gap-3 sm:grid-cols-2">
          {previous && <NeighbourLink topic={previous} label="Tópico anterior" />}
          {next && (
            <div className="sm:col-start-2 sm:text-right">
              <NeighbourLink topic={next} label="Próximo tópico" />
            </div>
          )}
        </nav>
      )}
    </article>
  );
}
