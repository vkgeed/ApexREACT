import Link from "next/link";
import { getAllTopics } from "@/lib/content";

export default function RapidPage() {
  const topics = getAllTopics();

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      <p className="sticker bg-pink">Last pass</p>
      <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl">Rapid fire</h1>
      <p className="mt-4 max-w-3xl text-base leading-7 sm:text-lg sm:leading-8">
        Cover the meanings, read the term, and say the definition out loud. If
        you stall, open the full topic.
      </p>

      <div className="mt-10 grid gap-8">
        {topics.map((topic) => (
          <section key={`${topic.sectionSlug}-${topic.slug}`} className="brutal p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.14em]">
                  {topic.sectionTitle}
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl">{topic.title}</h2>
              </div>
              <Link
                href={`/learn/${topic.sectionSlug}/${topic.slug}`}
                className="pressable border-[3px] border-ink bg-yellow px-3 py-1 text-sm font-extrabold uppercase shadow-[3px_3px_0_#111]"
              >
                Full topic
              </Link>
            </div>
            <dl className="mt-4 grid gap-3 md:grid-cols-2">
              {topic.keyTerms.map((item) => (
                <div key={item.term} className="border-[3px] border-ink bg-paper p-3">
                  <dt className="font-extrabold uppercase">{item.term}</dt>
                  <dd className="mt-1 text-sm leading-6">{item.meaning}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}
