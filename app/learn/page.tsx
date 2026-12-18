import Link from "next/link";
import { sections } from "@/lib/content";

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <p className="sticker bg-pink">Full library</p>
      <h1 className="mt-4 font-display text-5xl md:text-6xl">
        Every section, in interview order
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-8">
        Start with JavaScript foundations, then move into React. Each topic is
        written so you can revise without opening another tab.
      </p>

      <div className="mt-10 grid gap-6">
        {sections.map((section, index) => (
          <section key={section.slug} className="brutal overflow-hidden">
            <div
              className="border-b-[3px] border-ink p-5"
              style={{ background: section.color, color: section.accent }}
            >
              <p className="text-xs font-extrabold uppercase tracking-[0.16em]">
                Section {index + 1}
              </p>
              <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
                <h2 className="font-display text-4xl">{section.title}</h2>
                <Link
                  href={`/learn/${section.slug}`}
                  className="pressable border-[3px] border-ink bg-white px-3 py-1 text-sm font-extrabold uppercase text-ink shadow-[3px_3px_0_#111]"
                >
                  Open section
                </Link>
              </div>
              <p className="mt-2 max-w-3xl leading-7">{section.blurb}</p>
            </div>
            <ul className="grid gap-0 md:grid-cols-2">
              {section.topics.map((topic) => (
                <li key={topic.slug} className="border-b-[3px] border-ink md:odd:border-r-[3px]">
                  <Link
                    href={`/learn/${section.slug}/${topic.slug}`}
                    className="flex items-start justify-between gap-3 p-4 hover:bg-yellow"
                  >
                    <span>
                      <span className="block font-extrabold">{topic.title}</span>
                      <span className="mt-1 block text-sm leading-6">
                        {topic.summary}
                      </span>
                    </span>
                    <span className="sticker bg-white">{topic.level}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
