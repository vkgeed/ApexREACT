import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CodeBlock } from "@/components/code-block";
import { MarkRevised } from "@/components/mark-revised";
import { getAdjacentTopics, getAllTopics, getTopic } from "@/lib/content";

export function generateStaticParams() {
  return getAllTopics().map((topic) => ({
    section: topic.sectionSlug,
    topic: topic.slug,
  }));
}

export default function TopicPage({
  params,
}: {
  params: Promise<{ section: string; topic: string }>;
}) {
  return (
    <Suspense
      fallback={
        <p className="mx-auto max-w-4xl px-4 py-10 font-extrabold uppercase">
          Loading topic...
        </p>
      }
    >
      <TopicView params={params} />
    </Suspense>
  );
}

async function TopicView({
  params,
}: {
  params: Promise<{ section: string; topic: string }>;
}) {
  const { section: sectionSlug, topic: topicSlug } = await params;
  const result = getTopic(sectionSlug, topicSlug);
  if (!result) notFound();

  const { section, topic } = result;
  const { prev, next, index, total } = getAdjacentTopics(sectionSlug, topicSlug);

  return (
    <article className="mx-auto max-w-4xl px-4 py-6 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/learn/${section.slug}`}
          className="font-extrabold uppercase underline"
        >
          ← {section.title}
        </Link>
        <p className="sticker bg-white">
          {index + 1} / {total}
        </p>
      </div>

      <header
        className="brutal mt-5 p-4 sm:p-6"
        style={{ background: section.color, color: section.accent }}
      >
        <div className="flex flex-wrap gap-2">
          <span className="sticker bg-white text-ink">{topic.level}</span>
          <span className="sticker bg-white text-ink">{topic.minutes} min</span>
        </div>
        <h1 className="mt-4 font-display text-3xl leading-tight sm:text-4xl sm:leading-none md:text-5xl">
          {topic.title}
        </h1>
        <p className="mt-4 text-base leading-7 sm:text-lg sm:leading-8">{topic.summary}</p>
      </header>

      <section className="brutal mt-4 p-4 sm:mt-6 sm:p-6">
        <h2 className="font-display text-2xl sm:text-3xl">In simple terms</h2>
        <div className="prose-apex mt-4">
          {topic.explanation.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="brutal mt-4 bg-cyan p-4 sm:mt-6 sm:p-6">
        <p className="sticker bg-white">Analogy</p>
        <h2 className="mt-3 font-display text-2xl sm:text-3xl">{topic.analogy.title}</h2>
        <p className="mt-3 text-base leading-7 sm:text-lg sm:leading-8">{topic.analogy.body}</p>
      </section>

      <section className="brutal mt-4 bg-yellow p-4 sm:mt-6 sm:p-6">
        <p className="sticker bg-white">Example</p>
        <p className="mt-3 text-base leading-7 sm:text-lg sm:leading-8">{topic.example}</p>
      </section>

      <section className="mt-4 sm:mt-6">
        <h2 className="mb-3 font-display text-2xl sm:text-3xl">Code</h2>
        <CodeBlock code={topic.code} />
      </section>

      <section className="brutal mt-4 bg-orange p-4 sm:mt-6 sm:p-6">
        <h2 className="font-display text-2xl sm:text-3xl">Watch out</h2>
        <ul className="mt-4 grid gap-3">
          {topic.pitfalls.map((pitfall) => (
            <li key={pitfall} className="border-[3px] border-ink bg-white p-3 leading-7">
              {pitfall}
            </li>
          ))}
        </ul>
      </section>

      <section className="brutal mt-4 bg-pink p-4 sm:mt-6 sm:p-6">
        <p className="sticker bg-white">Interview tip</p>
        <p className="mt-3 text-base leading-7 sm:text-lg sm:leading-8">{topic.interviewTip}</p>
      </section>

      <section className="brutal mt-4 p-4 sm:mt-6 sm:p-6">
        <h2 className="font-display text-2xl sm:text-3xl">Key terms to remember</h2>
        <dl className="mt-4 grid gap-3">
          {topic.keyTerms.map((item) => (
            <div key={item.term} className="border-[3px] border-ink bg-paper p-3">
              <dt className="font-extrabold uppercase">{item.term}</dt>
              <dd className="mt-1 leading-7">{item.meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-6 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <MarkRevised sectionSlug={section.slug} topicSlug={topic.slug} />
        <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
          {prev ? (
            <Link
              href={`/learn/${prev.sectionSlug}/${prev.slug}`}
              className="touch-target pressable border-[3px] border-ink bg-white px-4 py-2.5 text-center font-extrabold uppercase shadow-[4px_4px_0_#111]"
            >
              ← Prev
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}
          {next ? (
            <Link
              href={`/learn/${next.sectionSlug}/${next.slug}`}
              className="touch-target pressable col-span-2 border-[3px] border-ink bg-lime px-4 py-2.5 text-center font-extrabold uppercase shadow-[4px_4px_0_#111] sm:col-span-1"
            >
              Next →
            </Link>
          ) : (
            <Link
              href="/rapid"
              className="touch-target pressable col-span-2 border-[3px] border-ink bg-pink px-4 py-2.5 text-center font-extrabold uppercase shadow-[4px_4px_0_#111] sm:col-span-1"
            >
              Rapid fire →
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
