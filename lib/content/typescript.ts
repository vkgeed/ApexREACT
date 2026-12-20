import type { SectionDefinition } from "@/lib/types";

export const typescriptSection: SectionDefinition = {
  slug: "typescript",
  title: "TypeScript",
  kicker: "Types on top of JavaScript",
  blurb:
    "Static types, narrowing, generics, utility types, and React patterns—the TypeScript topics that show up in modern frontend interviews.",
  color: "#3178c6",
  accent: "#fffdf6",
  topics: [
    {
      slug: "what-is-typescript",
      title: "What TypeScript is and how it runs",
      level: "basic",
      minutes: 10,
      summary:
        "TypeScript is JavaScript plus a static type system. Types are erased at compile time; the output is plain JavaScript.",
      explanation: [
        "TypeScript is a superset of JavaScript. Valid JS is valid TS (with small exceptions). You add type annotations and interfaces so the compiler can catch mistakes before runtime.",
        "The TypeScript compiler (tsc) checks types, then emits JavaScript. Browsers and Node never execute TypeScript directly. Tools like Next.js use SWC or Babel to strip types quickly during dev and build.",
        "Types help autocomplete, refactoring, and documentation. They do not make your program faster. They reduce entire classes of bugs: wrong property names, null access, and incorrect function arguments.",
      ],
      analogy: {
        title: "Spell-check for code",
        body: "JavaScript is your essay. TypeScript is spell-check and grammar suggestions before you print. The printed page is still plain JavaScript; readers never see the red underlines.",
      },
      example:
        "function greet(name: string) { return `Hi ${name}`; } — compile-time error if you pass a number.",
      code: `// hello.ts
function add(a: number, b: number): number {
  return a + b;
}

add(1, 2);   // OK
// add("1", 2); // Error: Argument of type 'string' is not assignable to 'number'

// Emits to hello.js — same logic, no types`,
      pitfalls: [
        "TypeScript does not validate at runtime unless you add runtime checks (e.g. zod).",
        "any disables checking—avoid it unless you are migrating legacy code.",
        "JS files in a TS project are not type-checked unless allowJs and checks apply.",
      ],
      interviewTip:
        "Say TypeScript is structural, not nominal: if it fits the shape, it works. Then mention compile-time only and erasure.",
      keyTerms: [
        { term: "Static typing", meaning: "Types checked at compile time before code runs." },
        { term: "Type erasure", meaning: "Types are removed in emitted JavaScript." },
        { term: "Superset", meaning: "TS extends JS; most JS is valid TS." },
        { term: "tsc", meaning: "The TypeScript compiler that type-checks and emits JS." },
      ],
    },
    {
      slug: "basic-types-unions",
      title: "Basic types, unions, and literals",
      level: "basic",
      minutes: 12,
      summary:
        "Annotate primitives, arrays, objects, and functions. Unions mean 'or'. Literal types pin exact values.",
      explanation: [
        "Common annotations: string, number, boolean, null, undefined, void (no return), unknown (safe top type), never (impossible). Arrays: string[] or Array<string>. Objects: inline { name: string } or a named interface.",
        "A union type A | B means the value can be A or B. Use unions for optional states, API results, or theme values. Narrow before using union-specific members.",
        "Literal types are exact values: \"light\" | \"dark\", 200 as status code, true. const assertions (as const) freeze literals for inference. unknown is better than any when you must accept anything but check before use.",
      ],
      analogy: {
        title: "A form with allowed answers",
        body: "A union is a multiple-choice field: only listed options are valid. A literal type is a field with one fixed answer already filled in.",
      },
      example:
        "type Status = \"idle\" | \"loading\" | \"error\"; let s: Status = \"idle\"; // ok. s = \"done\" // error.",
      code: `type Theme = "light" | "dark";
let theme: Theme = "light";

type Id = string | number;
const id: Id = 42;

const config = {
  env: "prod",
  retries: 3,
} as const;
// config.env is "prod", not string

function log(msg: unknown) {
  if (typeof msg === "string") console.log(msg.toUpperCase());
}`,
      pitfalls: [
        "null and undefined are separate types unless strictNullChecks is off (keep it on).",
        "Union with too many members is hard to maintain—consider enums or const objects.",
        "void is not the same as undefined in all contexts (especially callbacks).",
      ],
      interviewTip:
        "Contrast unknown vs any: unknown forces narrowing; any opts out of checking.",
      keyTerms: [
        { term: "Union type", meaning: "A value that may be one of several types (A | B)." },
        { term: "Literal type", meaning: "A type that is one exact value, such as \"ok\" or 404." },
        { term: "unknown", meaning: "Top type that accepts any value but requires narrowing before use." },
        { term: "as const", meaning: "Assertion that makes values deeply readonly and literal-typed." },
      ],
    },
    {
      slug: "interfaces-vs-types",
      title: "Interfaces vs type aliases",
      level: "intermediate",
      minutes: 12,
      summary:
        "Both describe object shapes. Interfaces can merge and extend with extends. Type aliases can express unions, tuples, and primitives.",
      explanation: [
        "interface User { name: string } and type User = { name: string } are similar for objects. Use interface for public object contracts that may be extended. Use type for unions, intersections, mapped types, and tuples.",
        "Interfaces support declaration merging: two interface User blocks combine. Types cannot merge. Both support extends: interface Admin extends User or type Admin = User & { role: string }.",
        "TypeScript uses structural typing: if an object has the required properties, it matches. Extra properties on fresh object literals can error (excess property checking).",
      ],
      analogy: {
        title: "Blueprint vs sticker label",
        body: "An interface is a reusable blueprint others can extend. A type alias is a custom label you can put on anything—objects, unions, or function signatures.",
      },
      example:
        "type Result = { ok: true; data: string } | { ok: false; error: string }; — natural fit for type, not interface alone.",
      code: `interface User {
  id: string;
  name: string;
}

interface Admin extends User {
  role: "admin";
}

type Result =
  | { ok: true; data: User }
  | { ok: false; error: string };

type Point = [number, number]; // tuple — usually a type alias`,
      pitfalls: [
        "Prefer one consistent style per codebase; mixing is fine but be intentional.",
        "Cannot implement a union with a class in a simple way—model with interfaces + narrowing.",
        "Optional props use ?; readonly prevents reassignment of that property.",
      ],
      interviewTip:
        "When asked interface vs type: unions/tuples → type; extendable object API → interface; either works for plain objects.",
      keyTerms: [
        { term: "Interface", meaning: "Named object shape that can extend and merge declarations." },
        { term: "Type alias", meaning: "Name for any type expression, including unions and primitives." },
        { term: "Structural typing", meaning: "Compatibility based on shape, not declared name." },
        { term: "Excess property check", meaning: "Stricter check on object literals with unknown keys." },
      ],
    },
    {
      slug: "narrowing-guards",
      title: "Narrowing, type guards, and discriminated unions",
      level: "intermediate",
      minutes: 14,
      summary:
        "TypeScript narrows types inside branches. Use typeof, in, instanceof, and discriminant fields to refine unions safely.",
      explanation: [
        "After if (typeof x === \"string\"), x is string in that block. Similar rules apply for === null, truthiness checks that exclude null/undefined, and in operator for property presence.",
        "A user-defined type guard is a function that returns value is Type. Custom guards power reusable narrowing. instanceof narrows class instances.",
        "Discriminated unions add a shared literal field kind or type. Switch on the discriminant and TypeScript narrows each branch. This pattern models UI state, API results, and Redux actions cleanly.",
      ],
      analogy: {
        title: "Security checking IDs at the door",
        body: "A union is a line of people with different badges. Narrowing is the guard reading the badge and only letting you use VIP privileges when the badge matches.",
      },
      example:
        "if (!user) return; — after check, user is defined in the rest of the function (control flow analysis).",
      code: `type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number };

function area(shape: Shape) {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.size ** 2;
  }
}

function isUser(value: unknown): value is { name: string } {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    typeof (value as { name: unknown }).name === "string"
  );
}`,
      pitfalls: [
        "Truthiness narrowing does not remove 0 or \"\" unless you check explicitly.",
        "Narrowing does not cross function boundaries unless you use guards or asserts.",
        "as casts bypass safety—prefer narrowing or validation libraries.",
      ],
      interviewTip:
        "Draw a discriminated union for fetch state: idle | loading | success | error. Interviewers love that pattern.",
      keyTerms: [
        { term: "Narrowing", meaning: "Refining a type to a smaller set inside a branch." },
        { term: "Type guard", meaning: "A function or check that tells TS a value has a specific type." },
        { term: "Discriminated union", meaning: "Union members share a literal field used to tell them apart." },
        { term: "Control flow analysis", meaning: "How TS tracks types through if, switch, and return." },
      ],
    },
    {
      slug: "generics",
      title: "Generics",
      level: "intermediate",
      minutes: 14,
      summary:
        "Generics are type parameters. They let functions, interfaces, and types work with many types while staying type-safe.",
      explanation: [
        "function identity<T>(value: T): T preserves the input type. Without generics, you return any or a fixed type and lose information.",
        "Constraints use extends: <T extends { id: string }> means T must have id. Default type params provide fallbacks: <T = string>.",
        "Generics appear in React as useState<User>(), useRef<HTMLInputElement>(null), and generic components Props<T>. Multiple params: <T, U> or key-value maps K extends keyof T.",
      ],
      analogy: {
        title: "A labeled shipping box",
        body: "The box shape is the same; the label T says what is inside. One warehouse process (function) handles any label without opening every box blindly.",
      },
      example:
        "function first<T>(arr: T[]): T | undefined { return arr[0]; } — first of number[] is number | undefined.",
      code: `function pick<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: "1", name: "Ada" };
const name = pick(user, "name"); // string

interface ApiResponse<T> {
  data: T;
  status: number;
}

function useList<T>(items: T[]) {
  return { items, count: items.length };
}`,
      pitfalls: [
        "Over-generic APIs hurt readability—use generics when reuse is real.",
        "<T>() => {} in TSX must be written as <T,>() => {} or use function syntax to avoid JSX confusion.",
        "Generic constraints that are too loose (extends object) add little safety.",
      ],
      interviewTip:
        "Implement pick or a tiny useApi<T> fetch wrapper on the whiteboard. Shows keyof + generics together.",
      keyTerms: [
        { term: "Generic", meaning: "A type parameter placeholder filled in per use site." },
        { term: "Constraint", meaning: "extends bound limiting which types may replace T." },
        { term: "keyof", meaning: "Union of all keys of a type." },
        { term: "Inference", meaning: "TS deducing T from arguments without explicit annotation." },
      ],
    },
    {
      slug: "utility-types",
      title: "Utility types and mapped types",
      level: "advanced",
      minutes: 14,
      summary:
        "Built-in helpers transform types: Partial, Required, Pick, Omit, Record, ReturnType, Parameters, and more.",
      explanation: [
        "Partial<T> makes all properties optional. Required<T> makes them required. Pick<T, Keys> and Omit<T, Keys> slice object types. Record<Keys, Value> builds dictionary types.",
        "ReturnType<typeof fn> extracts a function return type. Parameters<typeof fn> gets argument tuple. Extract and Exclude filter unions. NonNullable removes null and undefined from T.",
        "Mapped types loop keys: type Readonly<T> = { readonly [K in keyof T]: T[K] }. Combine with as for key remapping in advanced patterns.",
      ],
      analogy: {
        title: "Photoshop filters for types",
        body: "You start with a photo (User). Partial is a faded copy where details are optional. Pick crops to face only. Omit removes the background.",
      },
      example:
        "type UpdateUser = Partial<Pick<User, \"name\" | \"email\">>; — PATCH body type for a profile form.",
      code: `interface User {
  id: string;
  name: string;
  email: string;
}

type UserPreview = Pick<User, "id" | "name">;
type UserWithoutEmail = Omit<User, "email">;
type UserPatch = Partial<Omit<User, "id">>;

type Handlers = Record<"save" | "cancel", () => void>;

async function loadUser() {
  return { id: "1", name: "Ada", email: "a@x.com" } as User;
}
type Loaded = Awaited<ReturnType<typeof loadUser>>;`,
      pitfalls: [
        "Pick/Omit on unions behave differently than on plain objects—know your base type.",
        "Deep Partial is not built in—you need a custom mapped recursive type or a library.",
        "ReturnType on overloaded functions uses the last signature overload in TS.",
      ],
      interviewTip:
        "Given a User type, ask them to type a form state, API patch, and list row—Pick/Omit/Partial combo.",
      keyTerms: [
        { term: "Partial", meaning: "Makes every property of T optional." },
        { term: "Pick / Omit", meaning: "Select or remove properties by key union." },
        { term: "ReturnType", meaning: "Extracts the return type of a function type." },
        { term: "Mapped type", meaning: "Type built by iterating keys of another type." },
      ],
    },
    {
      slug: "typescript-react",
      title: "TypeScript with React",
      level: "intermediate",
      minutes: 14,
      summary:
        "Type props, children, events, refs, and hooks. Use ComponentProps and strict event types from React types.",
      explanation: [
        "Props: type ButtonProps = { label: string; onClick?: () => void }. children: React.ReactNode accepts most renderable content. Optional props need ? or default params.",
        "Events: React.ChangeEvent<HTMLInputElement>, React.MouseEvent<HTMLButtonElement>. Form handlers use these for correct target typing.",
        "useRef<HTMLInputElement>(null) for DOM refs; useRef for mutable boxes without DOM. forwardRef or ref as prop (React 19) for exposing DOM to parents. Generic components: function List<T>({ items }: { items: T[] }).",
      ],
      analogy: {
        title: "LEGO instructions with part numbers",
        body: "JSX is the build. TypeScript is the manual that says which studs fit which bricks so you do not force a plate where a wheel belongs.",
      },
      example:
        "type InputProps = ComponentProps<\"input\"> & { label: string }; — reuse native input props and add your own.",
      code: `import type { ComponentProps, ReactNode } from "react";

type CardProps = {
  title: string;
  children: ReactNode;
  onClose?: () => void;
};

function Card({ title, children, onClose }: CardProps) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
      {onClose ? <button onClick={onClose}>Close</button> : null}
    </section>
  );
}

type FieldProps = ComponentProps<"input"> & { label: string };

function Field({ label, ...inputProps }: FieldProps) {
  return (
    <label>
      {label}
      <input {...inputProps} />
    </label>
  );
}`,
      pitfalls: [
        "React.FC is optional nowadays; explicit props types are preferred (no implicit children).",
        "CSSProperties and className are string; avoid any for style objects.",
        "Server Components need serializable props—no functions in props from server to client.",
      ],
      interviewTip:
        "Mention ComponentProps, discriminated unions for component variants, and typing custom hooks return values.",
      keyTerms: [
        { term: "ReactNode", meaning: "Anything React can render: elements, strings, numbers, null, fragments, etc." },
        { term: "ComponentProps", meaning: "Utility to extract props from a host or component type." },
        { term: "ChangeEvent", meaning: "Typed synthetic event for input change handlers." },
        { term: "Generics in components", meaning: "Components parameterized by item or value type T." },
      ],
    },
    {
      slug: "tsconfig-strict",
      title: "tsconfig, strict mode, and module resolution",
      level: "intermediate",
      minutes: 12,
      summary:
        "strict enables the checks that matter. moduleResolution bundler, paths, and include/exclude shape how TS finds files.",
      explanation: [
        "strict turns on strictNullChecks, noImplicitAny, strictFunctionTypes, and more. Keep strict true in real projects. strictNullChecks catches missing null checks—essential for React apps.",
        "moduleResolution bundler matches Vite/Next. jsx react-jsx for the modern JSX transform. paths maps @/* to folders for imports.",
        "skipLibCheck speeds builds by not type-checking node_modules .d.ts files. isolatedModules ensures each file can transpile alone—required for SWC/Babel. noEmit true when a bundler emits JS.",
      ],
      analogy: {
        title: "Building code vs building safety rails",
        body: "tsconfig is the safety rail height and inspection checklist. strict is the inspector who refuses to sign off until every null is accounted for.",
      },
      example:
        "Next.js projects extend tsconfig.json from .next/types; app code lives under app/ with @/* imports.",
      code: `{
  "compilerOptions": {
    "strict": true,
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "module": "esnext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "noEmit": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx"]
}`,
      pitfalls: [
        "Turning off strictNullChecks to fix errors hides real bugs.",
        "any in tsconfig cannot be disabled globally—discipline per line matters.",
        "DOM lib vs node types: use @types/node for server files, dom for client.",
      ],
      interviewTip:
        "Explain strictNullChecks with a nullable user?.email vs user.email example—that is the daily win of TS.",
      keyTerms: [
        { term: "strictNullChecks", meaning: "null and undefined are distinct; must be handled explicitly." },
        { term: "moduleResolution", meaning: "Algorithm for resolving import paths (bundler vs node10)." },
        { term: "paths", meaning: "Import aliases mapping names to folders." },
        { term: "declaration files", meaning: ".d.ts files describing types for JS modules." },
      ],
    },
  ],
};