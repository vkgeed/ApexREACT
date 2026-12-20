import type { SectionDefinition } from "@/lib/types";

export const advancedJs: SectionDefinition = {
  slug: "advanced-js",
  title: "Advanced JavaScript",
  kicker: "Under the hood",
  blurb:
    "Execution context, events, modules, generators, and memory: the topics that separate memorized syntax from real understanding.",
  color: "#c9a0ff",
  accent: "#111111",
  topics: [
    {
      slug: "execution-context",
      title: "Execution context and the call stack",
      level: "advanced",
      minutes: 12,
      summary:
        "Every time JavaScript runs code, it creates an execution context with variables, scope, and this. Contexts stack up as functions call each other.",
      explanation: [
        "When a script starts, the engine creates a global execution context. When a function is called, it creates a function execution context and pushes it onto the call stack. When the function returns, that context is popped.",
        "Each context has a variable environment, a link to the outer lexical environment, and a this binding. Hoisting happens while the context is being created, before the code runs line by line.",
        "If functions call each other forever, the stack overflows. Recursion needs a base case. Understanding the stack also explains stack traces and why a thrown error shows the path of calls.",
      ],
      analogy: {
        title: "A stack of plates",
        body: "Each function call puts a plate on the stack. The top plate is the function running now. When it finishes, the plate is removed and the one below continues.",
      },
      example:
        "function a() { b(); } function b() { c(); } function c() {} creates stack: global -> a -> b -> c, then unwinds.",
      code: `function first() {
  const a = 1;
  second();
  console.log("back in first", a);
}

function second() {
  const b = 2;
  console.log("in second", b);
}

first();
// stack: global -> first -> second
// then second pops, then first pops

function recurse(n) {
  if (n === 0) return "done";
  return recurse(n - 1);
}
console.log(recurse(3));`,
      pitfalls: [
        "Infinite recursion throws RangeError: Maximum call stack size exceeded.",
        "The call stack is not the event loop queue. Async callbacks wait until the stack is empty.",
        "this is part of the context for regular functions, not a normal variable.",
      ],
      interviewTip:
        "If asked what happens when a function is invoked, mention context creation, hoisting, execution, and popping the stack.",
      keyTerms: [
        { term: "Execution context", meaning: "The environment created to run global or function code." },
        { term: "Call stack", meaning: "The LIFO stack of execution contexts." },
        { term: "Variable environment", meaning: "The storage for variables and function declarations in a context." },
        { term: "Stack overflow", meaning: "An error caused by too many nested calls without returning." },
      ],
    },
    {
      slug: "event-propagation",
      title: "Event bubbling, capturing, and delegation",
      level: "intermediate",
      minutes: 12,
      summary:
        "DOM events travel down in capture, hit the target, then bubble up. Delegation uses bubbling so one parent listener handles many children.",
      explanation: [
        "When you click a button, the event starts at the window, captures down through ancestors to the target, then bubbles back up. Most listeners run in the bubble phase unless you pass { capture: true }.",
        "event.target is the element that received the event. event.currentTarget is the element whose listener is running. stopPropagation stops the journey. preventDefault stops the browser's default action, such as following a link.",
        "Event delegation attaches one listener to a parent and uses event.target to decide what was clicked. This is efficient for long lists and for items added later.",
      ],
      analogy: {
        title: "A rumor in an office building",
        body: "The rumor starts at the CEO floor and travels down to one desk. That is capture. Then it bubbles back up as each manager hears it. A receptionist can handle every visitor if they listen at the front door. That is delegation.",
      },
      example:
        "A todo list can put one click listener on <ul> and check event.target.closest('button') instead of adding a listener to every row.",
      code: `const list = document.querySelector("#todos");

list.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-id]");
  if (!button) return;
  console.log("delete", button.dataset.id);
});

document.querySelector("#save").addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
});

// capture phase listener
document.body.addEventListener(
  "click",
  () => console.log("body capture"),
  true
);`,
      pitfalls: [
        "stopPropagation does not cancel default behavior. preventDefault does not stop bubbling.",
        "React uses a root listener and synthetic events, but the same target vs currentTarget idea applies.",
        "target can be a nested icon inside a button. Use closest for reliable matching.",
      ],
      interviewTip:
        "Explain the three phases, then give delegation as the practical use. That is the full answer.",
      keyTerms: [
        { term: "Capturing", meaning: "The event phase that travels from window down to the target." },
        { term: "Bubbling", meaning: "The event phase that travels from the target back up to window." },
        { term: "Event delegation", meaning: "Handling child events with one ancestor listener." },
        { term: "preventDefault", meaning: "Stops the browser's default action for the event." },
      ],
    },
    {
      slug: "modules",
      title: "ES modules vs CommonJS",
      level: "intermediate",
      minutes: 10,
      summary:
        "ES modules use import/export and are static. CommonJS uses require/module.exports and is dynamic. Modern frontend code uses ESM.",
      explanation: [
        "ES modules are the standard. export exposes values. import reads them. Imports are hoisted and live bindings: if the exported value changes, the importer sees the update. Modules are strict and have their own scope.",
        "CommonJS is the older Node system. require loads a module at runtime. module.exports assigns the exported value. It is synchronous and dynamic, so you can require inside an if.",
        "Named exports export several values. A default export exports one main value. Tree shaking works best with static ESM imports because the bundler can see unused exports.",
      ],
      analogy: {
        title: "A printed catalog vs a shop you visit at runtime",
        body: "ESM is a catalog printed before opening: the bundler knows every import in advance. CommonJS is walking into the shop and asking for an item while the program is already running.",
      },
      example:
        "import { useState } from 'react' is a named import. import React from 'react' is a default import.",
      code: `// math.js
export function add(a, b) {
  return a + b;
}
export const PI = 3.14;
export default function multiply(a, b) {
  return a * b;
}

// app.js
import multiply, { add, PI } from "./math.js";
console.log(add(2, 3), multiply(2, 3), PI);

// CommonJS equivalent
// const { add } = require("./math");
// module.exports = { add };`,
      pitfalls: [
        "Default and named imports are not interchangeable.",
        "Circular imports can leave a binding uninitialized if used too early.",
        "Browser ESM needs type=\"module\" or a bundler. File paths usually need extensions in native ESM.",
      ],
      interviewTip:
        "Mention live bindings and static analysis. That is why ESM enables tree shaking.",
      keyTerms: [
        { term: "ES module", meaning: "The standard module system using import and export." },
        { term: "CommonJS", meaning: "Node's require/module.exports module system." },
        { term: "Named export", meaning: "An export with a specific name, imported with braces." },
        { term: "Tree shaking", meaning: "Removing unused exports from the final bundle." },
      ],
    },
    {
      slug: "iterators-generators",
      title: "Iterators and generators",
      level: "advanced",
      minutes: 12,
      summary:
        "An iterator produces values one at a time. A generator is a function that can pause with yield and resume later.",
      explanation: [
        "The iterable protocol means an object has Symbol.iterator and can be used in for...of and spread. Arrays, strings, Maps, and Sets are iterable. Plain objects are not.",
        "An iterator has a next() method that returns { value, done }. Generators make this easy. function* pauses at each yield. Calling next() resumes until the next yield or return.",
        "Generators are useful for lazy sequences, custom iteration, and older async flows. You do not need them every day, but interviews use them to test whether you understand pause and resume.",
      ],
      analogy: {
        title: "A ticket machine",
        body: "An iterator is a machine that gives you one ticket each time you press next. A generator is a clerk who can pause mid-sentence, wait, and continue from the same word later.",
      },
      example:
        "function* ids() { let i = 1; while (true) yield i++; } creates an infinite lazy sequence.",
      code: `function* countdown(from) {
  while (from > 0) {
    yield from;
    from -= 1;
  }
}

const gen = countdown(3);
console.log(gen.next()); // { value: 3, done: false }
console.log(gen.next()); // { value: 2, done: false }
console.log([...countdown(3)]); // [3, 2, 1]

const range = {
  from: 1,
  to: 3,
  *[Symbol.iterator]() {
    for (let n = this.from; n <= this.to; n++) yield n;
  },
};

for (const n of range) console.log(n); // 1 2 3`,
      pitfalls: [
        "A generator object is an iterator, not an array. Spread consumes it.",
        "Plain objects are not iterable unless you add Symbol.iterator.",
        "for...in iterates keys, including some inherited ones. for...of iterates values of iterables.",
      ],
      interviewTip:
        "If asked the difference between for...in and for...of, answer keys vs iterable values.",
      keyTerms: [
        { term: "Iterable", meaning: "An object that can produce an iterator via Symbol.iterator." },
        { term: "Iterator", meaning: "An object with next() that returns value and done." },
        { term: "Generator", meaning: "A function* that can pause at yield and resume later." },
        { term: "yield", meaning: "Pause a generator and return a value to the caller." },
      ],
    },
    {
      slug: "currying-composition",
      title: "Currying, composition, and pure functions",
      level: "advanced",
      minutes: 12,
      summary:
        "A pure function has no side effects and always returns the same output for the same input. Currying turns f(a, b) into f(a)(b). Composition chains functions.",
      explanation: [
        "A pure function depends only on its inputs and does not change outside state. Pure functions are easier to test and safer to reuse. Array map and filter expect this style.",
        "Currying converts a multi-argument function into a sequence of unary functions. It is useful for creating specialized functions: const addTax = price => tax => price * tax.",
        "Composition applies functions right to left or left to right, building a pipeline. pipe(trim, toLower, slugify) is easier to read than nested calls.",
      ],
      analogy: {
        title: "A spice rack and an assembly line",
        body: "Currying is taking one spice now and deciding the rest later. Composition is an assembly line: each station does one job and passes the product to the next.",
      },
      example:
        "const greet = prefix => name => prefix + ', ' + name; greet('Hi')('Ada') returns 'Hi, Ada'.",
      code: `const add = (a) => (b) => a + b;
const add10 = add(10);
console.log(add10(5)); // 15

const pipe = (...fns) => (value) =>
  fns.reduce((acc, fn) => fn(acc), value);

const slugify = pipe(
  (s) => s.trim(),
  (s) => s.toLowerCase(),
  (s) => s.replaceAll(" ", "-")
);

console.log(slugify("  Apex React  ")); // "apex-react"

function impurePush(arr, item) {
  arr.push(item); // mutates — not pure
  return arr;
}`,
      pitfalls: [
        "Currying is not the same as partial application, though they are related.",
        "A function that reads Date.now() or Math.random() is not pure.",
        "Overusing composition can hurt readability if names are vague.",
      ],
      interviewTip:
        "Implement curry for a two-argument function, then explain purity with a React reducer example.",
      keyTerms: [
        { term: "Pure function", meaning: "A function with no side effects and deterministic output." },
        { term: "Side effect", meaning: "Any change outside the function: mutation, I/O, DOM, network." },
        { term: "Currying", meaning: "Transforming f(a, b, c) into f(a)(b)(c)." },
        { term: "Composition", meaning: "Combining functions so the output of one becomes the input of the next." },
      ],
    },
    {
      slug: "memory-gc",
      title: "Memory, garbage collection, and leaks",
      level: "advanced",
      minutes: 12,
      summary:
        "JavaScript frees memory automatically when values are unreachable. Leaks happen when you accidentally keep references alive.",
      explanation: [
        "The garbage collector uses reachability. If a value can still be reached from a root, such as the global object or the current stack, it stays. If nothing can reach it, it can be collected.",
        "Common leaks: forgotten timers and listeners, detached DOM nodes stored in arrays, closures that capture large objects, and caches that grow forever. WeakMap helps when metadata should die with the object.",
        "In React, clean up subscriptions in useEffect. Abort fetches, clear intervals, and remove listeners. A leak in a single-page app lasts until refresh.",
      ],
      analogy: {
        title: "A lost-and-found that only keeps claimed items",
        body: "If someone still holds a ticket, the item stays. If no ticket exists, the item is thrown away. A leak is a ticket you forgot in your pocket, so the item can never be discarded.",
      },
      example:
        "useEffect(() => { const id = setInterval(tick, 1000); return () => clearInterval(id); }, []) prevents a timer leak.",
      code: `let cache = [];

function leak() {
  const huge = new Array(100000).fill("data");
  cache.push(huge); // still reachable, cannot be collected
}

function createTicker() {
  const id = setInterval(() => console.log("tick"), 1000);
  return () => clearInterval(id);
}

const stop = createTicker();
stop(); // cleanup releases the timer

const meta = new WeakMap();
let node = { id: 1 };
meta.set(node, "hover");
node = null; // WeakMap entry can disappear`,
      pitfalls: [
        "Setting a variable to null helps only if no other reference remains.",
        "Global variables live for the page lifetime.",
        "Closures are not leaks by themselves. Unneeded retained data is the leak.",
      ],
      interviewTip:
        "When asked about SPA performance, mention cleanup of listeners, timers, and subscriptions.",
      keyTerms: [
        { term: "Garbage collection", meaning: "Automatic freeing of memory that is no longer reachable." },
        { term: "Reachability", meaning: "Whether a value can still be accessed from roots." },
        { term: "Memory leak", meaning: "Memory that stays allocated because something still references it by accident." },
        { term: "Cleanup", meaning: "Releasing timers, listeners, and subscriptions when they are no longer needed." },
      ],
    },
    {
      slug: "modern-syntax",
      title: "Modern syntax you should read fluently",
      level: "basic",
      minutes: 10,
      summary:
        "Template literals, optional chaining, nullish coalescing, spread, and modules appear in every React codebase.",
      explanation: [
        "Template literals use backticks and ${} to interpolate values and allow multiline strings. They are cleaner than concatenating with +.",
        "Short-circuit patterns appear everywhere in React: isOpen && <Modal />, error ?? 'Something went wrong', user?.name.",
        "You should also read default parameters, rest args, for...of, and Array methods without translating them back to old loops in your head.",
      ],
      analogy: {
        title: "Learning the local dialect",
        body: "You can survive with older syntax, but modern codebases speak in templates, optional chaining, and array methods. Fluency lets you read interview snippets quickly.",
      },
      example:
        "const label = user?.profile?.name ?? 'Guest' is the modern defaulting pattern.",
      code: `const name = "Ada";
const msg = \`Hello, \${name}.
Welcome to ApexReact.\`;

function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}

const user = { profile: { name: "Ada" } };
const display = user?.profile?.name ?? "Guest";

const merged = { ...{ a: 1 }, ...{ b: 2 } };
const copy = [...[1, 2], 3];

for (const value of copy) {
  console.log(value);
}`,
      pitfalls: [
        "Optional chaining returns undefined, which may still need a fallback.",
        "Spread in function calls needs an iterable.",
        "Template literals do not escape HTML. Never inject raw user HTML.",
      ],
      interviewTip:
        "Read code out loud in modern syntax. Translating everything to var and for-loops wastes time.",
      keyTerms: [
        { term: "Template literal", meaning: "A backtick string that supports interpolation and multiple lines." },
        { term: "Rest parameters", meaning: "Collecting remaining function arguments into an array." },
        { term: "Short-circuit", meaning: "&& and || returning early based on truthiness." },
        { term: "for...of", meaning: "A loop over iterable values." },
      ],
    },
  ],
};
