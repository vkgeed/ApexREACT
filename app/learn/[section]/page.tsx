import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getDomain, getSection, sections } from "@/lib/content";

export function generateStaticParams() {
  return sections.map((section) => ({ section: section.slug }));
}

export default function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  return (
    <Suspense
      fallback={
        <p className="mx-auto max-w-5xl px-4 py-10 font-extrabold uppercase">
          Loading section...
        </p>
      }
    >
      <SectionView params={params} />
    </Suspense>
  );
}

async function SectionView({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section: sectionSlug } = await params;
  const section = getSection(sectionSlug);
  if (!section) notFound();
  const domain = getDomain(section.domainSlug);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      <Link href="/learn" className="font-extrabold uppercase underline">
        ← Library
      </Link>
      <div
        className="brutal mt-5 p-4 sm:p-6"
        style={{ background: section.color, color: section.accent }}
      >
        {domain ? (
          <p className="text-xs font-extrabold uppercase tracking-[0.16em]">
            {domain.title}
          </p>
        ) : null}
        <p className="mt-1 text-xs font-extrabold uppercase tracking-[0.16em]">
          {section.kicker}
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-5xl">{section.title}</h1>
        <p className="mt-3 max-w-3xl text-base leading-7 sm:text-lg sm:leading-8">{section.blurb}</p>
      </div>

      <ol className="mt-8 grid gap-4">
        {section.topics.map((topic, index) => (
          <li key={topic.slug}>
            <Link
              href={`/learn/${section.slug}/${topic.slug}`}
              className="touch-target pressable brutal flex flex-col gap-2 p-4 sm:p-5 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <p className="text-xs font-extrabold uppercase">
                  Topic {index + 1} · {topic.minutes} min · {topic.level}
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl">{topic.title}</h2>
                <p className="mt-2 max-w-3xl leading-7">{topic.summary}</p>
              </div>
              <span className="font-extrabold uppercase">Revise →</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
