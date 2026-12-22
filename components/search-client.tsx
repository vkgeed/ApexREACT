"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { SearchDoc } from "@/lib/content";

export function SearchClient({ index }: { index: SearchDoc[] }) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return index.filter((doc) => doc.haystack.includes(q));
  }, [index, query]);

  return (
    <div className="mt-8">
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search closures, useEffect, hydration..."
        className="touch-target w-full border-[3px] border-ink bg-white px-4 py-3 text-base shadow-[4px_4px_0_#111] outline-none sm:text-lg sm:shadow-[6px_6px_0_#111]"
      />

      <p className="mt-4 text-sm font-extrabold uppercase">
        {query.trim() ? `${results.length} matches` : "Type to search"}
      </p>

      <ul className="mt-4 grid gap-3">
        {results.map((topic) => (
          <li key={`${topic.sectionSlug}-${topic.slug}`}>
            <Link
              href={`/learn/${topic.sectionSlug}/${topic.slug}`}
              className="pressable brutal block p-4"
            >
              <p className="text-xs font-extrabold uppercase">{topic.sectionTitle}</p>
              <h2 className="mt-1 font-display text-2xl">{topic.title}</h2>
              <p className="mt-2 leading-7">{topic.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
