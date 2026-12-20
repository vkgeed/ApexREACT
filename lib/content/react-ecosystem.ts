import type { SectionDefinition } from "@/lib/types";

export const reactEcosystem: SectionDefinition = {
  slug: "react-ecosystem",
  title: "React 19, Next.js & Interviews",
  kicker: "The modern stack",
  blurb:
    "Concurrent React, server components, hydration, routing, testing, and accessibility: the last mile of a full interview revision.",
  color: "#4de2ff",
  accent: "#111111",
  topics: [
    {
      slug: "react-18-19",
      title: "React 18 and 19 features that interviews mention",
      level: "advanced",
      minutes: 14,
      summary:
        "Automatic batching, concurrent rendering, transitions, and React 19 actions are the modern React talking points.",
      explanation: [
        "React 18 introduced automatic batching everywhere, including promises and timeouts. It also introduced concurrent rendering: React can prepare UI in the background and keep urgent updates responsive.",
        "createRoot replaced ReactDOM.render. Strict Mode in development double-mounts to find unsafe effects. Transitions let you mark updates as non-urgent.",
        "React 19 adds Actions, useActionState, useOptimistic, and use(). Actions handle pending state for form submissions. useOptimistic shows a temporary UI while a request finishes. ref as a prop reduces the need for forwardRef.",
      ],
      analogy: {
        title: "A newsroom with breaking news and features",
        body: "Urgent updates are breaking news and go on air immediately. Transitions are feature stories that can wait a moment. Batching is printing several edits in one edition instead of reprinting after every sentence.",
      },
      example:
        "setCount in a fetch callback now batches in React 18. In React 17, that update was not batched.",
      code: `import { createRoot } from "react-dom/client";
import { useOptimistic, useActionState } from "react";

createRoot(document.getElementById("root")).render(<App />);

async function saveName(prev, formData) {
  const name = formData.get("name");
  await api.save(name);
  return name;
}

function Profile() {
  const [name, submit, pending] = useActionState(saveName, "Ada");
  const [optimisticName, setOptimistic] = useOptimistic(name);

  return (
    <form action={async (formData) => {
      setOptimistic(formData.get("name"));
      await submit(formData);
    }}>
      <p>{optimisticName}</p>
      <input name="name" />
      <button disabled={pending}>Save</button>
    </form>
  );
}`,
      pitfalls: [
        "Concurrent rendering means render can be interrupted. Render must stay pure.",
        "Strict Mode double invoke happens in development, not as a production bug.",
        "Do not use optimistic UI without a rollback path when the request fails.",
      ],
      interviewTip:
        "If asked what changed in React 18, say automatic batching, concurrent rendering, and createRoot.",
      keyTerms: [
        { term: "Automatic batching", meaning: "Grouping multiple state updates into one render, even in async code." },
        { term: "Concurrent rendering", meaning: "Rendering that can pause, resume, and prioritize updates." },
        { term: "Action", meaning: "A React 19 pattern for async form submissions and pending state." },
        { term: "useOptimistic", meaning: "Hook that shows a temporary state while an async update completes." },
      ],
    },
    {
      slug: "server-client-components",
      title: "Server Components vs Client Components",
      level: "advanced",
      minutes: 14,
      summary:
        "Server Components run on the server and send UI to the client. Client Components run in the browser and can use state, effects, and events.",
      explanation: [
        "In the Next.js App Router, components are Server Components by default. They can fetch data, access secrets, and keep large dependencies off the client bundle. They cannot use useState, useEffect, or browser events.",
        "Add 'use client' to make a Client Component. Use it for interactivity: clicks, local state, effects, and browser APIs. Client Components can still be server-rendered for the first HTML, then hydrated.",
        "Pass serializable props from Server to Client. You cannot pass a function from a Server Component to a Client Component, except Server Actions. Keep client boundaries small so less JavaScript ships to the browser.",
      ],
      analogy: {
        title: "A printed menu vs a waiter who can take orders",
        body: "A Server Component is a printed menu: rich information, no clicking. A Client Component is the waiter: they can respond, remember, and update. You do not send a waiter for every paragraph of the menu.",
      },
      example:
        "A product page can fetch on the server, then pass product data to a small AddToCart client button.",
      code: `// app/products/page.tsx  — Server Component
export default async function Page() {
  const products = await db.product.findMany();
  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>
          {p.name} <AddToCart id={p.id} />
        </li>
      ))}
    </ul>
  );
}

// AddToCart.tsx
"use client";
export function AddToCart({ id }) {
  const [pending, setPending] = useState(false);
  return <button onClick={() => add(id)}>Add</button>;
}`,
      pitfalls: [
        "Importing a Server Component into a Client Component is not allowed if the server file uses server-only APIs. Pass it as children instead.",
        "Secrets in a Client Component leak to the browser.",
        "Marking the whole page 'use client' throws away Server Component benefits.",
      ],
      interviewTip:
        "Say: server by default, client for interactivity, keep the client island small.",
      keyTerms: [
        { term: "Server Component", meaning: "A component that runs on the server and does not ship its code to the client." },
        { term: "Client Component", meaning: "A component that hydrates in the browser and can use state and effects." },
        { term: "use client", meaning: "The directive that marks a module as a Client Component boundary." },
        { term: "Serializable props", meaning: "Props that can be sent from server to client, such as plain data." },
      ],
    },
    {
      slug: "hydration-ssr",
      title: "SSR, CSR, SSG, ISR, and hydration",
      level: "advanced",
      minutes: 14,
      summary:
        "CSR renders in the browser. SSR renders HTML on each request. SSG renders at build time. ISR refreshes static pages. Hydration attaches React to server HTML.",
      explanation: [
        "Client-side rendering sends a mostly empty HTML shell and builds the UI in the browser. It is simple, but first paint and SEO can suffer.",
        "Server-side rendering produces HTML on the server for each request. Static generation produces HTML at build time. Incremental Static Regeneration updates static pages after a revalidate window. Next.js can mix these per route.",
        "Hydration is the client taking over server HTML. React expects the first client render to match the server HTML. Mismatches happen with Date.now(), window, random values, or invalid HTML nesting. Fix them by rendering those values after mount or by making server and client output identical.",
      ],
      analogy: {
        title: "A prebuilt stage vs assembling on arrival",
        body: "SSR and SSG deliver a finished stage when the curtain opens. CSR delivers an empty stage and builds it in front of the audience. Hydration is the crew quietly plugging in lights so the prebuilt stage becomes interactive.",
      },
      example:
        "A marketing page can be SSG. A personalized dashboard can be SSR or client-fetched. A product page can be ISR every 60 seconds.",
      code: `// Hydration mismatch example
function Clock() {
  // Server time and client time can differ
  return <p>{new Date().toLocaleTimeString()}</p>;
}

function SafeClock() {
  const [now, setNow] = useState(null);
  useEffect(() => setNow(new Date().toLocaleTimeString()), []);
  return <p>{now ?? "Loading time..."}</p>;
}

// Next.js App Router
export const revalidate = 60; // ISR-like refresh every 60s`,
      pitfalls: [
        "typeof window !== 'undefined' during render can still mismatch if the output differs.",
        "Invalid HTML, such as <p><div /></p>, causes hydration errors.",
        "SSR is not automatically faster for every page. Cache and streaming matter.",
      ],
      interviewTip:
        "Define the four rendering modes, then explain hydration mismatch with a Date example.",
      keyTerms: [
        { term: "CSR", meaning: "Client-side rendering: the browser builds the UI with JavaScript." },
        { term: "SSR", meaning: "Server-side rendering: HTML is generated on each request." },
        { term: "SSG", meaning: "Static site generation: HTML is generated at build time." },
        { term: "Hydration", meaning: "Attaching React event handlers to server-rendered HTML." },
      ],
    },
    {
      slug: "nextjs-routing",
      title: "Next.js App Router essentials",
      level: "intermediate",
      minutes: 12,
      summary:
        "The App Router uses folders, layouts, server components, loading UI, and route handlers. Know the file conventions.",
      explanation: [
        "A folder under app becomes a route. page.tsx is the UI for that route. layout.tsx wraps child routes and keeps state across navigation. loading.tsx shows while a segment loads. error.tsx is a route error boundary. not-found.tsx handles missing pages.",
        "Dynamic routes use [id]. Catch-all routes use [...slug]. Route handlers live in route.ts and replace many API routes. Server Actions let forms mutate data without a separate client fetch.",
        "Link enables client navigation. Image optimizes images. Metadata can be static or generated. These are the Next.js details interviewers ask when the role uses Next.",
      ],
      analogy: {
        title: "A building with floors and rooms",
        body: "layout is the floor plan that stays as you walk between rooms. page is the room itself. loading is the curtain while the room is prepared. error is the fire door for that floor.",
      },
      example:
        "app/learn/[section]/[topic]/page.tsx is a nested dynamic route. ApexReact uses this pattern.",
      code: `app/
  layout.tsx
  page.tsx
  learn/
    [section]/
      page.tsx
      [topic]/
        page.tsx
  api/progress/route.ts

export async function generateStaticParams() {
  return [{ section: "react-core", topic: "jsx" }];
}

export default async function TopicPage({ params }) {
  const { topic } = await params;
  return <article>{topic}</article>;
}`,
      pitfalls: [
        "layout does not remount on child navigation, so do not put page-specific state there by accident.",
        "Client navigation still needs accessible links, not only click handlers.",
        "Route handlers and Server Actions are different tools. Actions are for mutations from UI.",
      ],
      interviewTip:
        "Name the special files: page, layout, loading, error, not-found, route. That shows practical Next.js knowledge.",
      keyTerms: [
        { term: "App Router", meaning: "Next.js routing based on the app directory and React Server Components." },
        { term: "layout.tsx", meaning: "Shared UI that wraps child routes and persists across navigation." },
        { term: "Dynamic route", meaning: "A route segment such as [id] that matches variable URL parts." },
        { term: "Route handler", meaning: "A server endpoint defined in route.ts." },
      ],
    },
    {
      slug: "testing-a11y",
      title: "Testing and accessibility",
      level: "intermediate",
      minutes: 12,
      summary:
        "Test behavior the user sees. Use accessible HTML so both people and tests can find elements by role and name.",
      explanation: [
        "React Testing Library encourages tests that look like user actions: render, click, type, assert visible text. Avoid testing implementation details such as state variable names.",
        "Jest or Vitest run the tests. userEvent simulates realistic typing and clicks. Mock network calls, not the component's internals.",
        "Accessibility is part of quality. Use semantic HTML, labels for inputs, keyboard support, alt text, and sufficient contrast. getByRole works when the UI is accessible, so a11y and testing reinforce each other.",
      ],
      analogy: {
        title: "Testing a restaurant by ordering, not by opening the fridge",
        body: "A good test orders a dish and checks what arrives. A brittle test counts onions in the kitchen. If the recipe changes, the onion count fails even though the dish is still correct.",
      },
      example:
        "await user.click(screen.getByRole('button', { name: 'Save' })); expect(screen.getByText('Saved')).toBeVisible();",
      code: `import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

test("increments the counter", async () => {
  const user = userEvent.setup();
  render(<Counter />);

  await user.click(screen.getByRole("button", { name: /count/i }));
  expect(screen.getByRole("button", { name: /1/i })).toBeVisible();
});

// Accessible input
<label htmlFor="email">Email</label>
<input id="email" type="email" />`,
      pitfalls: [
        "getByTestId is a last resort. Prefer role and label.",
        "Testing Library queries throw if the element is missing, which is useful.",
        "A clickable div is worse than a button for keyboard and screen readers.",
      ],
      interviewTip:
        "Say you test user-visible behavior and use roles. Then mention one a11y rule, such as labeling inputs.",
      keyTerms: [
        { term: "React Testing Library", meaning: "A library for testing components through the rendered UI." },
        { term: "getByRole", meaning: "A query that finds elements by accessible role and name." },
        { term: "Semantic HTML", meaning: "Using elements for their meaning, such as button, nav, and label." },
        { term: "Accessibility", meaning: "Making UI usable with keyboard, screen readers, and other assistive tech." },
      ],
    },
    {
      slug: "interview-playbook",
      title: "How to answer React and JS interview questions",
      level: "intermediate",
      minutes: 12,
      summary:
        "A strong answer defines the concept, gives a tiny example, mentions a pitfall, and connects it to real UI code.",
      explanation: [
        "Interviewers are checking mental models. Start with a one-sentence definition. Then give a small example. Then mention a common bug. That structure works for closures, keys, effects, and hydration.",
        "For output questions, slow down. Write the order: sync code, microtasks, macrotasks. For React, track render snapshots and effect timing. Do not rush to the final log.",
        "For design questions, start with state: what data exists, where it lives, and how it updates. Then talk about components, fetching, loading, error, and empty states. Performance and accessibility come after the model is clear.",
      ],
      analogy: {
        title: "A doctor explaining a diagnosis",
        body: "Name the condition, show the symptom, warn about the complication, then say how you would treat it. That is more convincing than reciting a textbook paragraph.",
      },
      example:
        "Question: What is a closure? Answer: a function that remembers outer variables. Example: counter. Pitfall: stale state in effects. Use: private state and debounce.",
      code: `// A reusable answer template
// 1. Definition in one sentence
// 2. Tiny code example
// 3. Common pitfall
// 4. Real React or JS use case

function answerClosure() {
  // Closure: function + remembered lexical environment
  function makeCounter() {
    let n = 0;
    return () => ++n;
  }
  // Pitfall: stale closure in useEffect
  // Use: debounce, private state, hooks
}`,
      pitfalls: [
        "Memorized definitions without examples sound weak.",
        "Jumping into optimization before explaining state is a design-interview mistake.",
        "If you do not know, say what you do know and how you would verify it.",
      ],
      interviewTip:
        "Practice explaining each ApexReact topic out loud in under 60 seconds. That is the real revision.",
      keyTerms: [
        { term: "Mental model", meaning: "A simple internal picture of how a concept works." },
        { term: "Output question", meaning: "A question that asks what a snippet logs or renders." },
        { term: "Tradeoff", meaning: "A choice with benefits and costs, such as memo vs simplicity." },
        { term: "Follow-up", meaning: "The next question that tests whether you truly understand the first answer." },
      ],
    },
  ],
};
