import type { SectionDefinition } from "@/lib/types";

export const functionsScope: SectionDefinition = {
  slug: "functions-scope",
  title: "Functions, Scope & Closures",
  kicker: "The heart of JS interviews",
  blurb:
    "How functions remember data, how this is decided, and why closures show up in React hooks, debounce, and private state.",
  color: "#ff5d8f",
  accent: "#111111",
  topics: [
    {
      slug: "functions-arrow",
      title: "Function declarations, expressions, and arrows",
      level: "basic",
      minutes: 12,
      summary:
        "Declarations are hoisted. Expressions and arrows are not. Arrows do not have their own this, arguments, or prototype.",
      explanation: [
        "A function declaration is a named function statement. It is fully hoisted, so you can call it before the line where it appears. A function expression stores a function in a variable. You can call it only after that line runs.",
        "Arrow functions are a shorter syntax, but the important difference is behavior. An arrow does not create its own this. It uses this from the surrounding lexical scope. It also has no arguments object, no prototype, and cannot be used as a constructor with new.",
        "Use arrows for callbacks that should keep the outer this, such as class methods that used to need bind, or array methods. Use regular functions when you need dynamic this, a constructor, or a generator.",
      ],
      analogy: {
        title: "A recipe card vs a hired cook",
        body: "A regular function is a cook who takes on the identity of whoever hired them. this depends on the call. An arrow function is a recipe card written in one kitchen. It always uses that kitchen, no matter who reads the card later.",
      },
      example:
        "In a class, onClick = () => this.save() keeps this as the instance. onClick() { this.save() } loses this if you pass the method as a callback.",
      code: `sayHi(); // works — declaration is hoisted
function sayHi() {
  console.log("hi");
}

// sayBye(); // TypeError: sayBye is not a function
var sayBye = function () {
  console.log("bye");
};

const user = {
  name: "Ada",
  regular() {
    console.log(this.name);
  },
  arrow: () => {
    console.log(this?.name); // outer this, not user
  },
};

user.regular(); // "Ada"
user.arrow();   // undefined in strict / module scope

const nums = [1, 2, 3];
console.log(nums.map((n) => n * 2)); // [2, 4, 6]`,
      pitfalls: [
        "Do not use an arrow as an object method if you need this to be the object.",
        "Arrow functions cannot be constructors: new (() => {}) throws.",
        "Default parameters and rest parameters work in both, but arguments does not exist in arrows.",
      ],
      interviewTip:
        "When asked 'what is the difference between arrow and regular functions?', start with this, then mention constructor, arguments, and prototype.",
      keyTerms: [
        { term: "Function declaration", meaning: "A named function statement that is fully hoisted." },
        { term: "Function expression", meaning: "A function created as part of an expression and stored in a variable." },
        { term: "Arrow function", meaning: "A function with lexical this and no constructor ability." },
        { term: "Lexical this", meaning: "this taken from the surrounding scope, not from the call site." },
      ],
    },
    {
      slug: "scope-hoisting",
      title: "Scope chain and hoisting",
      level: "intermediate",
      minutes: 12,
      summary:
        "A function can read variables from the scopes around it. Inner scopes can shadow outer names. Hoisting decides what exists before a line runs.",
      explanation: [
        "Scope is the region where a variable is visible. JavaScript uses lexical scope: the nesting of code in the source decides visibility. When a name is used, the engine looks in the current scope, then the outer scope, then the next, until global. That lookup path is the scope chain.",
        "If an inner scope declares the same name, it shadows the outer one. The outer value is not changed; it is just hidden inside that inner region.",
        "Hoisting means declarations are registered when the scope is created. Function declarations are hoisted with their body. var is hoisted as undefined. let and const are hoisted into the TDZ. This is why order still matters for let, even though the name is known to the scope.",
      ],
      analogy: {
        title: "Asking family members for a tool",
        body: "You look in your own drawer first. If the tool is not there, you ask your parent, then the household, then the street. If your drawer has a tool with the same name, you never see the one upstairs.",
      },
      example:
        "A nested function can read a variable from its parent even after the parent has returned. That is the doorway into closures.",
      code: `const place = "global";

function outer() {
  const place = "outer";

  function inner() {
    const place = "inner";
    console.log(place); // "inner" — nearest wins
  }

  inner();
  console.log(place); // "outer"
}

outer();
console.log(place); // "global"

function demo() {
  console.log(x); // undefined, not ReferenceError
  var x = 10;
}

demo();`,
      pitfalls: [
        "Lexical scope is decided by where a function is written, not where it is called.",
        "Accidental globals happen if you assign to an undeclared name in non-strict mode.",
        "Shadowing is legal, but it makes bugs harder to see. Prefer distinct names.",
      ],
      interviewTip:
        "Draw nested boxes when explaining scope. Interviewers want to see that you resolve names from the inside out.",
      keyTerms: [
        { term: "Lexical scope", meaning: "Scope determined by the physical nesting of code." },
        { term: "Scope chain", meaning: "The ordered list of scopes searched to resolve a variable." },
        { term: "Shadowing", meaning: "An inner declaration hiding an outer variable with the same name." },
        { term: "Global scope", meaning: "The outermost scope, shared by the script or module." },
      ],
    },
    {
      slug: "closures",
      title: "Closures",
      level: "intermediate",
      minutes: 16,
      summary:
        "A closure is a function that remembers variables from the scope where it was created, even after that outer function has finished.",
      explanation: [
        "When a function is created, it keeps a link to its outer lexical environment. If that function is returned or passed elsewhere and later called, it can still read and update those outer variables. That combination of function plus remembered environment is a closure.",
        "Closures are how JavaScript does private state, once-functions, memoization, debounce, and module patterns. React hooks also depend on closures: a click handler created during render remembers the state values from that render.",
        "The classic bug is a loop with var. Every callback shares the same i, so they all see the final value. let creates a new binding per iteration, so each callback closes over its own i.",
      ],
      analogy: {
        title: "A backpack packed before leaving home",
        body: "The outer function is your house. When the inner function leaves, it takes a backpack with the variables it needs. The house can be locked, but the backpack still has those items, and the inner function can still use them later.",
      },
      example:
        "function makeCounter() { let n = 0; return () => ++n; } const count = makeCounter(); count(); count(); // 1 then 2. n is private.",
      code: `function makeCounter() {
  let n = 0;
  return function increment() {
    n += 1;
    return n;
  };
}

const count = makeCounter();
console.log(count()); // 1
console.log(count()); // 2

function once(fn) {
  let called = false;
  let result;
  return (...args) => {
    if (called) return result;
    called = true;
    result = fn(...args);
    return result;
  };
}

// Stale closure in UI code:
// a handler from an old render still sees old state
function createHandler(state) {
  return () => console.log(state);
}`,
      pitfalls: [
        "Closures keep variables alive, so unused closures can cause memory leaks if they hold large objects or DOM nodes.",
        "In React, an effect or timeout can close over stale state if dependencies are wrong.",
        "A closure captures the variable binding, not a frozen snapshot of the value at creation, unless you copy the value.",
      ],
      interviewTip:
        "Define closure in one sentence, then give two uses: private counter, and a React stale-state example. That covers language and framework.",
      keyTerms: [
        { term: "Closure", meaning: "A function bundled with the outer variables it can still access." },
        { term: "Private state", meaning: "Data hidden inside a function and reachable only through returned functions." },
        { term: "Stale closure", meaning: "A function that still sees old values because it was created in an earlier render or call." },
        { term: "Lexical environment", meaning: "The record of variables belonging to a scope, kept alive by closures." },
      ],
    },
    {
      slug: "this-keyword",
      title: "The this keyword",
      level: "intermediate",
      minutes: 14,
      summary:
        "this is decided by how a function is called, except for arrows, which inherit this from where they were written.",
      explanation: [
        "For a regular function, this is not the function itself and not the place it was written. It is the receiver of the call. If you call obj.method(), this is obj. If you call method() alone, this is undefined in strict mode or modules.",
        "new makes this a fresh object. call, apply, and bind can set this explicitly. An arrow function ignores all of those rules and uses the this from its surrounding scope.",
        "In browsers, a normal function used as an event handler gets this as the DOM element, unless you wrap it. In React class components, methods lose this when passed as callbacks, which is why people used bind or class-field arrows.",
      ],
      analogy: {
        title: "The word 'I' in a conversation",
        body: "Who 'I' refers to depends on who is speaking right now. In obj.speak(), obj is speaking, so this is obj. An arrow is like a recorded message: 'I' was fixed when the recording was made.",
      },
      example:
        "const fn = user.greet; fn(); // this is lost. user.greet(); // this is user.",
      code: `"use strict";

const user = {
  name: "Ada",
  greet() {
    console.log(this.name);
  },
};

user.greet(); // "Ada"

const loose = user.greet;
// loose(); // TypeError: cannot read name of undefined

const arrowUser = {
  name: "Lin",
  greet: () => console.log(this?.name),
};
arrowUser.greet(); // undefined

function Person(name) {
  this.name = name;
}
const ada = new Person("Ada");
console.log(ada.name); // "Ada"`,
      pitfalls: [
        "Extracting a method from an object loses the implicit this.",
        "Arrow methods on object literals do not get the object as this.",
        "In modules and classes, code is strict, so default this is undefined, not window.",
      ],
      interviewTip:
        "Answer this questions by asking: how was the function called? Then check whether it is an arrow.",
      keyTerms: [
        { term: "Call site", meaning: "The place and form of a function call, which decides this for regular functions." },
        { term: "Implicit binding", meaning: "obj.fn() sets this to obj." },
        { term: "Strict mode", meaning: "A mode where default this is undefined instead of the global object." },
        { term: "new binding", meaning: "Calling with new sets this to the newly created instance." },
      ],
    },
    {
      slug: "call-apply-bind",
      title: "call, apply, and bind",
      level: "intermediate",
      minutes: 10,
      summary:
        "These three methods set this on a regular function. call and apply invoke immediately. bind returns a new function.",
      explanation: [
        "call invokes a function with a chosen this and arguments listed one by one. apply does the same, but takes arguments as an array. bind does not call the function. It returns a new function with this locked, and optionally with some arguments pre-filled.",
        "bind is useful for event handlers and partial application. After bind, this cannot be changed by call, apply, or a method call. new can still override a bound this, which is a rare edge case.",
        "You cannot rebind an arrow function. It ignores the this argument because it has no own this.",
      ],
      analogy: {
        title: "A phone call vs a saved contact",
        body: "call and apply are placing the call right now, with a chosen speaker. bind is saving a contact that will always speak as that person when you call later.",
      },
      example:
        "Math.max.apply(null, [3, 9, 2]) is the old way. Today you write Math.max(...[3, 9, 2]).",
      code: `function intro(city, country) {
  return \`\${this.name} from \${city}, \${country}\`;
}

const user = { name: "Ada" };

console.log(intro.call(user, "London", "UK"));
console.log(intro.apply(user, ["London", "UK"]));

const bound = intro.bind(user, "London");
console.log(bound("UK")); // "Ada from London, UK"

const button = {
  label: "Save",
  click() {
    console.log(this.label);
  },
};

const handler = button.click.bind(button);
handler(); // "Save"`,
      pitfalls: [
        "bind returns a new function every time. In React class components, binding in render created extra work.",
        "Passing null as this becomes the global object in non-strict mode.",
        "Spread usually replaces apply for passing arrays as arguments.",
      ],
      interviewTip:
        "Remember the one-liner: call lists args, apply arrays args, bind returns a function.",
      keyTerms: [
        { term: "call", meaning: "Invoke a function with a given this and comma-separated arguments." },
        { term: "apply", meaning: "Invoke a function with a given this and an array of arguments." },
        { term: "bind", meaning: "Return a new function with this permanently set." },
        { term: "Partial application", meaning: "Pre-filling some arguments so the caller supplies the rest later." },
      ],
    },
  ],
};
