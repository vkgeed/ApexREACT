import type { SectionDefinition } from "@/lib/types";

export const reactCore: SectionDefinition = {
  slug: "react-core",
  title: "React Core",
  kicker: "UI as a function of state",
  blurb:
    "Components, JSX, props, state, lists, forms, and reconciliation: the React mental model interviewers expect you to explain clearly.",
  color: "#ff9a3c",
  accent: "#111111",
  topics: [
    {
      slug: "what-is-react",
      title: "What React is, and why it exists",
      level: "basic",
      minutes: 10,
      summary:
        "React is a library for building UIs from components. You describe what the UI should look like for the current state, and React updates the DOM.",
      explanation: [
        "React is declarative. You do not write step-by-step DOM instructions for every change. You write UI = f(state). When state changes, React re-renders and updates the screen.",
        "A component is a reusable piece of UI with its own logic. Components compose: a page is made of smaller components. This keeps large apps understandable.",
        "React is a library, not a full framework. Routing, data fetching, and bundling come from the ecosystem, often Next.js. React's job is rendering and state-driven UI.",
      ],
      analogy: {
        title: "A recipe vs a kitchen robot",
        body: "Imperative DOM code is a robot you instruct: find this node, change that text. React is a recipe for the finished dish. You describe the dish for the current ingredients, and React figures out what to change.",
      },
      example:
        "Instead of document.querySelector('#count').textContent = count, you write <p>{count}</p> and update count with setState.",
      code: `function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}

// Declarative: describe the UI for this count.
// React updates the DOM to match.`,
      pitfalls: [
        "React does not replace JavaScript. Components are functions that return UI.",
        "Direct DOM mutation fights React and causes bugs.",
        "React is not only for SPAs. It can also render on the server.",
      ],
      interviewTip:
        "Start with declarative UI and components. Then mention that React handles updates through reconciliation.",
      keyTerms: [
        { term: "Declarative UI", meaning: "Describing what the UI should be, not the DOM steps to get there." },
        { term: "Component", meaning: "A reusable function or class that returns UI." },
        { term: "Composition", meaning: "Building complex UI by nesting smaller components." },
        { term: "SPA", meaning: "Single-page application that updates views without full page reloads." },
      ],
    },
    {
      slug: "jsx",
      title: "JSX",
      level: "basic",
      minutes: 10,
      summary:
        "JSX is syntax that looks like HTML but compiles to JavaScript function calls that create React elements.",
      explanation: [
        "JSX lets you write <h1>Hello</h1> inside JavaScript. The compiler turns it into React.createElement or the modern jsx runtime. The result is a plain object describing the UI, not a DOM node.",
        "Because JSX is JavaScript, you use className instead of class, htmlFor instead of for, and camelCase events like onClick. JavaScript expressions go inside {}. Only expressions work, not statements like if or for. Use ternaries, &&, or map.",
        "A component must return one parent, a fragment <>...</>, or an array. Fragments group children without adding an extra DOM node.",
      ],
      analogy: {
        title: "A blueprint written in a familiar drawing style",
        body: "JSX looks like HTML so designers and developers can read it, but it is still JavaScript. The browser never sees JSX. It sees compiled function calls.",
      },
      example:
        "<p className={isActive ? 'on' : 'off'}>{user.name}</p> mixes markup and expressions.",
      code: `const name = "Ada";
const items = ["JS", "React"];

const ui = (
  <>
    <h1 className="title">Hello, {name}</h1>
    {items.length > 0 && (
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )}
  </>
);

// Compiles conceptually to:
// jsx("h1", { className: "title", children: ["Hello, ", name] })`,
      pitfalls: [
        "if statements cannot go inside {}. Use a ternary or &&.",
        "class and for are invalid in JSX. Use className and htmlFor.",
        "A component name must start with a capital letter, or React treats it as an HTML tag.",
      ],
      interviewTip:
        "Say JSX is not HTML and not required, but it is the standard way to describe React elements.",
      keyTerms: [
        { term: "JSX", meaning: "Syntax extension that describes UI and compiles to JavaScript." },
        { term: "React element", meaning: "A plain object describing what to render." },
        { term: "Fragment", meaning: "A wrapper that groups children without adding a DOM node." },
        { term: "Expression", meaning: "A piece of JavaScript that produces a value and can go inside {}." },
      ],
    },
    {
      slug: "components-props",
      title: "Components and props",
      level: "basic",
      minutes: 12,
      summary:
        "Props are read-only inputs from parent to child. Components should treat props as immutable.",
      explanation: [
        "A function component receives props and returns JSX. Props flow down: parent to child. This is one-way data flow, which makes UI easier to reason about.",
        "Props can be any value: strings, numbers, objects, functions, even other components as children. children is the content between opening and closing tags.",
        "Never mutate props. If a child needs to change something, the parent passes a callback. The child calls the callback, the parent updates state, and new props flow down.",
      ],
      analogy: {
        title: "A restaurant order ticket",
        body: "The parent writes the ticket. The child kitchen follows it. The kitchen does not rewrite the customer's order. If something must change, it tells the waiter, and a new ticket comes back.",
      },
      example:
        "<Button label='Save' onClick={handleSave} /> passes data and behavior down.",
      code: `function Avatar({ name, size = 40 }) {
  return <img alt={name} width={size} height={size} src={\`/\${name}.png\`} />;
}

function Card({ title, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Page() {
  return (
    <Card title="Profile">
      <Avatar name="Ada" />
    </Card>
  );
}`,
      pitfalls: [
        "Mutating a prop object mutates the parent's data.",
        "Default props belong in default parameters for function components.",
        "Passing a new object or function every render can retrigger memoized children.",
      ],
      interviewTip:
        "Emphasize one-way data flow and callbacks up. That is the React data model in one sentence.",
      keyTerms: [
        { term: "Props", meaning: "Read-only inputs passed from a parent component to a child." },
        { term: "One-way data flow", meaning: "Data moves down through props; events move up through callbacks." },
        { term: "children", meaning: "The nested content passed between a component's tags." },
        { term: "Pure render", meaning: "A render that depends only on props and state, with no side effects." },
      ],
    },
    {
      slug: "state",
      title: "State and re-rendering",
      level: "basic",
      minutes: 14,
      summary:
        "State is data a component remembers. Updating state schedules a re-render. The render uses a snapshot of state from that render.",
      explanation: [
        "useState returns the current value and a setter. Calling the setter tells React the component should render again. React may batch several updates together.",
        "State updates are asynchronous in the sense that the current function still sees the old snapshot. After setCount(count + 1), count is still the old value in that render. If the next state depends on the previous one, use the updater form: setCount(c => c + 1).",
        "State is local by default. If two components need the same data, lift state to their closest common parent and pass it down.",
      ],
      analogy: {
        title: "A photo of a scoreboard",
        body: "Each render is a photo of the scoreboard at that moment. setState asks for a new photo. The old photo does not change while you are still looking at it.",
      },
      example:
        "setCount(count + 1); setCount(count + 1); usually increments by 1. setCount(c => c + 1) twice increments by 2.",
      code: `function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
    console.log(count); // still the old snapshot
  }

  function addTwo() {
    setCount((c) => c + 1);
    setCount((c) => c + 1); // +2
  }

  return <button onClick={handleClick}>{count}</button>;
}`,
      pitfalls: [
        "Do not mutate state objects or arrays. Create new ones.",
        "Reading state immediately after setState does not give the updated value.",
        "Storing derived data in state often causes sync bugs. Compute it during render.",
      ],
      interviewTip:
        "Explain snapshot behavior and functional updates. That is the most common state follow-up.",
      keyTerms: [
        { term: "State", meaning: "Data owned by a component that can change over time and trigger renders." },
        { term: "Snapshot", meaning: "The fixed state values visible during one render." },
        { term: "Batching", meaning: "Grouping multiple state updates into one re-render." },
        { term: "Updater function", meaning: "setState(prev => next) which uses the latest pending state." },
      ],
    },
    {
      slug: "lists-keys",
      title: "Rendering lists and keys",
      level: "basic",
      minutes: 10,
      summary:
        "Render lists with map. Give each item a stable key so React can match old and new children correctly.",
      explanation: [
        "React needs a key to know which item is which across renders. A good key is a stable unique id from the data. Index is a weak key if the list can reorder, insert, or delete.",
        "Keys must be unique among siblings, not globally. Keys are not passed as props. If a child needs the id, pass it separately.",
        "Wrong keys cause state to stick to the wrong row. A text input can keep the previous item's text after a reorder because React reused the component instance.",
      ],
      analogy: {
        title: "Name tags at a conference",
        body: "If people are identified only by seat number, moving seats mixes up identities. A name tag is a stable key. React can follow the person, not the chair.",
      },
      example:
        "todos.map(todo => <TodoItem key={todo.id} todo={todo} />) is the standard pattern.",
      code: `function TodoList({ todos }) {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          <label>
            <input type="checkbox" defaultChecked={todo.done} />
            {todo.title}
          </label>
        </li>
      ))}
    </ul>
  );
}

// Avoid: key={index} when the list can reorder or insert in the middle.`,
      pitfalls: [
        "Using Math.random() as a key remounts every item on every render.",
        "Index keys are acceptable only for static lists that never reorder.",
        "Duplicate keys make React's matching unreliable.",
      ],
      interviewTip:
        "Explain keys as identity, not as a performance decoration. Then give the input-reorder bug.",
      keyTerms: [
        { term: "key", meaning: "A stable identity React uses to match list items across renders." },
        { term: "Reconciliation", meaning: "The process of comparing previous and next UI trees." },
        { term: "Remount", meaning: "Destroying a component instance and creating a new one, resetting state." },
        { term: "Stable id", meaning: "An identifier that stays with the same data item over time." },
      ],
    },
    {
      slug: "events-forms",
      title: "Events, forms, controlled and uncontrolled inputs",
      level: "basic",
      minutes: 14,
      summary:
        "React events wrap native events. Controlled inputs store value in state. Uncontrolled inputs keep value in the DOM.",
      explanation: [
        "React uses camelCase handlers: onClick, onChange, onSubmit. The handler receives a synthetic event. Call preventDefault on form submit to stop a full page reload.",
        "A controlled input has value={state} and onChange={e => setState(e.target.value)}. React state is the source of truth. This makes validation and live UI easy.",
        "An uncontrolled input uses defaultValue and a ref to read the value later. It is simpler for quick forms, but harder to sync with other UI. File inputs are always uncontrolled.",
      ],
      analogy: {
        title: "A live microphone vs a recorded tape",
        body: "A controlled input is a live microphone: React hears every change immediately. An uncontrolled input is a tape: the DOM records the value, and you play it back when you submit.",
      },
      example:
        "Search boxes, dependent fields, and instant validation usually want controlled inputs.",
      code: `function LoginForm() {
  const [email, setEmail] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    console.log(email);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <button type="submit">Log in</button>
    </form>
  );
}

function Uncontrolled() {
  const ref = useRef(null);
  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      console.log(ref.current.value);
    }}>
      <input ref={ref} defaultValue="Ada" />
    </form>
  );
}`,
      pitfalls: [
        "Switching an input from uncontrolled to controlled causes a React warning.",
        "Forgetting preventDefault on submit reloads the page.",
        "Checkbox uses checked, not value.",
      ],
      interviewTip:
        "Define controlled as React state driving the input. Then mention when uncontrolled is fine.",
      keyTerms: [
        { term: "Controlled component", meaning: "An input whose value is driven by React state." },
        { term: "Uncontrolled component", meaning: "An input whose value lives in the DOM and is read with a ref." },
        { term: "Synthetic event", meaning: "React's wrapper around the native browser event." },
        { term: "preventDefault", meaning: "Stops the browser default, such as form navigation." },
      ],
    },
    {
      slug: "lifting-state",
      title: "Lifting state up and derived state",
      level: "intermediate",
      minutes: 10,
      summary:
        "Share state by moving it to the closest common parent. Compute derived values during render instead of storing copies.",
      explanation: [
        "If two children need the same data, lift that state to their parent. The parent becomes the source of truth and passes props down. This avoids syncing two copies.",
        "Derived state is a value you can calculate from props or state, such as filtered lists or full names. Compute it during render. Storing it in extra state means you must keep two values in sync.",
        "useMemo can cache an expensive derived calculation, but it is an optimization, not a place to store source-of-truth data.",
      ],
      analogy: {
        title: "One thermostat for two rooms",
        body: "If two rooms need the same temperature, do not install two independent thermostats and try to keep them equal. Put one thermostat in the hallway and let both rooms read it.",
      },
      example:
        "A search box and a result list share query in the parent. The filtered list is derived: items.filter(...).",
      code: `function SearchPage({ items }) {
  const [query, setQuery] = useState("");

  const visible = items.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <SearchBox value={query} onChange={setQuery} />
      <Results items={visible} />
    </>
  );
}

function SearchBox({ value, onChange }) {
  return <input value={value} onChange={(e) => onChange(e.target.value)} />;
}`,
      pitfalls: [
        "Copying props into state often goes stale when props change.",
        "Lifting too high makes unrelated trees re-render. Lift only as far as needed.",
        "Do not store both a list and a filtered list unless there is a strong reason.",
      ],
      interviewTip:
        "If asked where state should live, say: as close as possible to where it is used, but high enough to be shared.",
      keyTerms: [
        { term: "Lifting state up", meaning: "Moving shared state to a common parent." },
        { term: "Source of truth", meaning: "The one place that owns a piece of data." },
        { term: "Derived state", meaning: "A value calculated from existing props or state." },
        { term: "Prop drilling", meaning: "Passing props through many layers that do not use them." },
      ],
    },
    {
      slug: "virtual-dom-reconciliation",
      title: "Virtual DOM, reconciliation, and Fiber",
      level: "advanced",
      minutes: 16,
      summary:
        "React keeps a tree of elements, compares the next tree with the previous one, and updates only the DOM that changed. Fiber makes that work interruptible.",
      explanation: [
        "When state changes, React calls your components and builds a new element tree. It compares that tree with the previous one. This comparison is reconciliation. Then it commits the needed DOM updates.",
        "The Virtual DOM is the in-memory description of UI. It is not magic speed by itself. The win is a programming model plus a smart diff: same component type updates, different type remounts, keys match list items.",
        "Fiber is React's internal architecture. It splits rendering work into units, can pause and resume, and can prioritize updates. That enables concurrent features such as transitions. The commit phase, where DOM is updated, is still synchronous.",
      ],
      analogy: {
        title: "A stage manager with two scripts",
        body: "The manager compares yesterday's script with today's script. If a scene is the same, actors stay. If a character is replaced, that role is recast. Fiber lets the manager prepare the next show in chunks without freezing the current performance.",
      },
      example:
        "Changing <div> to <span> remounts. Changing <Counter /> to <Counter /> updates. Changing key remounts even if the type is the same.",
      code: `// Same type: update props, keep state
<Profile name="Ada" />
<Profile name="Lin" />

// Different type: tear down and remount
<Profile />
<AdminPanel />

// Same type, new key: remount on purpose
<Profile key={userId} />

// Render phase: React calls components, may pause
// Commit phase: React updates the DOM, runs layout effects`,
      pitfalls: [
        "Virtual DOM does not mean React never touches the real DOM. It means updates are calculated first.",
        "A parent re-render re-renders children by default, even if their props look similar.",
        "Index keys break reconciliation when list order changes.",
      ],
      interviewTip:
        "Separate render phase and commit phase. Then mention Fiber as the engine that schedules render work.",
      keyTerms: [
        { term: "Virtual DOM", meaning: "An in-memory tree of React elements used to plan UI updates." },
        { term: "Reconciliation", meaning: "Diffing the previous and next trees to decide updates." },
        { term: "Fiber", meaning: "React's internal unit of work that enables incremental rendering." },
        { term: "Commit phase", meaning: "The phase where React applies DOM changes and runs layout effects." },
      ],
    },
  ],
};
