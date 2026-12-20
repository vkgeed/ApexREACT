import type { SectionDefinition } from "@/lib/types";

export const reactAdvanced: SectionDefinition = {
  slug: "react-advanced",
  title: "React Patterns & Performance",
  kicker: "Senior follow-ups",
  blurb:
    "Performance, code splitting, error boundaries, refs, and composition patterns that appear after the basics are solid.",
  color: "#111111",
  accent: "#ffe14a",
  topics: [
    {
      slug: "performance",
      title: "React performance checklist",
      level: "advanced",
      minutes: 14,
      summary:
        "Most React performance work is about rendering less, rendering cheaper, and not blocking the main thread.",
      explanation: [
        "A parent re-render re-renders children by default. That is usually fine. It becomes a problem when the tree is large or a render is expensive. Then you split state, memoize, virtualize long lists, and avoid unnecessary context updates.",
        "Keep state close to where it is used. If a keystroke only needs to update an input, do not store that keystroke in a parent that re-renders the whole page.",
        "Measure with the React Profiler and browser performance tools. Common wins: list virtualization, debounced search, code splitting, and moving expensive work out of render.",
      ],
      analogy: {
        title: "A newspaper that reprints only changed pages",
        body: "If every typo reprints the whole paper, the press jams. Keep local edits local. Reprint the sports page only when sports news changes.",
      },
      example:
        "Move a frequently typed input into its own component so the chart below does not re-render on every key.",
      code: `function Page() {
  return (
    <>
      <SearchBox />
      <HeavyChart />
    </>
  );
}

function SearchBox() {
  const [query, setQuery] = useState("");
  return <input value={query} onChange={(e) => setQuery(e.target.value)} />;
}

// HeavyChart does not re-render when SearchBox state changes,
// because the state lives inside SearchBox.`,
      pitfalls: [
        "Premature memoization clutters code and can slow cheap components.",
        "Anonymous inline props are not automatically a bug. They matter when a memoized child cares.",
        "Virtualize thousands of DOM nodes. React cannot make an unbounded list cheap by itself.",
      ],
      interviewTip:
        "Start with 'measure first'. Then mention colocate state, memo, virtualization, and code splitting.",
      keyTerms: [
        { term: "Re-render", meaning: "React calling a component function again to produce the next UI." },
        { term: "Colocation", meaning: "Keeping state near the components that use it." },
        { term: "Virtualization", meaning: "Rendering only the visible rows of a long list." },
        { term: "Profiler", meaning: "A tool that measures which components rendered and how long they took." },
      ],
    },
    {
      slug: "code-splitting-suspense",
      title: "Code splitting, lazy, and Suspense",
      level: "advanced",
      minutes: 12,
      summary:
        "Split the bundle so users download only what they need. lazy loads a component later. Suspense shows a fallback while waiting.",
      explanation: [
        "A large single bundle delays first load. Code splitting creates smaller chunks. Route-level splitting is the highest-value default: load the settings page only when the user visits settings.",
        "React.lazy(() => import('./Chart')) loads a component dynamically. Wrap it in Suspense with a fallback. The fallback appears while the chunk loads.",
        "Suspense can also wait for data in frameworks that support it. In Next.js, loading UI and streaming use the same idea: show something useful while the rest arrives.",
      ],
      analogy: {
        title: "A library that brings books on request",
        body: "You do not carry every book into the room at once. You bring the first chapter now, and fetch the appendix when someone asks for it.",
      },
      example:
        "const Chart = lazy(() => import('./Chart')); then <Suspense fallback={<p>Loading chart...</p>}><Chart /></Suspense>.",
      code: `const Chart = lazy(() => import("./Chart"));

function Dashboard() {
  const [show, setShow] = useState(false);

  return (
    <>
      <button onClick={() => setShow(true)}>Show chart</button>
      {show && (
        <Suspense fallback={<p>Loading chart...</p>}>
          <Chart />
        </Suspense>
      )}
    </>
  );
}`,
      pitfalls: [
        "lazy works with default exports. Named exports need a small wrapper.",
        "A missing Suspense boundary throws when a lazy component is loading.",
        "Splitting too finely can create many tiny requests. Split by route and heavy widgets.",
      ],
      interviewTip:
        "Connect code splitting to performance: smaller initial JS, faster time to interactive.",
      keyTerms: [
        { term: "Code splitting", meaning: "Breaking the bundle into chunks loaded on demand." },
        { term: "React.lazy", meaning: "A function that loads a component with dynamic import." },
        { term: "Suspense", meaning: "A boundary that shows a fallback while children are waiting." },
        { term: "Dynamic import", meaning: "import() that returns a Promise for a module." },
      ],
    },
    {
      slug: "error-boundaries",
      title: "Error boundaries",
      level: "advanced",
      minutes: 10,
      summary:
        "Error boundaries catch render errors in a subtree and show a fallback UI. They do not catch errors in event handlers or async code.",
      explanation: [
        "If a component throws during render, React unmounts the tree unless an error boundary catches it. An error boundary is a class component with static getDerivedStateFromError or componentDidCatch. Function components cannot be error boundaries yet.",
        "Place boundaries around risky widgets, such as a chart or a third-party embed, so one failure does not blank the whole app. Show a recovery message and a retry button.",
        "Event handler errors are not caught by boundaries. Use try/catch there. Async errors in effects also need local handling.",
      ],
      analogy: {
        title: "A circuit breaker in one room",
        body: "If a lamp shorts, the breaker for that room trips. The rest of the house still has power. An error boundary is that room-level breaker.",
      },
      example:
        "Wrap <AnalyticsChart /> in <ErrorBoundary fallback={<p>Chart failed</p>}>.",
      code: `class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error(error, info);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function Page() {
  return (
    <ErrorBoundary fallback={<p>Could not load chart.</p>}>
      <Chart />
    </ErrorBoundary>
  );
}`,
      pitfalls: [
        "Boundaries do not catch errors in the boundary itself.",
        "They do not catch event handler or setTimeout errors.",
        "In Next.js, error.js files provide route-level boundaries.",
      ],
      interviewTip:
        "Say class component, render errors, and the event-handler exception. Those three points cover the usual question.",
      keyTerms: [
        { term: "Error boundary", meaning: "A component that catches render errors in its child tree." },
        { term: "Fallback UI", meaning: "The UI shown after an error is caught." },
        { term: "getDerivedStateFromError", meaning: "Lifecycle that updates state so the fallback can render." },
        { term: "componentDidCatch", meaning: "Lifecycle used to log error details." },
      ],
    },
    {
      slug: "portals-refs",
      title: "Portals, refs, and useImperativeHandle",
      level: "advanced",
      minutes: 12,
      summary:
        "Portals render children into another DOM node. Refs expose DOM or imperative methods. Prefer declarative props when you can.",
      explanation: [
        "createPortal(child, domNode) renders a child into a different place in the DOM, such as document.body. Events still bubble through the React tree. Modals, tooltips, and toasts use portals to escape overflow: hidden.",
        "A parent can hold a ref to a child DOM node. Sometimes a parent needs an imperative method, such as focus() or scrollTo(). useImperativeHandle customizes the value exposed through a ref.",
        "Do not use imperative handles for ordinary data flow. Props and state are easier to follow. Use refs for focus, media playback, and measuring.",
      ],
      analogy: {
        title: "A trapdoor to another room",
        body: "A portal is a trapdoor: the modal visually appears at the top of the page, but it still belongs to the component that opened it. A ref is a direct phone line to a widget when a button press is not enough.",
      },
      example:
        "A modal rendered with a portal can cover the page even if the parent has overflow hidden.",
      code: `function Modal({ children }) {
  return createPortal(
    <div className="overlay">{children}</div>,
    document.body
  );
}

const FancyInput = forwardRef(function FancyInput(props, ref) {
  const inputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focus() {
      inputRef.current.focus();
    },
  }));

  return <input ref={inputRef} {...props} />;
});`,
      pitfalls: [
        "Portal events bubble in React, which can surprise people who expect DOM bubbling only.",
        "Overusing useImperativeHandle recreates jQuery-style APIs.",
        "In React 19, many components can receive ref as a normal prop.",
      ],
      interviewTip:
        "Explain why modals need portals: stacking context and overflow. Then say refs are an escape hatch.",
      keyTerms: [
        { term: "Portal", meaning: "Rendering children into a DOM node outside the parent hierarchy." },
        { term: "Imperative handle", meaning: "A custom ref API exposing methods such as focus." },
        { term: "Escape hatch", meaning: "A React feature used when declarative props are not enough." },
        { term: "Stacking context", meaning: "A CSS layering context that can clip or hide overlays." },
      ],
    },
    {
      slug: "hoc-render-props",
      title: "HOCs, render props, and why Hooks won",
      level: "advanced",
      minutes: 10,
      summary:
        "Higher-order components and render props reuse logic by wrapping components. Hooks reuse logic without extra wrapper layers.",
      explanation: [
        "A higher-order component is a function that takes a component and returns a new component: withAuth(Page). A render prop is a prop whose value is a function that returns UI: <Mouse render={pos => ...} />.",
        "Both patterns solved reuse before Hooks. They also created wrapper hell, naming collisions, and harder debugging. Custom Hooks now cover most of those cases.",
        "You still see HOCs in older code and some libraries. Understand them so you can read and migrate them. Prefer Hooks and composition for new code.",
      ],
      analogy: {
        title: "Gift wrapping vs a shared toolbox",
        body: "HOCs wrap a component in extra paper. Render props ask the child to draw something. Hooks put tools in a shared box the component can pick up directly.",
      },
      example:
        "withAuth(Dashboard) is an HOC. <DataLoader render={data => <List data={data} />} /> is a render prop. useAuth() is the modern Hook.",
      code: `function withAuth(Component) {
  return function Guarded(props) {
    const user = useAuth();
    if (!user) return <p>Please log in</p>;
    return <Component {...props} user={user} />;
  };
}

function Mouse({ render }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return (
    <div onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}>
      {render(pos)}
    </div>
  );
}

// Modern equivalent: const pos = useMouse();`,
      pitfalls: [
        "HOCs should copy static methods and wrap display names for debugging.",
        "Do not mutate the wrapped component. Return a new one.",
        "Hooks cannot be called inside class components, so older patterns still appear there.",
      ],
      interviewTip:
        "Define both patterns, then say Hooks replaced most of their reuse role.",
      keyTerms: [
        { term: "HOC", meaning: "A function that takes a component and returns an enhanced component." },
        { term: "Render prop", meaning: "A function prop used to decide what a component renders." },
        { term: "Wrapper hell", meaning: "Deep nesting caused by many HOCs or render-prop layers." },
        { term: "Cross-cutting concern", meaning: "Logic such as auth or logging needed by many components." },
      ],
    },
    {
      slug: "compound-components",
      title: "Compound components and composition",
      level: "advanced",
      minutes: 10,
      summary:
        "Compound components share implicit state through context, like <Select><Select.Option /></Select>. Composition beats giant prop lists.",
      explanation: [
        "A compound component is a family of components that work together. The parent owns state. Children read that state from context. The API reads like HTML: Tabs, Tabs.List, Tabs.Panel.",
        "This pattern avoids boolean prop explosions such as showIcon, iconLeft, iconRight, and iconSize. Instead, you compose the pieces you need.",
        "Keep the context private to the family. Throw a clear error if a child is used outside the parent.",
      ],
      analogy: {
        title: "A stereo system",
        body: "The receiver, speakers, and remote are separate pieces. They work together because they share one system. You do not buy one giant box with every possible knob.",
      },
      example:
        "<Accordion><Accordion.Item title='JS'>...</Accordion.Item></Accordion> is more flexible than a single Accordion with a huge items prop.",
      code: `const TabsContext = createContext(null);

function Tabs({ children, defaultValue }) {
  const [value, setValue] = useState(defaultValue);
  return (
    <TabsContext.Provider value={{ value, setValue }}>
      {children}
    </TabsContext.Provider>
  );
}

function Tab({ id, children }) {
  const { value, setValue } = useContext(TabsContext);
  return (
    <button aria-selected={value === id} onClick={() => setValue(id)}>
      {children}
    </button>
  );
}

Tabs.Tab = Tab;`,
      pitfalls: [
        "Children must be used inside the parent, or context is missing.",
        "Do not over-abstract a simple component into a compound API.",
        "CloneElement tricks are more brittle than context for this pattern.",
      ],
      interviewTip:
        "If asked how to design a reusable Tabs or Select, describe compound components and context.",
      keyTerms: [
        { term: "Compound component", meaning: "A set of components that share state and form one API." },
        { term: "Composition", meaning: "Building UI by combining smaller pieces instead of many config props." },
        { term: "Implicit state", meaning: "Shared state passed through context rather than explicit props." },
        { term: "Flexible API", meaning: "An API that lets callers arrange children as needed." },
      ],
    },
    {
      slug: "state-management",
      title: "State management: local, context, Redux, Zustand",
      level: "advanced",
      minutes: 14,
      summary:
        "Start with local state. Lift when needed. Use context for low-frequency shared data. Use a store when many distant components read and write complex state.",
      explanation: [
        "Most state belongs in the component that uses it. Server state, such as fetched lists, often belongs in a cache library like TanStack Query. URL state belongs in the router.",
        "Context is enough for theme and auth. Redux is a predictable store with actions, reducers, and a single state tree. It shines in large apps that need tracing and middleware. Zustand and similar libraries offer a smaller store with less boilerplate.",
        "Choose based on update frequency, team size, and debugging needs. A store is not a requirement for every React app.",
      ],
      analogy: {
        title: "Pockets, a shared fridge, and a warehouse",
        body: "Local state is your pocket. Context is the office fridge. Redux is a warehouse with a logbook. You do not rent a warehouse to store a sandwich.",
      },
      example:
        "A modal open flag is local. The logged-in user is context. A complex cart with undo history may deserve a store.",
      code: `// Local
const [open, setOpen] = useState(false);

// Context for auth
const user = useContext(AuthContext);

// Tiny external store idea
let count = 0;
const listeners = new Set();
export const store = {
  get: () => count,
  inc: () => {
    count += 1;
    listeners.forEach((l) => l());
  },
  subscribe: (l) => {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};`,
      pitfalls: [
        "Putting all state in Redux makes simple UI noisy.",
        "Context used as a high-frequency store causes extra renders.",
        "Duplicating server data in a client store creates cache bugs.",
      ],
      interviewTip:
        "Walk the ladder: local -> lift -> context -> store. Interviewers like that judgment more than a favorite library.",
      keyTerms: [
        { term: "Client state", meaning: "UI state such as open, selected, or draft input." },
        { term: "Server state", meaning: "Remote data that must be fetched, cached, and refreshed." },
        { term: "Redux", meaning: "A predictable state container with actions and reducers." },
        { term: "Single source of truth", meaning: "One owner for a piece of state, not several copies." },
      ],
    },
  ],
};
