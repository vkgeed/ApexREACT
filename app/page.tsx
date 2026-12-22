import Link from "next/link";
import { ProgressReset } from "@/components/progress-reset";
import { dayPlan } from "@/lib/day-plan";
import {
  domains,
  getAllTopics,
  getSectionsForDomain,
  totalMinutes,
  totalTopics,
} from "@/lib/content";

const keywords = [
  "Closures",
  "Event loop",
  "this",
  "Promises",
  "Reconciliation",
  "useEffect",
  "Keys",
  "Hydration",
  "Server Components",
  "Memo",
  "Prototypes",
  "Debounce",
  "tRPC",
  "Zod",
  "Context",
  "React Query",
];

export default function HomePage() {
  const first = getAllTopics()[0];

  return (
    <div>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:gap-8 sm:py-10 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <p className="sticker bg-cyan">One-day technical revision</p>
          <h1 className="mt-5 font-display text-4xl leading-[0.95] tracking-tight sm:text-6xl md:text-8xl">
            Revise React
            <span className="mt-2 block text-pink">and JavaScript</span>
            like a final boss.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 sm:mt-6 sm:text-lg sm:leading-8">
            ApexReact is a one-stop interview library. Every concept is explained
            in plain language, with an analogy, a worked example, code, pitfalls,
            and the key terms you should be able to say out loud.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
            <Link
              href="/day"
              className="touch-target pressable border-[3px] border-ink bg-lime px-5 py-3 text-center font-extrabold uppercase shadow-[6px_6px_0_#111]"
            >
              Start the day plan
            </Link>
            <Link
              href={`/learn/${first.sectionSlug}/${first.slug}`}
              className="touch-target pressable border-[3px] border-ink bg-white px-5 py-3 text-center font-extrabold uppercase shadow-[6px_6px_0_#111]"
            >
              Open first topic
            </Link>
            <ProgressReset />
          </div>
        </div>

        <aside className="brutal bg-orange p-4 sm:rotate-1 sm:p-6">
          <p className="font-display text-2xl sm:text-3xl">Today&apos;s board</p>
          <dl className="mt-5 grid grid-cols-2 gap-3">
            <Stat label="Topics" value={String(totalTopics)} />
            <Stat label="Domains" value={String(domains.length)} />
            <Stat label="Read time" value={`${Math.round(totalMinutes / 60)}h`} />
            <Stat label="Mode" value="Interview" />
          </dl>
          <p className="mt-5 border-[3px] border-ink bg-white p-3 text-sm leading-6">
            Read. Say the key terms. Mark revised. Then hit Rapid Fire before
            you sleep.
          </p>
        </aside>
      </section>

      <div className="marquee">
        <div className="marquee-track">
          {[...keywords, ...keywords].map((word, index) => (
            <span key={`${word}-${index}`}>★ {word}</span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
          <h2 className="font-display text-3xl sm:text-4xl">The library</h2>
          <Link href="/learn" className="font-extrabold uppercase underline">
            See all sections
          </Link>
        </div>
        <div className="grid gap-10">
          {domains.map((domain) => (
            <div key={domain.slug}>
              <div
                className="brutal mb-4 inline-block px-4 py-2"
                style={{ background: domain.color, color: domain.accent }}
              >
                <p className="text-xs font-extrabold uppercase tracking-[0.16em]">
                  {domain.kicker}
                </p>
                <h3 className="font-display text-2xl">{domain.title}</h3>
              </div>
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {getSectionsForDomain(domain.slug).map((section, index) => (
                  <Link
                    key={section.slug}
                    href={`/learn/${section.slug}`}
                    className="pressable brutal p-5"
                    style={{ background: section.color, color: section.accent }}
                  >
                    <p className="text-xs font-extrabold uppercase tracking-[0.16em]">
                      {String(index + 1).padStart(2, "0")} · {section.kicker}
                    </p>
                    <h3 className="mt-2 font-display text-2xl leading-tight sm:text-3xl sm:leading-none">
                      {section.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6">{section.blurb}</p>
                    <p className="mt-4 text-sm font-extrabold uppercase">
                      {section.topics.length} topics →
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-8">
        <h2 className="font-display text-3xl sm:text-4xl">A day that actually fits</h2>
        <div className="mt-6 grid gap-4">
          {dayPlan.map((block) => (
            <div
              key={block.time}
              className="brutal grid gap-3 p-4 md:grid-cols-[180px_1fr]"
              style={{ background: block.color }}
            >
              <p className="font-display text-xl sm:text-2xl">{block.time}</p>
              <div>
                <h3 className="text-xl font-extrabold">{block.title}</h3>
                <p className="mt-1 leading-7">{block.focus}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-[3px] border-ink bg-white p-3 text-ink">
      <dt className="text-xs font-extrabold uppercase">{label}</dt>
      <dd className="font-display text-3xl">{value}</dd>
    </div>
  );
}
