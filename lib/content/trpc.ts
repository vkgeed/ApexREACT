import type { SectionDefinition } from "@/lib/types";

export const trpcSection: SectionDefinition = {
  slug: "trpc",
  title: "tRPC",
  kicker: "End-to-end types without GraphQL",
  blurb:
    "Routers, procedures, Zod inputs, context, and the React client—how to explain tRPC in a full-stack interview without reciting docs.",
  color: "#2596be",
  accent: "#fffdf6",
  topics: [
    {
      slug: "what-is-trpc",
      title: "What tRPC is and when teams pick it",
      level: "basic",
      minutes: 10,
      summary:
        "tRPC is a library for building type-safe APIs between TypeScript client and server. Types flow from your router definition—no code generation step.",
      explanation: [
        "tRPC is not a new wire format. The server still speaks HTTP (usually JSON). The difference is you define procedures in TypeScript and the client infers input/output types from the same definitions, so refactors break at compile time on both sides.",
        "It shines in monorepos and full-stack TypeScript teams (Next.js + Node). You avoid maintaining OpenAPI specs or GraphQL schemas by hand when your source of truth is already TS.",
        "It is a poor default for public third-party APIs or polyglot clients—those need a stable, language-agnostic contract (REST/OpenAPI or GraphQL). In interviews, say tRPC is for internal product APIs where both ends are TypeScript.",
      ],
      analogy: {
        title: "Shared blueprint, not a new language",
        body: "REST is everyone agreeing on JSON shapes over email. tRPC is two carpenters sharing one CAD file—when you move a wall on the server file, the client's measurements update automatically.",
      },
      example:
        "A user.getById procedure returns User | null; the React client knows the exact return type without fetching swagger.",
      code: `// Conceptual shape — server and client share types via inference
import { initTRPC } from "@trpc/server";

const t = initTRPC.create();

export const appRouter = t.router({
  greeting: t.procedure.query(() => ({ text: "hi" })),
});

export type AppRouter = typeof appRouter;
// Client: createTRPCClient<AppRouter>() — autocomplete on routes`,
      pitfalls: [
        "tRPC does not replace authentication—you still gate procedures in context/middleware.",
        "Breaking API changes are still breaking; types just catch them earlier.",
        "Large payloads are still JSON over HTTP—same caching and payload limits as REST.",
      ],
      interviewTip:
        "Lead with end-to-end type safety and no codegen. Then immediately say it is for TS-only internal APIs, not a public REST replacement.",
      keyTerms: [
        { term: "Procedure", meaning: "A typed API endpoint: query, mutation, or subscription." },
        { term: "AppRouter", meaning: "Root router type exported for the client to infer against." },
        { term: "Inference", meaning: "Client types derived from typeof appRouter, not generated files." },
        { term: "Monorepo fit", meaning: "Server and client import shared router types in one repo." },
      ],
    },
    {
      slug: "routers-and-procedures",
      title: "Routers, procedures, and nesting",
      level: "basic",
      minutes: 12,
      summary:
        "Routers group procedures. Queries read, mutations write. Nested routers mirror REST resources without separate HTTP paths you memorize.",
      explanation: [
        "You build an appRouter by merging sub-routers: userRouter, postRouter, etc. Each leaf is a procedure with a .query or .mutation handler (and optionally .subscription).",
        "Procedures are async functions that receive input (if validated) and ctx (context). The return value is serialized to JSON—Date and Map need transformers or plain objects.",
        "Naming is dot-path on the client: trpc.user.byId.query({ id }) maps to userRouter.byId. This replaces spelling /api/users/:id while staying HTTP under the hood.",
      ],
      analogy: {
        title: "Folders in a filing cabinet",
        body: "The app router is the cabinet. Sub-routers are drawers labeled user, billing, admin. Each procedure is a labeled folder with one clear action inside.",
      },
      example:
        "post.create mutation takes { title, body }; post.list query takes optional { cursor } for pagination.",
      code: `import { initTRPC } from "@trpc/server";
import { z } from "zod";

const t = initTRPC.create();

const postRouter = t.router({
  list: t.procedure.query(async () => {
    return [{ id: "1", title: "Hello" }];
  }),
  create: t.procedure
    .input(z.object({ title: z.string().min(1) }))
    .mutation(async ({ input }) => {
      return { id: "2", title: input.title };
    }),
});

export const appRouter = t.router({ post: postRouter });`,
      pitfalls: [
        "Putting business logic only in procedures without a service layer hurts testing—routers should stay thin.",
        "Deep nesting (a.b.c.d.e) is hard to navigate—mirror your domain, not every function name.",
        "Subscriptions need a persistent transport (WebSocket); not every host supports them the same way.",
      ],
      interviewTip:
        "Say procedures are RPC-style handlers with types, and nesting replaces flat REST route lists while HTTP remains JSON.",
      keyTerms: [
        { term: "Router", meaning: "A named group of procedures or child routers." },
        { term: "Query procedure", meaning: "Read operation; maps well to GET semantics." },
        { term: "Mutation procedure", meaning: "Write operation; maps to POST/PUT/PATCH semantics." },
        { term: "Input schema", meaning: "Validated shape the client must send (often Zod)." },
      ],
    },
    {
      slug: "zod-input-validation",
      title: "Input validation with Zod",
      level: "intermediate",
      minutes: 11,
      summary:
        "tRPC does not trust the client. .input(zodSchema) validates and types inputs at runtime on the server.",
      explanation: [
        "Client types come from the same Zod schema via z.infer. If you change the schema, both runtime validation and TypeScript update together—classic interview win over hand-written DTOs.",
        "Invalid input becomes a BAD_REQUEST with a structured error before your handler runs. You can use .output(zodSchema) too when you want to guarantee response shape.",
        "Prefer small composable schemas: paginationSchema, idSchema, emailSchema. Reuse across procedures to avoid drift.",
      ],
      analogy: {
        title: "Bouncer with a checklist",
        body: "The procedure is the club. Zod is the bouncer checking ID format at the door. Wrong format never reaches the dance floor (your handler).",
      },
      example:
        "z.object({ email: z.string().email(), age: z.number().int().min(18) }) for signup input.",
      code: `import { z } from "zod";

const signupInput = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const authRouter = t.router({
  signup: t.procedure.input(signupInput).mutation(async ({ input }) => {
    // input is typed: { email: string; password: string }
    return { ok: true as const };
  }),
});`,
      pitfalls: [
        "Validating only on the client is not security—always .input on the server.",
        "z.any() or loose schemas defeat the purpose; tighten gradually when migrating.",
        "Superjson or custom transformers do not remove the need for input validation.",
      ],
      interviewTip:
        "Mention dual role: Zod gives runtime safety at the boundary and static types for the client—one schema, two jobs.",
      keyTerms: [
        { term: "z.infer", meaning: "TypeScript type extracted from a Zod schema." },
        { term: "BAD_REQUEST", meaning: "Default tRPC code when input validation fails." },
        { term: "Output validation", meaning: "Optional .output(schema) to assert response shape." },
        { term: "Boundary validation", meaning: "Checking untrusted client data at the procedure edge." },
      ],
    },
    {
      slug: "context-and-middleware",
      title: "Context, middleware, and auth",
      level: "intermediate",
      minutes: 13,
      summary:
        "createContext runs per request and supplies session, db, and user. Middleware can require auth before procedures run.",
      explanation: [
        "Context is built from the incoming request (headers, cookies, Next.js fetch Request). Typical fields: prisma/db, session, userId, ip. Handlers receive { ctx, input }.",
        "t.middleware lets you chain rules: log timing, check roles, assert ctx.user is non-null. protectedProcedure = publicProcedure.use(isAuthed) is the idiomatic pattern.",
        "Throw TRPCError with code UNAUTHORIZED or FORBIDDEN—clients map codes to HTTP status. Do not return null user and branch in every handler.",
      ],
      analogy: {
        title: "Lobby pass before the elevator",
        body: "createContext issues the pass (who is this?). Middleware checks the pass at the elevator bank. Individual procedures only run once you are cleared for that floor.",
      },
      example:
        "if (!ctx.session?.user) throw new TRPCError({ code: 'UNAUTHORIZED' }); in middleware.",
      code: `import { initTRPC, TRPCError } from "@trpc/server";

type Context = { userId: string | null };

const t = initTRPC.context<Context>().create();

const isAuthed = t.middleware(({ ctx, next }) => {
  if (!ctx.userId) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }
  return next({ ctx: { userId: ctx.userId } });
});

export const publicProcedure = t.procedure;
export const protectedProcedure = t.procedure.use(isAuthed);`,
      pitfalls: [
        "Heavy work in context for every procedure (N+1 session lookups)—cache per request.",
        "Leaking raw JWT or secrets into client-visible error messages.",
        "Using PUBLIC procedures for admin routes because middleware was forgotten.",
      ],
      interviewTip:
        "Describe protectedProcedure as a reusable gate: context once, middleware enforces, handlers assume user is present.",
      keyTerms: [
        { term: "createContext", meaning: "Per-request factory that builds ctx from headers/cookies." },
        { term: "Middleware", meaning: "Composable wrapper that can short-circuit or enrich context." },
        { term: "TRPCError", meaning: "Typed server error with code, message, and optional cause." },
        { term: "UNAUTHORIZED", meaning: "No or invalid credentials—not logged in." },
      ],
    },
    {
      slug: "client-and-react-query",
      title: "Client setup and React Query integration",
      level: "intermediate",
      minutes: 12,
      summary:
        "@trpc/react-query wraps TanStack Query: queries cache, mutations invalidate, and hooks stay fully typed.",
      explanation: [
        "On the client you create a tRPC client with httpBatchLink (fewer round trips) or httpLink. createTRPCReact<AppRouter>() gives hooks like trpc.post.list.useQuery().",
        "TanStack Query handles staleTime, cache keys, and refetch. useMutation pairs with utils.post.list.invalidate() after create.",
        "SSR/Next.js: prefetch on the server, dehydrate query client, hydrate on the client so the first paint has data without a loading flash.",
      ],
      analogy: {
        title: "Typed remote control for your API",
        body: "The router is the TV channel list. tRPC React hooks are buttons labeled with exact channel names—no guessing URLs or response shapes.",
      },
      example:
        "const { data, isLoading } = trpc.user.me.useQuery(); data is inferred as your User type.",
      code: `// Client provider sketch (App Router)
import { createTRPCReact } from "@trpc/react-query";
import type { AppRouter } from "@/server/routers/_app";

export const trpc = createTRPCReact<AppRouter>();

function PostList() {
  const { data } = trpc.post.list.useQuery();
  const utils = trpc.useUtils();
  const create = trpc.post.create.useMutation({
    onSuccess: () => utils.post.list.invalidate(),
  });
  return null;
}`,
      pitfalls: [
        "Calling useQuery in a loop—use a single procedure that returns a list.",
        "Forgetting to set QueryClientProvider + trpc.Provider nesting order.",
        "Over-invalidating every mutation blows cache—target specific keys.",
      ],
      interviewTip:
        "Say tRPC does not replace React Query; it types the fetch layer while Query owns cache and background refetch.",
      keyTerms: [
        { term: "httpBatchLink", meaning: "Bundles multiple procedure calls into one HTTP request." },
        { term: "useUtils", meaning: "Helper to invalidate or prefetch typed procedure caches." },
        { term: "Dehydrate / hydrate", meaning: "Pass server-fetched query cache to the client on load." },
        { term: "createTRPCReact", meaning: "Factory for typed React hooks bound to AppRouter." },
      ],
    },
    {
      slug: "errors-and-http",
      title: "Errors, status codes, and observability",
      level: "intermediate",
      minutes: 10,
      summary:
        "TRPCError codes map to HTTP responses. Good errors are typed, logged server-side, and safe to show users.",
      explanation: [
        "Common codes: BAD_REQUEST (validation), UNAUTHORIZED (no session), FORBIDDEN (logged in but not allowed), NOT_FOUND, CONFLICT, INTERNAL_SERVER_ERROR.",
        "onError on the HTTP handler logs stack traces server-side while sending a sanitized message to the client. Link PII only in logs, not in error.data shown in UI.",
        "Zod errors are flattened into the default error shape so forms can display field errors—mention this when interviewers ask about form UX.",
      ],
      analogy: {
        title: "Exit signs with standard colors",
        body: "Every building uses the same red/green meanings. TRPCError codes are those signs so clients and HTTP intermediaries know what happened without parsing custom strings.",
      },
      example:
        "throw new TRPCError({ code: 'NOT_FOUND', message: 'User not found' }); becomes 404.",
      code: `import { TRPCError } from "@trpc/server";

export async function getUserOrThrow(id: string) {
  const user = await db.user.findUnique({ where: { id } });
  if (!user) {
    throw new TRPCError({
      code: "NOT_FOUND",
      message: "User not found",
    });
  }
  return user;
}`,
      pitfalls: [
        "Throwing generic Error instead of TRPCError—clients get opaque 500s.",
        "Returning sensitive DB errors to the client in cause or message.",
        "Using INTERNAL_SERVER_ERROR for business rule violations—prefer CONFLICT or FORBIDDEN.",
      ],
      interviewTip:
        "Name three codes you use in production: UNAUTHORIZED, BAD_REQUEST, NOT_FOUND—and what HTTP status each implies.",
      keyTerms: [
        { term: "Error code", meaning: "tRPC enum that drives HTTP status and client handling." },
        { term: "onError", meaning: "HTTP adapter hook for logging and metrics." },
        { term: "flatten", meaning: "Zod validation errors shaped for form fields." },
        { term: "Sanitized message", meaning: "User-safe error text without stack or secrets." },
      ],
    },
    {
      slug: "trpc-nextjs-and-deployment",
      title: "tRPC with Next.js and deployment notes",
      level: "advanced",
      minutes: 13,
      summary:
        "App Router uses fetch Request in createContext and a route handler at /api/trpc. Edge vs Node affects which DB drivers work.",
      explanation: [
        "Pattern: app/api/trpc/[trpc]/route.ts exports GET/POST handlers via fetchRequestHandler. Same appRouter serves the React app and external clients if needed.",
        "Server Components can call createCaller(appRouter)(ctx) directly—no HTTP hop inside the same process. Use that for server-only pages; use hooks in client components.",
        "Deploy on Vercel/serverless: watch cold starts, connection pooling (Prisma Accelerate, PgBouncer), and that WebSocket subscriptions may need a separate server.",
      ],
      analogy: {
        title: "Same kitchen, two service windows",
        body: "HTTP route is the takeout window for the browser client. createCaller is the staff entrance straight into the kitchen—same recipes, no packaging.",
      },
      example:
        "const caller = appRouter.createCaller(await createContext(req)); const posts = await caller.post.list();",
      code: `// app/api/trpc/[trpc]/route.ts (sketch)
import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import { appRouter } from "@/server/routers/_app";
import { createContext } from "@/server/context";

const handler = (req: Request) =>
  fetchRequestHandler({
    endpoint: "/api/trpc",
    req,
    router: appRouter,
    createContext: () => createContext(req),
  });

export { handler as GET, handler as POST };`,
      pitfalls: [
        "Importing server-only modules into client components—bundle leaks and build failures.",
        "Long-running mutations without timeouts on serverless.",
        "Assuming Edge runtime can open raw TCP to Postgres without a pooler.",
      ],
      interviewTip:
        "Contrast HTTP hooks for the browser vs createCaller for RSC—shows you understand full-stack Next, not just tRPC slogans.",
      keyTerms: [
        { term: "fetchRequestHandler", meaning: "Adapter wiring tRPC to Web fetch Request/Response." },
        { term: "createCaller", meaning: "Server-side typed invoker without HTTP." },
        { term: "Route handler", meaning: "Next.js App Router API entry for GET/POST." },
        { term: "Connection pooling", meaning: "Reuse DB connections under serverless concurrency." },
      ],
    },
    {
      slug: "trpc-vs-rest-graphql",
      title: "tRPC vs REST vs GraphQL (interview comparison)",
      level: "intermediate",
      minutes: 11,
      summary:
        "Pick by client types, API audience, and team skills—not hype. tRPC wins internal TS; REST/OpenAPI wins public APIs; GraphQL wins flexible product graphs.",
      explanation: [
        "REST + OpenAPI: great for public APIs, many languages, HTTP caching conventions. Cost: codegen or drift between spec and implementation.",
        "GraphQL: clients request shaped graphs; strong for mobile and varied views. Cost: schema, resolvers, N+1, complexity limits, operational overhead.",
        "tRPC: maximal TS ergonomics in monorepos; weakest when consumers are not TypeScript or need long-lived public contracts.",
      ],
      analogy: {
        title: "Three kinds of restaurant menus",
        body: "REST is a fixed menu everyone pictures. GraphQL is build-your-own plate from ingredients. tRPC is a chefs-only tasting menu in the same kitchen language—perfect for staff, confusing for random walk-ins.",
      },
      example:
        "Mobile app + third-party devs → REST/GraphQL. Next monorepo product → tRPC is a strong pitch.",
      code: `// Interview answer — no code required; tradeoffs table in speech:
// REST: cacheable URLs, universal
// GraphQL: one endpoint, client-driven fields
// tRPC: shared TS types, best in monorepo`,
      pitfalls: [
        "Claiming tRPC removes the need for rate limiting or auth.",
        "Saying GraphQL always fixes over-fetching—bad resolvers still over-fetch.",
        "Using tRPC for a partner API they will call from Java or Go.",
      ],
      interviewTip:
        "Answer in one sentence each for REST, GraphQL, tRPC, then state your rule: audience and language determine the choice.",
      keyTerms: [
        { term: "OpenAPI", meaning: "Language-neutral HTTP contract often used with REST." },
        { term: "Over-fetching", meaning: "Getting more fields than the view needs." },
        { term: "Public API", meaning: "Consumed by external teams or unknown clients." },
        { term: "Monorepo", meaning: "Client and server code in one repository sharing types." },
      ],
    },
  ],
};