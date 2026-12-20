import type { SectionDefinition } from "@/lib/types";

export const asyncJs: SectionDefinition = {
  slug: "async-js",
  title: "Async JavaScript & the Event Loop",
  kicker: "Timing and order",
  blurb:
    "Promises, async/await, and the event loop explain almost every 'what is the output?' async interview question.",
  color: "#c6ff3d",
  accent: "#111111",
  topics: [
    {
      slug: "promises",
      title: "Callbacks and Promises",
      level: "intermediate",
      minutes: 14,
      summary:
        "A Promise is a future value. It is pending, then fulfilled or rejected. then, catch, and finally handle the result.",
      explanation: [
        "JavaScript is single-threaded. Long work such as network requests cannot block the thread, so the browser or Node starts the work and later queues a callback. Nested callbacks become hard to read and error-prone. That pattern is callback hell.",
        "A Promise represents a value that is not ready yet. You attach handlers with then. If the work fails, the Promise rejects and catch runs. finally runs in both cases. then returns a new Promise, so you can chain.",
        "Promise.all waits for every Promise and fails fast if one rejects. Promise.allSettled waits for all and reports each status. Promise.race settles with the first finished Promise. Promise.any settles with the first success.",
      ],
      analogy: {
        title: "A restaurant buzzer",
        body: "You order food and get a buzzer. The buzzer is pending. When the meal is ready, it buzzes with success. If the kitchen fails, it buzzes with an error. You can keep talking while you wait.",
      },
      example:
        "fetch(url).then(res => res.json()).then(data => console.log(data)).catch(err => console.error(err));",
      code: `function wait(ms, value) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms);
  });
}

wait(100, "done")
  .then((value) => {
    console.log(value);
    return wait(50, "next");
  })
  .then(console.log)
  .catch((err) => console.error(err))
  .finally(() => console.log("finished"));

Promise.all([wait(20, "a"), wait(10, "b")]).then(console.log); // ["a", "b"]
Promise.race([wait(20, "slow"), wait(5, "fast")]).then(console.log); // "fast"`,
      pitfalls: [
        "Forgetting to return a Promise inside then breaks the chain.",
        "A Promise executor runs immediately, not later.",
        "Unhandled rejections should be caught. Always add catch or use try/catch with await.",
      ],
      interviewTip:
        "Know the four combinators and when to use each. all for required parallel work, allSettled when partial failure is acceptable.",
      keyTerms: [
        { term: "Promise", meaning: "An object representing a future success value or failure reason." },
        { term: "Resolve / reject", meaning: "Settle a Promise as fulfilled or rejected." },
        { term: "Promise chain", meaning: "A sequence of then handlers, each returning a value or Promise." },
        { term: "Promise.all", meaning: "Waits for all Promises and rejects if any one rejects." },
      ],
    },
    {
      slug: "async-await",
      title: "async / await",
      level: "intermediate",
      minutes: 12,
      summary:
        "async functions always return a Promise. await pauses that function until a Promise settles, without blocking the whole thread.",
      explanation: [
        "async/await is syntax over Promises. An async function returns a Promise even if you return a plain value. await unwraps a Promise: if it fulfills, you get the value; if it rejects, await throws.",
        "Use try/catch around await to handle errors in a familiar way. Sequential awaits wait one after another. If two requests are independent, start both Promises first, then await Promise.all so they run in parallel.",
        "await only pauses the async function, not the rest of the program. Other code and events can still run.",
      ],
      analogy: {
        title: "Waiting at a counter, not freezing the mall",
        body: "await is you waiting for your coffee. The mall keeps moving. Other customers are served. You just do not continue your own recipe until the cup is ready.",
      },
      example:
        "const [user, posts] = await Promise.all([getUser(), getPosts()]); is faster than awaiting them one by one.",
      code: `async function loadDashboard() {
  try {
    const userPromise = fetch("/api/user").then((r) => r.json());
    const postsPromise = fetch("/api/posts").then((r) => r.json());

    const [user, posts] = await Promise.all([userPromise, postsPromise]);
    return { user, posts };
  } catch (error) {
    console.error("Dashboard failed", error);
    throw error;
  }
}

async function sequential() {
  const a = await fetch("/api/a");
  const b = await fetch("/api/b"); // waits for a first
  return [a, b];
}`,
      pitfalls: [
        "await in a loop is sequential. Use Promise.all when iterations are independent.",
        "An async function that throws still returns a rejected Promise.",
        "Top-level await works in modules, not in classic scripts.",
      ],
      interviewTip:
        "If they ask how to run requests in parallel, do not write two awaits in a row. Start both, then await both.",
      keyTerms: [
        { term: "async function", meaning: "A function that always returns a Promise." },
        { term: "await", meaning: "Pause an async function until a Promise settles." },
        { term: "Sequential await", meaning: "Waiting for one task before starting the next." },
        { term: "Parallel await", meaning: "Starting tasks together and waiting with Promise.all." },
      ],
    },
    {
      slug: "event-loop",
      title: "Event loop, microtasks, and macrotasks",
      level: "advanced",
      minutes: 16,
      summary:
        "JavaScript runs one call stack. After the stack is empty, it drains microtasks, then takes one macrotask, and repeats.",
      explanation: [
        "The call stack runs synchronous code. Web APIs such as timers, DOM events, and fetch live outside the stack. When they finish, they queue a callback.",
        "There are two main queues. Macrotasks include setTimeout, setInterval, and I/O. Microtasks include Promise.then, queueMicrotask, and MutationObserver. After the current stack finishes, the engine runs every microtask, including microtasks queued by other microtasks. Then it renders if needed, then takes the next macrotask.",
        "That is why Promise.then runs before setTimeout(..., 0). The timeout is a macrotask. The then callback is a microtask, and microtasks always flush first.",
      ],
      analogy: {
        title: "A chef, urgent notes, and a ticket rail",
        body: "The chef finishes the current dish first. Then they handle every urgent sticky note, even new notes added while handling notes. Only after the notes are gone do they take the next ticket from the rail.",
      },
      example:
        "console.log(1); setTimeout(() => console.log(2)); Promise.resolve().then(() => console.log(3)); console.log(4); prints 1, 4, 3, 2.",
      code: `console.log("A");

setTimeout(() => console.log("timeout"), 0);

Promise.resolve()
  .then(() => console.log("promise 1"))
  .then(() => console.log("promise 2"));

queueMicrotask(() => console.log("microtask"));

console.log("B");

// Order:
// A
// B
// promise 1
// microtask
// promise 2
// timeout`,
      pitfalls: [
        "setTimeout 0 does not mean immediately. It means after the stack and microtasks.",
        "A long synchronous loop blocks rendering and timers.",
        "async/await after await continues as a microtask.",
      ],
      interviewTip:
        "For output questions, write three columns: stack, microtasks, macrotasks. Fill them in order. Do not guess.",
      keyTerms: [
        { term: "Call stack", meaning: "The stack of currently running synchronous function calls." },
        { term: "Event loop", meaning: "The process that moves queued callbacks onto the empty stack." },
        { term: "Microtask", meaning: "A high-priority async job, such as a Promise reaction." },
        { term: "Macrotask", meaning: "A task such as a timer or event callback, run after microtasks." },
      ],
    },
    {
      slug: "fetch-errors",
      title: "fetch, HTTP errors, and cancellation",
      level: "intermediate",
      minutes: 10,
      summary:
        "fetch rejects only on network failure. HTTP 404 or 500 still resolve. Check res.ok. Cancel with AbortController.",
      explanation: [
        "fetch returns a Promise that resolves to a Response. A 404 is still a successful network trip, so the Promise fulfills. You must check response.ok or response.status. The Promise rejects for network errors, CORS failures, or abort.",
        "response.json() also returns a Promise. Always await or chain it. For POST, set method, headers, and body. JSON bodies need JSON.stringify and Content-Type: application/json.",
        "AbortController lets you cancel a request. This matters in React when a component unmounts or a search query changes. Abort the previous request so an older response cannot overwrite newer state.",
      ],
      analogy: {
        title: "A delivered letter with bad news",
        body: "The mail carrier succeeded: the letter arrived. That is fetch resolving. The letter can still say 'not found'. You have to open it and read the status.",
      },
      example:
        "In a search box, each keystroke starts a fetch. Abort the previous controller so slow old results do not win the race.",
      code: `async function getUser(id, signal) {
  const res = await fetch(\`/api/users/\${id}\`, { signal });

  if (!res.ok) {
    throw new Error(\`HTTP \${res.status}\`);
  }

  return res.json();
}

const controller = new AbortController();
getUser(7, controller.signal).catch((err) => {
  if (err.name === "AbortError") return;
  console.error(err);
});

// later, if the component unmounts or query changes:
controller.abort();`,
      pitfalls: [
        "Treating fetch as failed only in catch misses 404 and 500.",
        "Race conditions happen when slower requests finish last and overwrite state.",
        "Forgetting to parse JSON leaves you with a Response object.",
      ],
      interviewTip:
        "Mention AbortController when talking about useEffect data fetching. It shows you know cleanup and stale responses.",
      keyTerms: [
        { term: "fetch", meaning: "Browser API that returns a Promise for an HTTP Response." },
        { term: "res.ok", meaning: "True when the HTTP status is in the 200-299 range." },
        { term: "AbortController", meaning: "An object used to cancel fetch and other abortable work." },
        { term: "Race condition", meaning: "A bug where timing decides which async result wins." },
      ],
    },
    {
      slug: "debounce-throttle",
      title: "Debounce and throttle",
      level: "intermediate",
      minutes: 12,
      summary:
        "Debounce waits until events stop. Throttle runs at most once per interval. Both protect expensive work.",
      explanation: [
        "Debounce delays a function until a quiet period has passed. If the event keeps firing, the timer resets. Search-as-you-type is the classic case: wait until the user pauses, then fetch.",
        "Throttle guarantees a function runs at most once every N milliseconds. Scroll and resize handlers use throttle so work happens during the activity, not only after it ends.",
        "Both are usually built with closures and timers. A good debounce also supports cancel, and sometimes leading or trailing calls.",
      ],
      analogy: {
        title: "Elevator doors vs a heartbeat",
        body: "Debounce is an elevator: the doors close only after people stop entering. Throttle is a heartbeat: no matter how busy the room is, the beat happens on a fixed rhythm.",
      },
      example:
        "A search input should debounce. A window scroll listener that updates a progress bar should throttle.",
      code: `function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

function throttle(fn, interval) {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last >= interval) {
      last = now;
      fn.apply(this, args);
    }
  };
}

const onSearch = debounce((value) => {
  console.log("fetch", value);
}, 300);

onSearch("r");
onSearch("re");
onSearch("react"); // only this call runs, after 300ms of quiet`,
      pitfalls: [
        "Debouncing a button submit can feel broken if the delay is long.",
        "Forgetting to clear the timer leaks work after unmount.",
        "this and arguments must be forwarded if the original function needs them.",
      ],
      interviewTip:
        "Implement debounce from memory. Then say when you would choose throttle instead.",
      keyTerms: [
        { term: "Debounce", meaning: "Run a function only after events have stopped for a delay." },
        { term: "Throttle", meaning: "Run a function at most once per time window." },
        { term: "Leading edge", meaning: "Running immediately on the first call in a burst." },
        { term: "Trailing edge", meaning: "Running after the burst ends." },
      ],
    },
  ],
};
