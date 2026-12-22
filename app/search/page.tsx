import { SearchClient } from "@/components/search-client";
import { getSearchIndex } from "@/lib/content";

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:py-10">
      <p className="sticker bg-cyan">Find anything</p>
      <h1 className="mt-4 font-display text-3xl sm:text-5xl">Search the library</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
        Search by concept, key term, or interview phrase. Try “closure”,
        “hydration”, or “stale”.
      </p>
      <SearchClient index={getSearchIndex()} />
    </div>
  );
}
