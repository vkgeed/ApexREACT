import Link from "next/link";
import { dayPlan } from "@/lib/day-plan";
import { getSection } from "@/lib/content";

export default function DayPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      <p className="sticker bg-lime">One sitting</p>
      <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl">The day plan</h1>
      <p className="mt-4 max-w-3xl text-base leading-7 sm:text-lg sm:leading-8">
        Follow this order if you have one day. Each block points at the sections
        to revise. After every topic, say the key terms without looking.
      </p>

      <div className="mt-10 grid gap-8">
        {dayPlan.map((block, index) => (
          <section key={block.time} className="brutal overflow-hidden">
            <div className="border-b-[3px] border-ink p-5" style={{ background: block.color }}>
              <p className="text-xs font-extrabold uppercase tracking-[0.16em]">
                Block {index + 1} · {block.time}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl">{block.title}</h2>
              <p className="mt-2 max-w-3xl leading-7">{block.focus}</p>
            </div>
            <div className="grid gap-4 p-5">
              {block.sectionSlugs.map((slug) => {
                const section = getSection(slug);
                if (!section) return null;
                return (
                  <div key={slug} className="border-[3px] border-ink bg-white p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-display text-2xl">{section.title}</h3>
                      <Link
                        href={`/learn/${section.slug}`}
                        className="pressable border-[3px] border-ink bg-yellow px-3 py-1 text-sm font-extrabold uppercase shadow-[3px_3px_0_#111]"
                      >
                        Open
                      </Link>
                    </div>
                    <ul className="mt-3 grid gap-2">
                      {section.topics.map((topic) => (
                        <li key={topic.slug}>
                          <Link
                            href={`/learn/${section.slug}/${topic.slug}`}
                            className="flex flex-col gap-1 border-b-2 border-dashed border-ink py-2.5 hover:bg-paper sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                          >
                            <span className="font-bold leading-snug">{topic.title}</span>
                            <span className="shrink-0 text-sm uppercase">{topic.minutes} min</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
