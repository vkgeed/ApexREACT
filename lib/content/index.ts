import { advancedJs } from "@/lib/content/advanced-js";
import { asyncJs } from "@/lib/content/async-js";
import { functionsScope } from "@/lib/content/functions-scope";
import { jsFoundations } from "@/lib/content/js-foundations";
import { objectsArrays } from "@/lib/content/objects-arrays";
import { reactAdvanced } from "@/lib/content/react-advanced";
import { reactCore } from "@/lib/content/react-core";
import { reactEcosystem } from "@/lib/content/react-ecosystem";
import { reactHooks } from "@/lib/content/react-hooks";
import { typescriptSection } from "@/lib/content/typescript";
import type { FlatTopic, Section, Topic } from "@/lib/types";

export const sections: Section[] = [
  jsFoundations,
  functionsScope,
  objectsArrays,
  asyncJs,
  advancedJs,
  typescriptSection,
  reactCore,
  reactHooks,
  reactAdvanced,
  reactEcosystem,
];

export function getSection(slug: string): Section | undefined {
  return sections.find((section) => section.slug === slug);
}

export function getTopic(
  sectionSlug: string,
  topicSlug: string,
): { section: Section; topic: Topic } | undefined {
  const section = getSection(sectionSlug);
  const topic = section?.topics.find((item) => item.slug === topicSlug);
  if (!section || !topic) return undefined;
  return { section, topic };
}

export function getAllTopics(): FlatTopic[] {
  return sections.flatMap((section) =>
    section.topics.map((topic) => ({
      ...topic,
      sectionSlug: section.slug,
      sectionTitle: section.title,
      sectionColor: section.color,
    })),
  );
}

export function getAdjacentTopics(sectionSlug: string, topicSlug: string) {
  const all = getAllTopics();
  const index = all.findIndex(
    (topic) => topic.sectionSlug === sectionSlug && topic.slug === topicSlug,
  );
  return {
    prev: index > 0 ? all[index - 1] : null,
    next: index >= 0 && index < all.length - 1 ? all[index + 1] : null,
    index,
    total: all.length,
  };
}

export function searchTopics(query: string): FlatTopic[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return getAllTopics().filter((topic) => {
    const haystack = [
      topic.title,
      topic.summary,
      topic.sectionTitle,
      ...topic.explanation,
      ...topic.keyTerms.map((term) => `${term.term} ${term.meaning}`),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });
}

export const totalTopics = getAllTopics().length;
export const totalMinutes = getAllTopics().reduce(
  (sum, topic) => sum + topic.minutes,
  0,
);

export type SearchDoc = {
  sectionSlug: string;
  sectionTitle: string;
  slug: string;
  title: string;
  summary: string;
  haystack: string;
};

export function getSearchIndex(): SearchDoc[] {
  return getAllTopics().map((topic) => ({
    sectionSlug: topic.sectionSlug,
    sectionTitle: topic.sectionTitle,
    slug: topic.slug,
    title: topic.title,
    summary: topic.summary,
    haystack: [
      topic.title,
      topic.summary,
      topic.sectionTitle,
      ...topic.explanation,
      ...topic.keyTerms.map((term) => `${term.term} ${term.meaning}`),
    ]
      .join(" ")
      .toLowerCase(),
  }));
}
