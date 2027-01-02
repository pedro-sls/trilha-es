import { disciplinePath, topicPath } from "@/application/routes";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { REPOSITORY_URL } from "@/components/site";
import { CodeExercises } from "@/components/topic/code-exercises";
import { LANGUAGE_NOTES } from "@/components/topic/languages";
import { PracticeExercises } from "@/components/topic/practice-exercises";
import { Quiz } from "@/components/topic/quiz";
import { reviewFormUrl } from "@/components/topic/review-form";
import { StudyButton } from "@/components/topic/study-button";
import { TableOfContents } from "@/components/topic/table-of-contents";
import { keepNumeralsTogether } from "@/components/ui/discipline-name";
import { BookList } from "@/components/ui/book-list";
import { contentRepository } from "@/composition/content";
import type { SafeHtml, Topic, TopicSummary } from "@/domain/topic";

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
      <h2 id={id} className="scroll-mt-16">
        {title}
      </h2>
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

function languageNotes(topic: Topic): string {
  const languages = new Set(topic.codeExercises.map((exercise) => exercise.language));
  return [...languages].map((language) => LANGUAGE_NOTES[language]).join(" ");
}

function tableOfContents(topic: Topic) {
  const entries = [
    { id: "explicacao", label: "Explicação" },
    { id: "erros-comuns", label: "Erros comuns" },
    { id: "no-dia-a-dia", label: "No dia a dia das empresas" },
  ];
  if (topic.quiz.length) {
    entries.push({ id: "fixacao", label: "Exercícios de fixação" });
  }
  if (topic.codeExercises.length) {
    entries.push({ id: "codigo", label: "Exercícios de código" });
  }
  if (topic.practice.length) {
    entries.push({ id: "praticos", label: "Exercícios práticos" });
  }
  if (topic.references.length) {
    entries.push({ id: "referencias", label: "Referências" });
  }
  return entries;
}

export default async function TopicPage(props: Props) {
  const topic = await findTopic(props);
  const curriculum = await contentRepository.getCurriculum();
  const discipline = curriculum.findBySlug(topic.disciplineSlug);
  const allTopics = await contentRepository.listTopics();
  const siblings = allTopics.filter(
    (item) => item.disciplineSlug === topic.disciplineSlug,
  );
  const position = siblings.findIndex((item) => item.id === topic.id);
  const previous = siblings[position - 1];
  const next = siblings[position + 1];
  const required = allTopics.filter((item) => topic.requires.includes(item.id));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:grid lg:grid-cols-[14rem_minmax(0,48rem)] lg:justify-center lg:gap-10">
      <TableOfContents entries={tableOfContents(topic)} />
      <article className="min-w-0">
        <nav aria-label="Você está em" className="flex flex-wrap gap-x-2 text-sm">
          <Link className="link inline-block py-0.5" href="/">
            Mapa do curso
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            className="link inline-block py-0.5"
            href={disciplinePath(topic.disciplineSlug)}
          >
            {discipline && keepNumeralsTogether(discipline.name)}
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

        <Section id="explicacao" title="Explicação" html={topic.explanation} />
        <Section id="erros-comuns" title="Erros comuns" html={topic.commonMistakes} />
        <Section
          id="no-dia-a-dia"
          title="No dia a dia das empresas"
          html={topic.industryUse}
        />

        {topic.quiz.length > 0 && (
          <section className="mt-10" aria-labelledby="fixacao">
            <h2 id="fixacao" className="scroll-mt-16">
              Exercícios de fixação
            </h2>
            <div className="mt-3">
              <Quiz key={topic.id} questions={topic.quiz} />
            </div>
          </section>
        )}

        {topic.codeExercises.length > 0 && (
          <section className="mt-10" aria-labelledby="codigo">
            <h2 id="codigo" className="scroll-mt-16">
              Exercícios de código
            </h2>
            <p className="text-ink-muted mt-1 text-sm">
              {languageNotes(topic)} Nada do que você escreve é enviado.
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

        {topic.practice.length > 0 && (
          <section className="mt-10" aria-labelledby="praticos">
            <h2 id="praticos" className="scroll-mt-16">
              Exercícios práticos
            </h2>
            <p className="text-ink-muted mt-1 text-sm">
              Resolva no papel ou no seu computador e compare com a solução comentada.
            </p>
            <div className="mt-3">
              <PracticeExercises
                key={topic.id}
                topicId={topic.id}
                exercises={topic.practice}
              />
            </div>
          </section>
        )}

        {topic.references.length > 0 && (
          <section className="mt-10" aria-labelledby="referencias">
            <h2 id="referencias" className="scroll-mt-16">
              Referências
            </h2>
            <div className="mt-3">
              <BookList books={topic.references} />
            </div>
          </section>
        )}

        <div className="border-line mt-10 border-t pt-6">
          <StudyButton topicId={topic.id} />
        </div>

        <section className="panel mt-6 p-4" aria-labelledby="avaliacao">
          <h2 id="avaliacao" className="text-lg">
            Este conteúdo está certo?
          </h2>
          <p className="mt-1">
            Conte o que está correto e o que precisa mudar. O formulário abre em outra
            aba e não pede login.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              className="button"
              href={reviewFormUrl(
                discipline?.name ?? topic.disciplineSlug,
                topic.title,
              )}
              target="_blank"
              rel="noopener"
            >
              Avaliar este tópico
            </a>
            <a
              className="link"
              href={`${REPOSITORY_URL}/edit/main/${topic.sourcePath}`}
            >
              Sugerir correção no GitHub
            </a>
          </div>
        </section>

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
    </div>
  );
}
