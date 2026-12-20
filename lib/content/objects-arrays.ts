import type { SectionDefinition } from "@/lib/types";

export const objectsArrays: SectionDefinition = {
  slug: "objects-arrays",
  title: "Objects, Arrays & Prototypes",
  kicker: "Data modeling",
  blurb:
    "How JavaScript stores collections, copies them, and shares behavior through the prototype chain.",
  color: "#4de2ff",
  accent: "#111111",
  topics: [
    {
      slug: "objects-destructuring",
      title: "Objects, destructuring, spread, and rest",
      level: "basic",
      minutes: 12,
      summary:
        "Objects store keyed values. Destructuring pulls fields out. Spread copies or merges. Rest collects leftovers.",
      explanation: [
        "An object is a collection of keys and values. Keys are strings or symbols. You can read with dot notation or brackets. Brackets are required when the key is dynamic or not a valid identifier.",
        "Destructuring unpacks properties into variables. You can rename, set defaults, and nest. Spread copies enumerable own properties into a new object. Rest collects remaining properties into a new object.",
        "Spread is shallow. Nested objects are still shared. Object.assign does a similar shallow copy. For a deep clone of plain data, structuredClone is the modern built-in.",
      ],
      analogy: {
        title: "Unpacking a labeled suitcase",
        body: "Destructuring is taking named items out of the suitcase into your hands. Spread is dumping the top layer onto a new table. Nested bags inside the suitcase are still the same bags.",
      },
      example:
        "const { name, role = \"dev\" } = user; const { password, ...safeUser } = user; // rest omits password.",
      code: `const user = {
  name: "Ada",
  role: "engineer",
  address: { city: "London" },
};

const { name, role: job, team = "core" } = user;
console.log(name, job, team); // Ada engineer core

const copy = { ...user, role: "lead" };
copy.address.city = "Paris";
console.log(user.address.city); // "Paris" — nested object shared

const { address, ...rest } = user;
console.log(rest); // { name, role }

const key = "role";
console.log(user[key]); // "engineer"`,
      pitfalls: [
        "Spread does not copy nested objects deeply.",
        "Object keys are strings, so obj[1] and obj[\"1\"] are the same.",
        "JSON.stringify skips undefined, functions, and symbols.",
      ],
      interviewTip:
        "If asked to omit a field, show rest destructuring. If asked to clone, say shallow first, then structuredClone for deep plain data.",
      keyTerms: [
        { term: "Destructuring", meaning: "Syntax that unpacks object properties or array items into variables." },
        { term: "Spread", meaning: "Expands an object or array into a new one." },
        { term: "Rest", meaning: "Collects remaining properties or arguments into one object or array." },
        { term: "Shallow copy", meaning: "A new outer object whose nested objects still point to the originals." },
      ],
    },
    {
      slug: "array-methods",
      title: "Array methods you must know",
      level: "basic",
      minutes: 14,
      summary:
        "map, filter, reduce, find, some, every, and sort are the daily tools. Know which ones mutate and which return new arrays.",
      explanation: [
        "map transforms every item and returns a new array of the same length. filter keeps items that pass a test. reduce folds the array into one value, such as a sum, object, or grouped map. find returns the first match. some asks if any item matches. every asks if all items match.",
        "push, pop, splice, sort, and reverse mutate the original array. map, filter, slice, concat, and toSorted return new arrays. In React, prefer non-mutating methods so state updates stay predictable.",
        "sort converts items to strings by default, so [10, 2, 1].sort() becomes [1, 10, 2]. Always pass a compare function for numbers: (a, b) => a - b.",
      ],
      analogy: {
        title: "A factory line",
        body: "map paints every product. filter throws away products that fail inspection. reduce packs the whole line into one shipping box. sort rearranges the line, and the original line is what gets rearranged unless you copy first.",
      },
      example:
        "users.filter(u => u.active).map(u => u.name) is the standard 'keep then transform' interview pattern.",
      code: `const nums = [10, 2, 1, 8];

console.log(nums.map((n) => n * 2));      // [20, 4, 2, 16]
console.log(nums.filter((n) => n > 5));   // [10, 8]
console.log(nums.reduce((sum, n) => sum + n, 0)); // 21
console.log(nums.find((n) => n > 5));     // 10
console.log(nums.some((n) => n > 9));     // true
console.log(nums.every((n) => n > 0));    // true

console.log([...nums].sort((a, b) => a - b)); // [1, 2, 8, 10]
console.log(nums); // original unchanged because we copied

const users = [
  { name: "Ada", active: true },
  { name: "Lin", active: false },
];
console.log(users.filter((u) => u.active).map((u) => u.name)); // ["Ada"]`,
      pitfalls: [
        "sort mutates and uses string order unless you pass a comparator.",
        "forEach returns undefined. Use map when you need a new array.",
        "reduce without an initial value fails on empty arrays.",
      ],
      interviewTip:
        "Be ready to implement map or reduce yourself. Interviewers use that to test loops, callbacks, and return values.",
      keyTerms: [
        { term: "map", meaning: "Create a new array by transforming each item." },
        { term: "filter", meaning: "Create a new array of items that pass a test." },
        { term: "reduce", meaning: "Fold an array into a single accumulated value." },
        { term: "Mutating method", meaning: "A method that changes the original array, such as sort or splice." },
      ],
    },
    {
      slug: "prototypes",
      title: "Prototypes and the prototype chain",
      level: "intermediate",
      minutes: 14,
      summary:
        "Objects inherit from other objects. When a property is missing, JavaScript walks the prototype chain until it finds it or reaches null.",
      explanation: [
        "Every object has an internal link to another object, its prototype. If you read user.toString and user does not own that method, JavaScript looks at Object.prototype, then stops at null.",
        "Functions have a prototype property used when they are called with new. The new instance's [[Prototype]] points to Constructor.prototype. That is how instances share methods without copying them onto every object.",
        "Classes are syntax over this system. class User { greet() {} } puts greet on User.prototype. extends sets up the chain between prototypes. Prefer classes or Object.create for inheritance, and avoid mutating built-in prototypes.",
      ],
      analogy: {
        title: "A library card catalog",
        body: "If a book is not on your desk, you check the shelf, then the library, then the city archive. The prototype chain is that search path. You do not photocopy every library book onto every desk.",
      },
      example:
        "[] is an array, so its chain is Array.prototype -> Object.prototype -> null. That is why arrays can use map and also toString.",
      code: `const animal = {
  speak() {
    return \`\${this.name} makes a sound\`;
  },
};

const dog = Object.create(animal);
dog.name = "Bolt";
console.log(dog.speak()); // "Bolt makes a sound"
console.log(Object.getPrototypeOf(dog) === animal); // true

function User(name) {
  this.name = name;
}
User.prototype.hello = function () {
  return \`Hi, \${this.name}\`;
};

const ada = new User("Ada");
console.log(ada.hello()); // "Hi, Ada"
console.log(ada.hasOwnProperty("name"));  // true
console.log(ada.hasOwnProperty("hello")); // false`,
      pitfalls: [
        "hasOwnProperty checks own properties only. The in operator also checks the chain.",
        "Changing Array.prototype affects every array. Do not do this in app code.",
        "__proto__ is legacy. Use Object.getPrototypeOf and Object.create.",
      ],
      interviewTip:
        "Draw the chain: instance -> Constructor.prototype -> Object.prototype -> null. Then explain that class methods live on the prototype.",
      keyTerms: [
        { term: "Prototype", meaning: "The object another object inherits from." },
        { term: "Prototype chain", meaning: "The lookup path used when a property is not found on the object itself." },
        { term: "Constructor function", meaning: "A function intended to be called with new to create instances." },
        { term: "Object.create", meaning: "Creates a new object with a chosen prototype." },
      ],
    },
    {
      slug: "classes",
      title: "ES classes",
      level: "intermediate",
      minutes: 10,
      summary:
        "class is cleaner syntax for constructor functions and prototypes. extends and super set up inheritance.",
      explanation: [
        "A class defines a constructor and methods. Methods go on the prototype. Fields like name = \"Ada\" become own properties on each instance. Class bodies are always strict.",
        "extends creates a subclass. super() must run before you use this in a subclass constructor. super.method() calls the parent method.",
        "Classes do not create a new inheritance model. They still use prototypes. Private fields use #count and are truly inaccessible from outside.",
      ],
      analogy: {
        title: "A blueprint and a family recipe",
        body: "The class is the blueprint. Each instance is a house built from it. extends is a child blueprint that starts from the parent blueprint and adds rooms.",
      },
      example:
        "class Admin extends User { constructor(name) { super(name); this.role = \"admin\"; } }",
      code: `class User {
  #visits = 0;

  constructor(name) {
    this.name = name;
  }

  visit() {
    this.#visits += 1;
    return this.#visits;
  }
}

class Admin extends User {
  constructor(name) {
    super(name);
    this.role = "admin";
  }

  visit() {
    super.visit();
    return \`\${this.name} visited as admin\`;
  }
}

const ada = new Admin("Ada");
console.log(ada.visit());
console.log(ada instanceof User); // true`,
      pitfalls: [
        "Forgetting super() in a subclass constructor throws.",
        "Class methods are not auto-bound. Passing them as callbacks can lose this.",
        "Private fields need the # prefix. A TypeScript private keyword is compile-time only.",
      ],
      interviewTip:
        "If asked whether classes replace prototypes, say no: classes are syntactic sugar over prototype inheritance.",
      keyTerms: [
        { term: "class", meaning: "Syntax for creating constructor functions and prototype methods." },
        { term: "extends", meaning: "Sets up inheritance between a subclass and a parent class." },
        { term: "super", meaning: "Calls the parent constructor or parent method." },
        { term: "Private field", meaning: "An instance field declared with # that cannot be read from outside." },
      ],
    },
    {
      slug: "immutability-copy",
      title: "Immutability, shallow copy, deep copy",
      level: "intermediate",
      minutes: 12,
      summary:
        "React state should be treated as immutable. Copy the path you change. Do not mutate the previous object.",
      explanation: [
        "Immutability means you do not change an existing value. You create a new value with the needed updates. This makes change detection simple: if the reference changed, something changed.",
        "A shallow copy duplicates only the first level. Nested objects remain shared. A deep copy duplicates every nested level. structuredClone handles most plain data, including Dates, Maps, and Sets. It cannot clone functions or DOM nodes.",
        "In React, setState with a mutated object can fail to re-render, or re-render with confusing shared data. Copy arrays with map, filter, or spread. Copy objects with spread. For nested updates, copy every level on the path.",
      ],
      analogy: {
        title: "Editing a printed photo vs a shared album",
        body: "Mutation is drawing on the original photo that everyone is looking at. Immutability is printing a new photo with the edit. Shallow copy reprints the album cover but leaves the inner pages shared.",
      },
      example:
        "setUser({ ...user, address: { ...user.address, city: \"Paris\" } }) copies both levels.",
      code: `const state = {
  user: { name: "Ada", address: { city: "London" } },
  tags: ["js"],
};

// Wrong: mutation
// state.user.address.city = "Paris";

const next = {
  ...state,
  user: {
    ...state.user,
    address: { ...state.user.address, city: "Paris" },
  },
  tags: [...state.tags, "react"],
};

const deep = structuredClone(state);
deep.user.address.city = "Berlin";
console.log(state.user.address.city); // "London"`,
      pitfalls: [
        "const does not make data immutable.",
        "JSON cloning drops undefined, functions, and converts Dates to strings.",
        "slice and spread copy arrays only one level deep.",
      ],
      interviewTip:
        "Connect immutability to React: same reference means React can skip work; mutation hides changes.",
      keyTerms: [
        { term: "Immutability", meaning: "Updating data by creating a new value instead of changing the old one." },
        { term: "Deep copy", meaning: "A clone where nested objects are also new objects." },
        { term: "structuredClone", meaning: "Built-in deep clone for many structured data types." },
        { term: "Structural sharing", meaning: "Reusing unchanged nested parts while copying only the changed path." },
      ],
    },
    {
      slug: "map-set",
      title: "Map, Set, WeakMap, WeakSet",
      level: "intermediate",
      minutes: 10,
      summary:
        "Map stores any key. Set stores unique values. WeakMap and WeakSet hold objects weakly so they can be garbage collected.",
      explanation: [
        "A Map is a key-value collection. Unlike objects, keys can be any value, including objects. Insertion order is preserved. Use get, set, has, and delete.",
        "A Set stores unique values. It is the clean way to dedupe an array: [...new Set(arr)].",
        "WeakMap and WeakSet accept only objects as keys or values, and they do not prevent garbage collection. They are useful for private metadata attached to objects without leaking memory.",
      ],
      analogy: {
        title: "A coat check",
        body: "A Map is a coat check that can use any ticket as a key. A Set is a guest list with no duplicate names. A WeakMap is a note stuck to a coat: when the coat is gone, the note can disappear too.",
      },
      example:
        "Counting frequencies is cleaner with a Map than with a plain object when keys might be numbers or objects.",
      code: `const visits = new Map();
visits.set("Ada", 1);
visits.set("Ada", 2);
console.log(visits.get("Ada")); // 2

const unique = [...new Set([1, 1, 2, 3, 3])];
console.log(unique); // [1, 2, 3]

const meta = new WeakMap();
let user = { name: "Ada" };
meta.set(user, { lastSeen: Date.now() });
user = null; // the WeakMap entry can be collected`,
      pitfalls: [
        "Object keys are converted to strings. Map keys keep their type, so 1 and \"1\" are different.",
        "Sets compare objects by reference, not by contents.",
        "WeakMap is not iterable and has no size, because entries may disappear.",
      ],
      interviewTip:
        "If asked how to dedupe, mention Set. If asked about memory leaks with caches, mention WeakMap.",
      keyTerms: [
        { term: "Map", meaning: "A collection of key-value pairs with keys of any type." },
        { term: "Set", meaning: "A collection of unique values." },
        { term: "WeakMap", meaning: "A Map whose object keys are held weakly and can be garbage collected." },
        { term: "Reference equality", meaning: "Two object keys or Set values match only if they are the same object." },
      ],
    },
  ],
};
