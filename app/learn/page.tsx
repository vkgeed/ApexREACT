import Link from "next/link";
import {
  domains,
  getSectionsForDomain,
  sections,
} from "@/lib/content";

export default function LearnPage() {
  let sectionIndex = 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:py-10">
      <p className="sticker bg-pink">Full library</p>
      <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl">
        Every domain, in interview order
      </h1>
      <p className="mt-4 max-w-3xl text-base leading-7 sm:text-lg sm:leading-8">
        JavaScript and React stay the default path. Backend, Database &amp;
        Infrastructure covers backend and data revision—APIs, SQL, and system
        design hooks you can say in one breath.
      </p>

      <a
        href="#domains"
        className="mt-4 inline-block font-extrabold uppercase underline"
      >
        Jump to domains
      </a>

      <div id="domains" className="mt-10 grid gap-12">
        {domains.map((domain) => {
          const domainSections = getSectionsForDomain(domain.slug);
          if (domainSections.length === 0) return null;

          return (
            <div key={domain.slug}>
              <div
                className="brutal p-5"
                style={{ background: domain.color, color: domain.accent }}
              >
                <p className="text-xs font-extrabold uppercase tracking-[0.16em]">
                  Domain · {domain.kicker}
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl md:text-5xl">
                  {domain.title}
                </h2>
                <p className="mt-2 max-w-3xl leading-7">{domain.blurb}</p>
                <p className="mt-3 text-sm font-extrabold uppercase">
                  {domainSections.length} section
                  {domainSections.length === 1 ? "" : "s"} ·{" "}
                  {domainSections.reduce((n, s) => n + s.topics.length, 0)} topics
                </p>
              </div>

              <div className="mt-6 grid gap-6">
                {domainSections.map((section) => {
                  sectionIndex += 1;
                  const index = sectionIndex;
                  return (
                    <section key={section.slug} className="brutal overflow-hidden">
                      <div
                        className="border-b-[3px] border-ink p-5"
                        style={{
                          background: section.color,
                          color: section.accent,
                        }}
                      >
                        <p className="text-xs font-extrabold uppercase tracking-[0.16em]">
                          Section {index}
                        </p>
                        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
                          <h3 className="font-display text-2xl sm:text-4xl">{section.title}</h3>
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
                          <li
                            key={topic.slug}
                            className="border-b-[3px] border-ink md:odd:border-r-[3px]"
                          >
                            <Link
                              href={`/learn/${section.slug}/${topic.slug}`}
                              className="flex flex-col gap-2 p-4 hover:bg-yellow sm:flex-row sm:items-start sm:justify-between sm:gap-3"
                            >
                              <span className="min-w-0">
                                <span className="block font-extrabold">
                                  {topic.title}
                                </span>
                                <span className="mt-1 block text-sm leading-6">
                                  {topic.summary}
                                </span>
                              </span>
                              <span className="sticker w-fit shrink-0 bg-white">{topic.level}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </section>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-10 text-sm font-extrabold uppercase text-ink/70">
        {sections.length} sections total across {domains.length} domains
      </p>
    </div>
  );
}