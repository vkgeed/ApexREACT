export type Level = "basic" | "intermediate" | "advanced";

export type KeyTerm = {
  term: string;
  meaning: string;
};

export type Topic = {
  slug: string;
  title: string;
  level: Level;
  minutes: number;
  summary: string;
  explanation: string[];
  analogy: {
    title: string;
    body: string;
  };
  example: string;
  code: string;
  pitfalls: string[];
  interviewTip: string;
  keyTerms: KeyTerm[];
};

export type Domain = {
  slug: string;
  title: string;
  kicker: string;
  blurb: string;
  color: string;
  accent: string;
};

export type SectionDefinition = {
  slug: string;
  title: string;
  kicker: string;
  blurb: string;
  color: string;
  accent: string;
  topics: Topic[];
};

export type Section = SectionDefinition & {
  domainSlug: string;
};

export type FlatTopic = Topic & {
  sectionSlug: string;
  sectionTitle: string;
  sectionColor: string;
  domainSlug: string;
  domainTitle: string;
};
