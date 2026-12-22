export type DayBlock = {
  time: string;
  title: string;
  focus: string;
  sectionSlugs: string[];
  color: string;
};

export const dayPlan: DayBlock[] = [
  {
    time: "08:00 – 10:00",
    title: "JavaScript core",
    focus: "Types, equality, scope, closures, and this. These unlock most output questions.",
    sectionSlugs: ["js-foundations", "functions-scope"],
    color: "#ffe14a",
  },
  {
    time: "10:15 – 12:00",
    title: "Data and async",
    focus: "Objects, arrays, prototypes, promises, and the event loop.",
    sectionSlugs: ["objects-arrays", "async-js"],
    color: "#4de2ff",
  },
  {
    time: "13:00 – 14:45",
    title: "Advanced JavaScript & TypeScript",
    focus: "Execution context, modules, memory, then types, generics, and React + TS patterns.",
    sectionSlugs: ["advanced-js", "typescript"],
    color: "#c9a0ff",
  },
  {
    time: "14:45 – 17:00",
    title: "React core and hooks",
    focus: "The React mental model, then every hook you are likely to be asked.",
    sectionSlugs: ["react-core", "react-hooks"],
    color: "#ff9a3c",
  },
  {
    time: "17:15 – 19:00",
    title: "Patterns and the modern stack",
    focus: "Performance, Next.js, hydration, testing, and a 60-second answer drill.",
    sectionSlugs: ["react-advanced", "react-ecosystem", "trpc"],
    color: "#ff5d8f",
  },
  {
    time: "Optional · +90 min",
    title: "Backend & data",
    focus:
      "HTTP, auth, SQL, and database theory—save this block if the role is full-stack or platform-heavy.",
    sectionSlugs: ["backend-database-sql"],
    color: "#6bcb77",
  },
];
