import type { SectionDefinition } from "@/lib/types";

export const reactHooks: SectionDefinition = {
  slug: "react-hooks",
  title: "React Hooks",
  kicker: "State and effects in functions",
  blurb:
    "Hooks let function components remember state, run effects, and reuse logic. Most modern React interviews live here.",
  color: "#ff5a4d",
  accent: "#fffdf6",
  topics: [
    {
      slug: "rules-of-hooks",
      title: "Rules of Hooks",
      level: "basic",
      minutes: 8,
      summary:
        "Call Hooks only at the top level of React functions, and only from React function components or custom Hooks.",
      explanation: [
        "React stores Hook state in a list on the component. The first useState is slot 0, the second is slot 1, and so on. If you call a Hook inside a condition, the order can change and React will mix up state.",
        "Do not call Hooks in loops, conditions, nested functions, or event handlers. Call them at the top of the component or custom Hook, in the same order every render.",
        "Custom Hooks must start with use so lint rules can check them. They are just functions that call other Hooks and reuse stateful logic.",
      ],
      analogy: {
        title: "Numbered lockers",
        body: "Each Hook call opens the next locker. If you skip locker 2 on some renders, locker 3's contents get handed to the wrong owner.",
      },
      example:
        "if (ready) { useEffect(...) } is illegal. Put the condition inside the effect instead.",
      code: `function Profile({ userId }) {
  const [user, setUser] = useState(null); // always call

  useEffect(() => {
    if (!userId) return; // condition goes inside
    fetchUser(userId).then(setUser);
  }, [userId]);

  return <div>{user?.name}</div>;
}

// Custom Hook
function useOnline() {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);
  return online;
}`,
      pitfalls: [
        "Hooks cannot be called from regular JavaScript functions or class components.",
        "Early return before a Hook changes call order. Put Hooks first, then return.",
        "The exhaustive-deps lint rule exists to prevent stale closures.",
      ],
      interviewTip:
        "If asked why Hooks cannot be conditional, explain the ordered slot list.",
      keyTerms: [
        { term: "Hook", meaning: "A function that lets a component use React features such as state." },
        { term: "Rules of Hooks", meaning: "Call Hooks only at the top level and only from React functions." },
        { term: "Custom Hook", meaning: "A use-prefixed function that reuses Hook logic." },
        { term: "Call order", meaning: "The stable sequence of Hook calls React uses to match state." },
      ],
    },
    {
      slug: "usestate",
      title: "useState",
      level: "basic",
      minutes: 10,
      summary:
        "useState adds local state to a function component. The setter schedules a re-render with the next value.",
      explanation: [
        "const [value, setValue] = useState(initial) creates state. The initial value is used only on the first render. If initialization is expensive, pass a function: useState(() => compute()).",
        "setValue(next) replaces the value. For objects and arrays, pass a new copy. setValue(prev => next) is safer when the update depends on the previous value.",
        "React bails out if the next state is Object.is-equal to the current state. Setting the same number does not re-render. Setting a new object with the same contents does re-render, because the reference changed.",
      ],
      analogy: {
        title: "A whiteboard with an eraser",
        body: "State is what is written on the whiteboard. The setter erases and writes a new value, then React redraws the component from that new board.",
      },
      example:
        "setUser(prev => ({ ...prev, name: 'Lin' })) updates one field without mutating.",
      code: `function Settings() {
  const [theme, setTheme] = useState("light");
  const [user, setUser] = useState(() => loadUser());

  function rename(name) {
    setUser((prev) => ({ ...prev, name }));
  }

  return (
    <button onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}>
      {theme}
    </button>
  );
}`,
      pitfalls: [
        "useState(expensive()) runs expensive() every render. Use lazy init.",
        "Mutating state then calling setState with the same reference may skip the update.",
        "Multiple related fields can be one object, or several useState calls. Prefer the simpler option.",
      ],
      interviewTip:
        "Mention lazy initialization and functional updates. Those are the two details people forget.",
      keyTerms: [
        { term: "useState", meaning: "Hook that returns a state value and a setter." },
        { term: "Lazy initialization", meaning: "Passing a function to useState so the initial value is computed once." },
        { term: "Bail out", meaning: "React skipping a re-render when the next state is equal." },
        { term: "Replace, don't mutate", meaning: "State updates should provide a new value, not edit the old one." },
      ],
    },
    {
      slug: "useeffect",
      title: "useEffect",
      level: "intermediate",
      minutes: 16,
      summary:
        "useEffect runs after paint to synchronize a component with an external system. Cleanup runs before the next effect and on unmount.",
      explanation: [
        "Effects are for side effects: subscriptions, timers, network requests, logging, and manual DOM work. They run after the browser paints. The dependency array tells React when to re-run the effect.",
        "No dependency array means every render. An empty array means once after mount, plus cleanup on unmount. [userId] means run after mount and whenever userId changes.",
        "The cleanup function is essential. If you subscribe, unsubscribe. If you start a timer, clear it. If you fetch, abort or ignore stale results. In Strict Mode, React mounts, unmounts, and remounts in development to expose missing cleanup.",
      ],
      analogy: {
        title: "Plugging in a device when you enter a room",
        body: "The effect plugs the device in after the room is shown. Cleanup unplugs it when you leave or when the room settings change. If you forget to unplug, devices pile up.",
      },
      example:
        "An effect that listens to window resize must remove the listener in cleanup.",
      code: `function UserCard({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      const res = await fetch(\`/api/users/\${userId}\`, {
        signal: controller.signal,
      });
      const data = await res.json();
      setUser(data);
    }

    load().catch((err) => {
      if (err.name !== "AbortError") console.error(err);
    });

    return () => controller.abort();
  }, [userId]);

  return <div>{user?.name ?? "Loading..."}</div>;
}`,
      pitfalls: [
        "Missing dependencies cause stale closures. Extra dependencies can cause loops.",
        "Do not use effects to transform data for rendering. Compute during render.",
        "Setting state in an effect without a guard can create infinite loops.",
      ],
      interviewTip:
        "Say effects synchronize with external systems. Then talk about dependencies, cleanup, and Strict Mode double invoke.",
      keyTerms: [
        { term: "Side effect", meaning: "Work that reaches outside the render, such as fetching or subscribing." },
        { term: "Dependency array", meaning: "The list of values that decide when an effect re-runs." },
        { term: "Cleanup", meaning: "The function returned by an effect to undo the previous setup." },
        { term: "Strict Mode", meaning: "A development helper that double-invokes some functions to find bugs." },
      ],
    },
    {
      slug: "useref",
      title: "useRef",
      level: "intermediate",
      minutes: 10,
      summary:
        "useRef holds a mutable value that survives renders without causing a re-render. It is also how you reach a DOM node.",
      explanation: [
        "const ref = useRef(initial) returns { current: initial }. Changing ref.current does not re-render. That makes refs good for timers, previous values, and DOM nodes.",
        "Attach a ref to a JSX element with ref={inputRef}. After commit, inputRef.current is the DOM node. Use it for focus, scroll, or measuring.",
        "Do not read or write refs during render except for lazy init patterns. Refs are for event handlers and effects. If the UI must change, use state.",
      ],
      analogy: {
        title: "A sticky note in your pocket",
        body: "State is the scoreboard everyone sees. A ref is a sticky note only you look at. Changing the note does not redraw the room.",
      },
      example:
        "A video player stores the interval id in a ref. A form focuses the first invalid input with a ref.",
      code: `function Search() {
  const inputRef = useRef(null);
  const renders = useRef(0);
  renders.current += 1;

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <input
      ref={inputRef}
      placeholder={\`Renders: \${renders.current}\`}
    />
  );
}

function Timer() {
  const idRef = useRef(null);

  function start() {
    idRef.current = setInterval(() => console.log("tick"), 1000);
  }

  function stop() {
    clearInterval(idRef.current);
  }
}`,
      pitfalls: [
        "Updating a ref does not update the screen. Use state for visible data.",
        "ref.current is null before the DOM is committed.",
        "In React 19, ref can be passed as a prop to function components. Older code used forwardRef.",
      ],
      interviewTip:
        "Contrast useRef and useState: both persist, only state re-renders.",
      keyTerms: [
        { term: "useRef", meaning: "Hook that returns a mutable object whose current value persists across renders." },
        { term: "DOM ref", meaning: "A ref attached to an element so you can access the real DOM node." },
        { term: "Mutable box", meaning: "The { current } object that can change without a re-render." },
        { term: "forwardRef", meaning: "Older API for passing refs through function components." },
      ],
    },
    {
      slug: "usecontext",
      title: "useContext",
      level: "intermediate",
      minutes: 12,
      summary:
        "Context shares a value with a whole subtree without passing props through every level. Consumers re-render when the value changes.",
      explanation: [
        "createContext makes a context. A Provider supplies a value. useContext reads the nearest value above. This solves prop drilling for theme, auth, and locale.",
        "When the Provider value changes, every consumer re-renders. If you pass a new object every render, consumers re-render even if the contents look the same. Memoize the value when needed.",
        "Context is not a full state manager. It is a transport. Frequent updates, such as mouse position, can become expensive if many components consume the same context.",
      ],
      analogy: {
        title: "A building-wide announcement system",
        body: "Instead of whispering a message through every office, you broadcast it. Anyone tuned in hears it. If the announcement changes every second, the whole building gets noisy.",
      },
      example:
        "AuthContext.Provider value={{ user, login }} lets a deep button read the current user.",
      code: `const ThemeContext = createContext("light");

function App() {
  const [theme, setTheme] = useState("light");
  const value = useMemo(() => ({ theme, setTheme }), [theme]);

  return (
    <ThemeContext.Provider value={value}>
      <Toolbar />
    </ThemeContext.Provider>
  );
}

function Toolbar() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      {theme}
    </button>
  );
}`,
      pitfalls: [
        "A default context value is used only when no Provider exists above.",
        "Putting all app state in one context causes wide re-renders.",
        "Context does not replace good component composition.",
      ],
      interviewTip:
        "Say context is for low-frequency shared data. For high-frequency updates, consider local state or a dedicated store.",
      keyTerms: [
        { term: "Context", meaning: "A way to pass data through the tree without manual props at every level." },
        { term: "Provider", meaning: "The component that supplies a context value to descendants." },
        { term: "Consumer", meaning: "A component that reads context with useContext." },
        { term: "Prop drilling", meaning: "Passing props through intermediate components that do not need them." },
      ],
    },
    {
      slug: "usereducer",
      title: "useReducer",
      level: "intermediate",
      minutes: 12,
      summary:
        "useReducer stores state and updates it with actions. It is useful when next state depends on previous state in several ways.",
      explanation: [
        "const [state, dispatch] = useReducer(reducer, initial) is an alternative to useState. dispatch({ type: 'increment' }) sends an action. The reducer is a pure function: (state, action) => nextState.",
        "Reducers shine for complex state: forms with many fields, undo/redo, or state machines. The update logic lives in one place instead of many setters.",
        "Like useState, you must return a new state object. Never mutate state inside the reducer. dispatch is stable, so you can pass it down without causing extra renders.",
      ],
      analogy: {
        title: "A bank teller with request slips",
        body: "You do not edit the vault yourself. You submit a slip: deposit, withdraw, close. The teller applies the rules and returns a new balance. The reducer is the teller.",
      },
      example:
        "A todo reducer handles add, toggle, and remove without scattering setTodos logic across handlers.",
      code: `function reducer(state, action) {
  switch (action.type) {
    case "add":
      return [...state, { id: action.id, text: action.text, done: false }];
    case "toggle":
      return state.map((todo) =>
        todo.id === action.id ? { ...todo, done: !todo.done } : todo
      );
    case "remove":
      return state.filter((todo) => todo.id !== action.id);
    default:
      throw new Error("Unknown action");
  }
}

function Todos() {
  const [todos, dispatch] = useReducer(reducer, []);
  return (
    <button onClick={() => dispatch({ type: "add", id: 1, text: "Revise" })}>
      Add
    </button>
  );
}`,
      pitfalls: [
        "A reducer must be pure. No fetch, no timers, no mutation.",
        "Forgetting a default case hides bugs. Throw or return state deliberately.",
        "useReducer is not automatically better than useState. Use it when logic is complex.",
      ],
      interviewTip:
        "Compare useState and useReducer: same state model, different organization of updates.",
      keyTerms: [
        { term: "Reducer", meaning: "A pure function that computes next state from current state and an action." },
        { term: "Action", meaning: "An object describing what happened, usually with a type field." },
        { term: "dispatch", meaning: "The function that sends an action to the reducer." },
        { term: "State machine", meaning: "A model where state changes only through defined transitions." },
      ],
    },
    {
      slug: "usememo-usecallback",
      title: "useMemo, useCallback, and React.memo",
      level: "advanced",
      minutes: 14,
      summary:
        "These tools skip work when inputs have not changed. Use them for measured performance problems, not by default.",
      explanation: [
        "React.memo wraps a component and skips re-render if props are shallow-equal. useMemo caches a computed value. useCallback caches a function identity. useCallback(fn, deps) is the same as useMemo(() => fn, deps).",
        "They help when a child is memoized and would otherwise re-render because a parent created a new object or function. They also help when a calculation is expensive.",
        "Memoization has a cost: extra comparisons and memory. If the child is cheap, memo can be slower. First write correct code. Then measure. Then memoize the hot path.",
      ],
      analogy: {
        title: "A labeled leftover box",
        body: "If the ingredients did not change, you reuse yesterday's dish instead of cooking again. If cooking is already instant, labeling leftovers is wasted effort.",
      },
      example:
        "A memoized List re-renders if onSelect is a new function every time. Wrap onSelect in useCallback.",
      code: `const List = memo(function List({ items, onSelect }) {
  return items.map((item) => (
    <button key={item.id} onClick={() => onSelect(item.id)}>
      {item.name}
    </button>
  ));
});

function Page({ items }) {
  const [query, setQuery] = useState("");

  const visible = useMemo(
    () => items.filter((item) => item.name.includes(query)),
    [items, query]
  );

  const onSelect = useCallback((id) => {
    console.log(id);
  }, []);

  return <List items={visible} onSelect={onSelect} />;
}`,
      pitfalls: [
        "useMemo does not guarantee the cache forever. React may discard it.",
        "Memoizing everything makes code harder to read and can hurt performance.",
        "A new inline object as a prop still breaks memo, even with useCallback on functions.",
      ],
      interviewTip:
        "Say memoization is a performance optimization, not a correctness tool. Then explain referential equality.",
      keyTerms: [
        { term: "React.memo", meaning: "A wrapper that skips rendering when props are shallow-equal." },
        { term: "useMemo", meaning: "Hook that caches a computed value between renders." },
        { term: "useCallback", meaning: "Hook that caches a function identity between renders." },
        { term: "Referential equality", meaning: "Two values are equal because they are the same reference." },
      ],
    },
    {
      slug: "custom-hooks",
      title: "Custom Hooks",
      level: "intermediate",
      minutes: 10,
      summary:
        "A custom Hook extracts reusable stateful logic. Components share behavior, not state itself.",
      explanation: [
        "If two components need the same effect and state pattern, extract a custom Hook. Examples: useOnline, useLocalStorage, useDebouncedValue, useFetch.",
        "Each call to a custom Hook gets its own isolated state. Sharing a Hook does not share the state values. If you need shared state, lift it or use context.",
        "Custom Hooks can call other Hooks. Keep them focused. Return the values and callbacks the component needs.",
      ],
      analogy: {
        title: "A shared recipe, separate kitchens",
        body: "Two cooks can follow the same recipe. Each still has their own pot. The recipe is the custom Hook. The pot is the component's state.",
      },
      example:
        "useDebouncedValue(query, 300) lets a search page wait before fetching.",
      code: `function useDebouncedValue(value, delay) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}

function Search() {
  const [query, setQuery] = useState("");
  const debounced = useDebouncedValue(query, 300);

  useEffect(() => {
    if (!debounced) return;
    fetch(\`/api/search?q=\${debounced}\`);
  }, [debounced]);

  return <input value={query} onChange={(e) => setQuery(e.target.value)} />;
}`,
      pitfalls: [
        "Custom Hooks reuse logic, not state. Two components calling useOnline get two subscriptions unless you design otherwise.",
        "A custom Hook must follow the Rules of Hooks.",
        "Do not hide too much magic. The component should still be readable.",
      ],
      interviewTip:
        "Write a small custom Hook on a whiteboard. useToggle or useDebouncedValue are perfect.",
      keyTerms: [
        { term: "Custom Hook", meaning: "A reusable function that encapsulates Hook-based logic." },
        { term: "Logic reuse", meaning: "Sharing behavior across components without copying effects." },
        { term: "Isolated state", meaning: "Each Hook call owns its own state." },
        { term: "use prefix", meaning: "The naming rule that lets lint tools recognize Hooks." },
      ],
    },
    {
      slug: "concurrent-hooks",
      title: "useTransition, useDeferredValue, useId, useSyncExternalStore",
      level: "advanced",
      minutes: 14,
      summary:
        "These Hooks handle concurrent rendering, accessibility ids, and external stores. They show up in senior React interviews.",
      explanation: [
        "useTransition marks a state update as non-urgent. Typing can stay urgent while filtering a huge list is a transition. isPending tells you the transition is still rendering.",
        "useDeferredValue gives you a delayed version of a value. The input stays responsive, and the expensive list can lag behind with the deferred query.",
        "useId generates stable ids for accessibility attributes, including during server rendering. useSyncExternalStore subscribes to stores outside React, such as browser APIs or Redux-like stores, without tearing.",
      ],
      analogy: {
        title: "A receptionist and a back office",
        body: "The receptionist answers immediately. Heavy paperwork goes to the back office. useTransition and useDeferredValue keep the receptionist fast while the back office catches up.",
      },
      example:
        "A search input updates query immediately. The filtered 10,000-row list uses deferredQuery.",
      code: `function Search({ items }) {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [isPending, startTransition] = useTransition();

  const visible = items.filter((item) =>
    item.name.includes(deferredQuery)
  );

  return (
    <>
      <input
        value={query}
        onChange={(e) => {
          const next = e.target.value;
          startTransition(() => setQuery(next));
        }}
      />
      {isPending ? <p>Updating...</p> : <List items={visible} />}
    </>
  );
}

function Field() {
  const id = useId();
  return (
    <>
      <label htmlFor={id}>Email</label>
      <input id={id} />
    </>
  );
}`,
      pitfalls: [
        "Transitions do not make network requests faster. They keep the UI responsive during rendering.",
        "Do not use useId as a list key.",
        "useSyncExternalStore needs a subscribe function and a getSnapshot function.",
      ],
      interviewTip:
        "Explain urgent vs non-urgent updates. That is the core idea behind concurrent React.",
      keyTerms: [
        { term: "useTransition", meaning: "Hook that marks updates as non-urgent and exposes a pending flag." },
        { term: "useDeferredValue", meaning: "Hook that returns a lagged version of a value for expensive renders." },
        { term: "useId", meaning: "Hook that generates stable unique ids for accessibility." },
        { term: "useSyncExternalStore", meaning: "Hook for subscribing to external stores safely." },
      ],
    },
  ],
};
