import type { SectionDefinition } from "@/lib/types";

export const jsFoundations: SectionDefinition = {
  slug: "js-foundations",
  title: "JavaScript Foundations",
  kicker: "Start here",
  blurb:
    "Types, equality, variables, and the tiny language rules that decide almost every tricky interview output question.",
  color: "#ffe14a",
  accent: "#111111",
  topics: [
    {
      slug: "data-types",
      title: "Data types: primitives vs objects",
      level: "basic",
      minutes: 12,
      summary:
        "JavaScript values are either primitives or objects. Primitives are copied by value. Objects are copied by reference.",
      explanation: [
        "JavaScript has seven primitive types: string, number, bigint, boolean, undefined, symbol, and null. Everything else is an object, including arrays, functions, dates, and maps.",
        "A primitive lives as a single value. When you assign it, the new variable gets its own copy. An object lives in memory, and variables only store a pointer to that object. Two variables can point at the same object, so changing one changes the other.",
        "typeof is useful, but it has two famous traps: typeof null is \"object\" because of an old language bug, and typeof function is \"function\" even though functions are objects. Use Array.isArray for arrays, and value === null to detect null.",
      ],
      analogy: {
        title: "House keys vs the house itself",
        body: "A primitive is like a house number written on paper. If you copy the paper, you still have two independent notes. An object is like the actual house. If two people hold keys to the same house, either person can rearrange the furniture and the other person sees it.",
      },
      example:
        "let a = 10; let b = a; b = 20; // a is still 10. But let user = { name: \"Ada\" }; let other = user; other.name = \"Lin\"; // user.name is also \"Lin\".",
      code: `const score = 42;            // number
const name = "Apex";         // string
const ready = true;          // boolean
const missing = undefined;   // undefined
const empty = null;          // null
const id = 10n;              // bigint
const token = Symbol("id");  // symbol

const user = { name: "Ada" }; // object
const tags = ["js", "react"]; // object (array)
const greet = () => "hi";     // object (function)

console.log(typeof null);        // "object"  <- trap
console.log(typeof greet);       // "function"
console.log(Array.isArray(tags)); // true

const copy = user;
copy.name = "Lin";
console.log(user.name); // "Lin" — same object`,
      pitfalls: [
        "typeof null === \"object\" does not mean null is an object you can read properties from.",
        "NaN is a number, even though it means Not-a-Number. Use Number.isNaN(value).",
        "Comparing objects with === checks identity, not contents. {a:1} === {a:1} is false.",
      ],
      interviewTip:
        "If asked how to clone, first ask: shallow or deep? Then mention structuredClone, spread, and why JSON.parse(JSON.stringify(obj)) drops functions, undefined, and Dates.",
      keyTerms: [
        { term: "Primitive", meaning: "An immutable value copied by value: string, number, bigint, boolean, undefined, symbol, null." },
        { term: "Reference type", meaning: "An object stored in memory; variables hold a pointer to it." },
        { term: "typeof", meaning: "Operator that returns a string name of a value's type, with known quirks for null and functions." },
        { term: "Identity vs equality", meaning: "=== on objects asks whether two variables point to the same object." },
      ],
    },
    {
      slug: "type-coercion-equality",
      title: "Type coercion, == vs ===",
      level: "basic",
      minutes: 14,
      summary:
        "JavaScript converts types automatically. == allows conversion. === does not. Interviewers love the weird cases.",
      explanation: [
        "Coercion means JavaScript quietly converts a value to another type. \"5\" * 2 becomes 10 because * wants numbers. \"5\" + 2 becomes \"52\" because + prefers string concatenation if either side is a string.",
        "Loose equality == converts types before comparing. Strict equality === compares type and value, with no conversion. In application code, prefer ===. In interviews, you still need to explain ==.",
        "A few rules cover most puzzles: null == undefined is true, and both are only loosely equal to each other. NaN is not equal to anything, including itself. Objects convert with ToPrimitive, which is why [] == false is true.",
      ],
      analogy: {
        title: "A cashier who makes change without asking",
        body: "== is a cashier who converts your currency so the totals match. === is a cashier who refuses unless you already paid in the exact same currency. Convenient sometimes, surprising often.",
      },
      example:
        "0 == false is true. 0 === false is false. \"\" == 0 is true. null == undefined is true. null === undefined is false.",
      code: `console.log("5" + 2);     // "52"
console.log("5" - 2);     // 3
console.log(0 == false);  // true
console.log(0 === false); // false
console.log(null == undefined);  // true
console.log(null === undefined); // false
console.log(NaN === NaN);        // false
console.log(Object.is(NaN, NaN)); // true

console.log([] == false); // true
// [] becomes "" then 0, false becomes 0

console.log(Boolean("0")); // true  — non-empty string
console.log(Number(""));   // 0
console.log(Number("12px")); // NaN`,
      pitfalls: [
        "Never use == except the intentional check value == null, which matches both null and undefined.",
        "+ is overloaded: it adds numbers or concatenates strings.",
        "[] is truthy, but [] == false is true. Truthiness and equality are different questions.",
      ],
      interviewTip:
        "Walk through conversion out loud: ToPrimitive, then ToNumber or ToString. Showing the steps matters more than memorizing every puzzle.",
      keyTerms: [
        { term: "Coercion", meaning: "Automatic conversion of a value from one type to another." },
        { term: "Loose equality (==)", meaning: "Compares after converting types." },
        { term: "Strict equality (===)", meaning: "Compares type and value with no conversion." },
        { term: "Object.is", meaning: "Same-value equality. Treats NaN as equal to NaN, and +0 as different from -0." },
      ],
    },
    {
      slug: "variables-tdz",
      title: "var, let, const, and the TDZ",
      level: "basic",
      minutes: 12,
      summary:
        "var is function-scoped and hoisted as undefined. let and const are block-scoped and live in the Temporal Dead Zone until declared.",
      explanation: [
        "var is scoped to the nearest function, not to if-blocks or loops. let and const are scoped to the nearest block, meaning anything inside { }.",
        "All three are hoisted, but they are hoisted differently. A var declaration is created and initialized as undefined. A let or const declaration is created but not initialized. Reading it before the declaration line throws a ReferenceError. That waiting period is the Temporal Dead Zone.",
        "const does not freeze the value. It freezes the binding. You cannot reassign the variable, but you can still mutate an object or array stored in it. Use const by default, let when the binding must change, and avoid var in modern code.",
      ],
      analogy: {
        title: "Reserved seats in a theater",
        body: "Hoisting is the usher writing your name on a seat before the show. With var, the seat is already filled with a placeholder called undefined. With let and const, the seat is reserved but empty, and sitting there too early is not allowed.",
      },
      example:
        "for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i)); } prints 3, 3, 3. The same loop with let prints 0, 1, 2 because each iteration gets its own i.",
      code: `console.log(a); // undefined
var a = 1;

// console.log(b); // ReferenceError: Cannot access 'b' before initialization
let b = 2;

if (true) {
  var leaked = "I escape the block";
  let locked = "I stay in the block";
}
console.log(leaked); // "I escape the block"

const user = { name: "Ada" };
user.name = "Lin"; // allowed
// user = {};      // TypeError: Assignment to constant variable

for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0); // 0, then 1, then 2
}`,
      pitfalls: [
        "const obj = {} does not make obj immutable. Use Object.freeze for a shallow freeze.",
        "Redeclaring a let in the same scope is a SyntaxError. var allows it.",
        "A var in a for-loop is one shared variable, which is why old closure-in-loop bugs happen.",
      ],
      interviewTip:
        "If they show a loop with setTimeout, mention both the let fix and the old IIFE fix. That shows you know the history and the modern rule.",
      keyTerms: [
        { term: "Block scope", meaning: "Visibility limited to the nearest { } pair. Used by let and const." },
        { term: "Function scope", meaning: "Visibility limited to the nearest function. Used by var." },
        { term: "Hoisting", meaning: "Declarations are processed before code runs, so names exist earlier than their line." },
        { term: "TDZ", meaning: "Temporal Dead Zone: the time between entering scope and the let/const declaration line." },
      ],
    },
    {
      slug: "truthiness-operators",
      title: "Truthiness, ??, ||, and optional chaining",
      level: "basic",
      minutes: 10,
      summary:
        "Conditions convert values to boolean. || treats every falsy value as missing. ?? only treats null and undefined as missing.",
      explanation: [
        "In if, &&, ||, and !, JavaScript converts a value to true or false. The falsy values are: false, 0, -0, 0n, \"\", null, undefined, and NaN. Everything else is truthy, including \"0\", \"false\", [], and {}.",
        "|| returns the right side when the left side is falsy. That is a problem when 0 or \"\" is a valid value. ?? returns the right side only when the left side is null or undefined.",
        "Optional chaining ?. stops and returns undefined if the left side is null or undefined, instead of throwing. Combine it with ?? to supply a fallback: user.profile?.city ?? \"Unknown\".",
      ],
      analogy: {
        title: "A form with blank vs zero",
        body: "A score of 0 is a real score. || treats 0 like a missing answer and overwrites it. ?? only fills in the blank when the answer was never given.",
      },
      example:
        "const count = 0; count || 10 is 10, but count ?? 10 is 0. That single difference shows up in pagination, prices, and form defaults.",
      code: `const falsy = [false, 0, -0, 0n, "", null, undefined, NaN];

console.log(Boolean([]));   // true
console.log(Boolean("0"));  // true

const count = 0;
console.log(count || 10); // 10  — 0 is treated as missing
console.log(count ?? 10); // 0   — 0 is kept

const user = { profile: null };
console.log(user.profile?.city);          // undefined
console.log(user.profile?.city ?? "N/A"); // "N/A"

const title = "";
console.log(title || "Untitled"); // "Untitled"
console.log(title ?? "Untitled"); // ""`,
      pitfalls: [
        "Do not use || for defaults when 0, false, or \"\" are valid.",
        "?. does not protect against undeclared variables, only against nullish property access.",
        "&& and || return one of the original values, not always a boolean.",
      ],
      interviewTip:
        "When you write a default, say why you chose ?? or ||. Interviewers listen for that distinction.",
      keyTerms: [
        { term: "Falsy", meaning: "A value that becomes false in a boolean context." },
        { term: "Truthy", meaning: "A value that becomes true in a boolean context." },
        { term: "Nullish coalescing (??)", meaning: "Fallback operator that triggers only for null or undefined." },
        { term: "Optional chaining (?.)", meaning: "Safe property access that returns undefined instead of throwing." },
      ],
    },
  ],
};
