import type { SectionDefinition } from "@/lib/types";

export const backendDatabaseSqlSection: SectionDefinition = {
  slug: "backend-database-sql",
  title: "Backend, Database & SQL",
  kicker: "APIs, data, and queries",
  blurb:
    "HTTP and auth, caching and queues, relational theory, and the SQL you must write cold—compressed for a last-minute full-stack revision pass.",
  color: "#0d9488",
  accent: "#fffdf6",
  topics: [
    {
      slug: "http-rest-apis",
      title: "HTTP & REST APIs",
      level: "basic",
      minutes: 14,
      summary:
        "REST maps resources to URLs and uses HTTP verbs and status codes. Know idempotency, pagination, versioning, and how to name resources for interviews and code reviews.",
      explanation: [
        "HTTP methods: GET (read, safe, cacheable), POST (create or non-idempotent actions), PUT (replace entire resource—idempotent), PATCH (partial update), DELETE (remove—idempotent). Safe methods must not change server state; idempotent methods can be retried without double effect.",
        "Status codes interviewers expect: 200 OK, 201 Created (+ Location), 204 No Content, 400 Bad Request (client mistake), 401 Unauthorized (not authenticated), 403 Forbidden (authenticated but not allowed), 404 Not Found, 409 Conflict, 422 Unprocessable, 429 Too Many Requests, 500 Internal Server Error, 502/503 gateway/upstream issues. Use the most precise code, not always 200 with an error body.",
        "Resource naming: nouns not verbs (/users not /getUsers), plural collections (/users/42/posts), nested for ownership when it is stable. Pagination: cursor-based scales better than large OFFSET; include limit and next cursor. Versioning: /v1/... or Accept header—pick one and document breaking changes.",
        "REST is a style, not a standard. HATEOAS is rarely full-blown in practice; focus on predictable JSON, consistent errors, and OpenAPI or contract tests for public APIs.",
      ],
      analogy: {
        title: "A library catalog",
        body: "GET is looking up a book. POST is ordering a new copy. PUT is replacing the whole record. PATCH is fixing the typo on one field. DELETE removes the card from the catalog.",
      },
      example:
        "PATCH /users/42 with { \"name\": \"Ada\" } returns 200 and the updated user; repeating the same PATCH is idempotent for that field.",
      code: `// Idempotent PUT vs partial PATCH
// PUT /users/42  → replace entire user document
// PATCH /users/42 → { "email": "a@b.com" }

// Pagination (cursor)
// GET /posts?limit=20&cursor=eyJpZCI6MTIzfQ

// Error shape (consistent)
// { "error": { "code": "VALIDATION", "message": "...", "fields": [...] } }`,
      pitfalls: [
        "Using GET for mutations—breaks caching and crawlers.",
        "200 OK with { success: false }—prefer real HTTP error codes.",
        "Deep nesting (/users/1/posts/2/comments/3/votes) that mirrors DB tables too literally.",
      ],
      interviewTip:
        "State idempotency for PUT/DELETE and why POST payment or 'place order' is not idempotent without idempotency keys.",
      keyTerms: [
        { term: "Idempotent", meaning: "Repeating the request has the same effect as doing it once." },
        { term: "Safe (HTTP)", meaning: "Method that must not change server state (GET, HEAD, OPTIONS)." },
        { term: "Resource", meaning: "A noun-like entity exposed at a URL (collection or item)." },
        { term: "Cursor pagination", meaning: "Next page keyed by last-seen sort key, not page number × offset." },
      ],
    },
    {
      slug: "authn-authz",
      title: "Authentication & authorization",
      level: "intermediate",
      minutes: 15,
      summary:
        "Authentication proves who you are; authorization decides what you can do. Sessions, JWTs, OAuth/OIDC, tokens, RBAC, and password hashing come up in almost every backend round.",
      explanation: [
        "Authentication (authn): credentials → identity. Authorization (authz): identity → permissions. Never confuse 401 (who are you?) with 403 (I know you; you cannot).",
        "Sessions: server stores session id in cookie (HttpOnly, Secure, SameSite). Stateful but easy to revoke. JWT: signed claims in a bearer token; stateless verification but harder to revoke without blocklists or short TTL + refresh dance.",
        "Access tokens: short-lived, sent on API calls. Refresh tokens: long-lived, only for /token/refresh, stored securely, rotatable. OAuth 2.0 delegates access (Google login); OIDC adds identity (id_token with standard claims). You implement the client or resource server—not the full IdP—in most app interviews.",
        "RBAC: roles (admin, editor) map to permissions. ABAC adds attributes (owns this row). Passwords: bcrypt/argon2/scrypt + unique salt—never MD5/SHA1 for passwords. Rate-limit login and use MFA for sensitive apps.",
      ],
      analogy: {
        title: "Nightclub wristband",
        body: "Authn is the ID check at the door. Authz is the VIP stamp that lets you into the lounge. A JWT is a forged-resistant wristband; a session is your name on the guest list inside.",
      },
      example:
        "Middleware reads Authorization: Bearer <jwt>, verifies signature and exp, attaches userId to request context; a separate check ensures userId owns postId before DELETE.",
      code: `// Cookie session (sketch)
// Set-Cookie: sid=...; HttpOnly; Secure; SameSite=Lax

// JWT claims (payload, signed)
// { "sub": "user-42", "exp": 1735000000, "scope": "read:posts" }

// Refresh flow: 401 on expired access → POST /auth/refresh with refresh cookie
// → new access token; rotate refresh on use if stolen-token detection matters`,
      pitfalls: [
        "Storing JWTs in localStorage—XSS can steal them; prefer HttpOnly cookies for sensitive apps.",
        "Long-lived access tokens with no revocation story.",
        "Putting secrets or PII in JWT payload—it is only base64, not encrypted.",
      ],
      interviewTip:
        "Draw the OAuth code flow in 4 boxes: browser → your app → IdP → your app with auth code → token exchange server-side.",
      keyTerms: [
        { term: "OAuth 2.0", meaning: "Framework for delegated authorization (access tokens)." },
        { term: "OIDC", meaning: "Identity layer on OAuth; standardized id_token and userinfo." },
        { term: "RBAC", meaning: "Role-based access control—permissions bundled into roles." },
        { term: "Bearer token", meaning: "Whoever presents the token is treated as the subject." },
      ],
    },
    {
      slug: "caching",
      title: "Caching & Redis",
      level: "intermediate",
      minutes: 12,
      summary:
        "Caching cuts latency and database load. Know cache-aside, TTL, invalidation, and when Redis fits as a shared cache or session store.",
      explanation: [
        "Cache-aside (lazy loading): app checks cache → on miss, read DB → write cache with TTL. App owns consistency logic. Read-through/write-through push that into the cache layer—less common in app code interviews.",
        "TTL (time to live) bounds staleness. Too short → little benefit; too long → wrong data after updates. Invalidate on write (delete keys or bump version in key) when strong consistency for that read path matters.",
        "Redis: in-memory data structure server—strings, hashes, sorted sets, pub/sub. Use for hot keys, rate limiting counters, distributed locks (carefully), session store, leaderboards. Not a durable system of record unless you understand persistence (RDB/AOF) trade-offs.",
        "HTTP caching: Cache-Control, ETag/If-None-Match for GET. CDN caches static assets and cacheable API responses. Stampede: many requests miss at once—use single-flight (one rebuild) or probabilistic early expiration.",
      ],
      analogy: {
        title: "Desk copy of the handbook",
        body: "The database is the official filing room. Redis is the sheet you pinned at your desk—fast until the policy changes and someone must rip it down (invalidation).",
      },
      example:
        "user:42:profile cached 5 minutes; on profile update, DEL user:42:profile before returning 200.",
      code: `async function getUser(id: string) {
  const key = \`user:\${id}\`;
  const hit = await redis.get(key);
  if (hit) return JSON.parse(hit);
  const user = await db.user.findUnique({ where: { id } });
  if (user) await redis.setex(key, 300, JSON.stringify(user));
  return user;
}`,
      pitfalls: [
        "Caching without a key strategy—collisions and unbounded memory.",
        "Cache-aside race: write DB then crash before invalidate → stale until TTL.",
        "Using Redis as primary store for money or orders without durability design.",
      ],
      interviewTip:
        "Say cache-aside + TTL + invalidate-on-write, then mention thundering herd and single-flight if they push on scale.",
      keyTerms: [
        { term: "Cache-aside", meaning: "Application loads and updates cache around the datastore." },
        { term: "TTL", meaning: "Expiry after which an entry is treated as a miss." },
        { term: "Invalidation", meaning: "Removing or versioning keys when source data changes." },
        { term: "Thundering herd", meaning: "Many concurrent cache misses hammering the origin." },
      ],
    },
    {
      slug: "concurrency-async-backends",
      title: "Concurrency, async & the event loop",
      level: "intermediate",
      minutes: 13,
      summary:
        "Node and modern backends are I/O concurrent, not CPU parallel by default. Blocking the event loop, race conditions, and async error handling are frequent talking points.",
      explanation: [
        "Node.js: single-threaded event loop + libuv thread pool for some I/O. async/await schedules continuations; it does not create a new OS thread per request. CPU-heavy work blocks everyone—offload to worker threads or another service.",
        "Blocking vs non-blocking: synchronous file read or long JSON.parse on huge payloads stalls latency. Prefer async APIs, streaming, and pagination.",
        "Race conditions: two requests read balance 100, both write 90 after deducting 10—lost update. Fix with DB transactions, row locks (SELECT ... FOR UPDATE), atomic UPDATE balance = balance - 10 WHERE id = ? AND balance >= 10, or compare-and-swap.",
        "async/await errors: try/catch around await; unhandled rejections crash Node in strict setups. Parallel independent I/O: Promise.all; partial failure handling with Promise.allSettled.",
      ],
      analogy: {
        title: "One barista, many orders",
        body: "The event loop takes orders while the espresso machine (I/O) runs. If one customer makes the barista grind beans by hand for five minutes (CPU block), the whole line stops.",
      },
      example:
        "Two concurrent checkouts on the last inventory item—only one transaction should commit if stock is enforced in SQL with a constraint or atomic decrement.",
      code: `// Parallel fetches
const [user, posts] = await Promise.all([
  db.user.findUnique({ where: { id } }),
  db.post.findMany({ where: { authorId: id } }),
]);

// Atomic stock (SQL)
// UPDATE products SET stock = stock - 1
// WHERE id = $1 AND stock > 0 RETURNING *;`,
      pitfalls: [
        "await inside a for-loop serially when Promise.all would work—slow.",
        "Shared mutable state across requests without locks or DB enforcement.",
        "Ignoring backpressure on streams—memory spikes.",
      ],
      interviewTip:
        "For Node: 'I/O concurrent via event loop; I use workers or queues for CPU-heavy jobs.' Connect to connection pooling for DB.",
      keyTerms: [
        { term: "Event loop", meaning: "Schedules callbacks and microtasks on a single thread." },
        { term: "Race condition", meaning: "Outcome depends on interleaving of concurrent operations." },
        { term: "Non-blocking I/O", meaning: "Thread continues while I/O completes via completion handlers." },
        { term: "Connection pool", meaning: "Reuse DB connections instead of opening per request." },
      ],
    },
    {
      slug: "security-basics",
      title: "Security basics & OWASP awareness",
      level: "intermediate",
      minutes: 14,
      summary:
        "SQL injection, XSS, CSRF, rate limiting, and input validation—know causes and fixes without reciting every OWASP page.",
      explanation: [
        "SQL injection: attacker merges input into query. Fix with parameterized queries / prepared statements—never string-concat SQL. ORMs help but raw SQL and dynamic ORDER BY still need allowlists.",
        "XSS: attacker runs script in another user's browser. Stored XSS in comments; reflected in search q=. Fix: escape output contextually, CSP headers, sanitize rich text with a library. Prefer frameworks that escape by default.",
        "CSRF: browser sends cookies automatically; evil site triggers state-changing POST. Fix: SameSite cookies, CSRF tokens for cookie-session apps, or Same-Origin + custom headers for APIs.",
        "Rate limiting: token bucket or sliding window per IP/user/API key. Input validation: schema at boundary (Zod, JSON Schema)—whitelist types, lengths, enums. Least privilege for DB users and cloud IAM. Log security events; never return stack traces to clients.",
      ],
      analogy: {
        title: "Bouncer + metal detector",
        body: "Validation checks the guest list at the door. Parameterized SQL is a sealed conveyor—no one slips instructions inside the package.",
      },
      example:
        "Login endpoint capped at 10 attempts/minute per IP; passwords checked with constant-time compare; errors say 'invalid credentials' not 'user not found'.",
      code: `// Parameterized (safe)
await db.query("SELECT * FROM users WHERE email = $1", [email]);

// Dangerous (never)
// \`SELECT * FROM users WHERE email = '\${email}'\`

// CSP header example
// Content-Security-Policy: default-src 'self'; script-src 'self'`,
      pitfalls: [
        "Validating only on the client—attackers bypass the UI.",
        "Allowlisting missing on dynamic sort/filter column names.",
        "Secrets in repos, client bundles, or error JSON.",
      ],
      interviewTip:
        "Pair each vulnerability with prevention + detection: injection → params + WAF; XSS → escape + CSP; CSRF → SameSite + token.",
      keyTerms: [
        { term: "SQL injection", meaning: "Untrusted input alters SQL execution." },
        { term: "XSS", meaning: "Cross-site scripting—injected script runs in victim browser." },
        { term: "CSRF", meaning: "Forged cross-site request using victim's session cookies." },
        { term: "Rate limiting", meaning: "Throttling request volume to protect abuse and cost." },
      ],
    },
    {
      slug: "error-handling-logging",
      title: "Error handling & structured logging",
      level: "basic",
      minutes: 10,
      summary:
        "Return stable API errors, log rich context server-side, and never leak stacks or secrets to clients.",
      explanation: [
        "Operational errors: expected (validation, not found)—return 4xx with clear code/message. Programmer errors: bugs—log fully, return generic 500. In Node, central error middleware catches thrown errors from routes.",
        "Error response shape: machine-readable code, human message, optional field errors; same envelope everywhere. Correlation/request id in header and logs ties user report to traces.",
        "Structured logging: JSON lines with level, msg, requestId, userId, durationMs—not console.log strings only. Levels: error, warn, info, debug. Ship to aggregator (Datadog, ELK) with retention and alerts on error rate SLOs.",
        "Never log passwords, tokens, or full PAN. Redact PII per policy. Distributed tracing (OpenTelemetry) links HTTP → DB → queue spans.",
      ],
      analogy: {
        title: "Receipt vs kitchen ticket",
        body: "The customer gets a short receipt (public error). The kitchen keeps the full ticket with stack and oven temp (logs)—not handed across the counter.",
      },
      example:
        "404 { error: { code: 'NOT_FOUND', message: 'Post not found' } }; server logs include route, postId, and requestId.",
      code: `// Express-style middleware
app.use((err, req, res, next) => {
  logger.error({ err, requestId: req.id, path: req.path });
  const status = err.status ?? 500;
  res.status(status).json({
    error: {
      code: err.code ?? "INTERNAL",
      message: status < 500 ? err.message : "Something went wrong",
    },
  });
});`,
      pitfalls: [
        "Catching errors and swallowing them—silent failures.",
        "Different error JSON per route—clients cannot parse consistently.",
        "Logging entire req.body including passwords on failed login.",
      ],
      interviewTip:
        "Mention correlation IDs and that logs are for operators; API errors are a contract for clients.",
      keyTerms: [
        { term: "Correlation ID", meaning: "Unique id propagated across services for one user action." },
        { term: "Structured logging", meaning: "Key-value or JSON logs for querying, not prose only." },
        { term: "Operational error", meaning: "Expected failure you handle and return to the client." },
        { term: "SLO", meaning: "Service level objective—target reliability/latency you measure." },
      ],
    },
    {
      slug: "message-queues-jobs",
      title: "Message queues & background jobs",
      level: "advanced",
      minutes: 12,
      summary:
        "Queues decouple producers and consumers, absorb spikes, and run slow work async. Know retries, dead-letter queues, and idempotent consumers.",
      explanation: [
        "Use when work is slow (email, PDF, webhooks), bursty, or must retry without blocking HTTP. Kafka: log-style, high throughput, replay. RabbitMQ: flexible routing. SQS: managed, at-least-once. Pick based on ordering, ops budget, and replay needs.",
        "At-least-once delivery means duplicates possible—consumers must be idempotent (idempotency key in DB unique index, or upsert by event id). At-most-once sacrifices delivery; exactly-once end-to-end is hard—usually idempotent + dedupe.",
        "Retries with exponential backoff and max attempts; poison messages go to dead-letter queue (DLQ) for inspection. Visibility timeout (SQS) or ack/nack (Rabbit) controls redelivery.",
        "Outbox pattern: write business row + outbox row in one DB transaction; separate publisher reads outbox → queue—avoids dual-write inconsistency.",
      ],
      analogy: {
        title: "Ticket window",
        body: "HTTP hands the customer a ticket number immediately. The kitchen (worker) processes tickets in order when it can, retries burnt toast, and quarantines hopeless orders in the DLQ.",
      },
      example:
        "Order paid → enqueue 'fulfillment' job with orderId; worker checks processed_events table before shipping.",
      code: `// Idempotent consumer sketch
async function handleMessage(msg: { orderId: string; eventId: string }) {
  const inserted = await db.processedEvent.createMany({
    data: { eventId: msg.eventId },
    skipDuplicates: true,
  });
  if (inserted.count === 0) return; // already handled
  await fulfillOrder(msg.orderId);
}`,
      pitfalls: [
        "Long synchronous work in HTTP handlers—timeouts and angry users.",
        "Infinite retries on bad payload—fill DLQ and alert.",
        "Assuming exactly-once without dedupe keys.",
      ],
      interviewTip:
        "Say at-least-once + idempotent handler + DLQ; mention outbox if they ask how DB and queue stay consistent.",
      keyTerms: [
        { term: "Dead-letter queue", meaning: "Queue for messages that failed processing after retries." },
        { term: "Idempotent consumer", meaning: "Processing the same message twice is safe." },
        { term: "Outbox pattern", meaning: "Transactional DB write plus async publish via outbox table." },
        { term: "Backpressure", meaning: "Slowing producers when consumers fall behind." },
      ],
    },
    {
      slug: "architecture-patterns",
      title: "Architecture patterns",
      level: "intermediate",
      minutes: 12,
      summary:
        "Layered apps, MVC, monolith vs microservices—trade-offs for velocity, boundaries, and operational cost.",
      explanation: [
        "Layered: presentation → service/use-case → repository/data. Dependencies point inward; domain logic does not import HTTP frameworks. Easier testing of core rules.",
        "MVC: controller handles HTTP, model is data + rules, view is UI (thin in SPAs—API + React). In backend interviews MVC often means separating routing from business logic.",
        "Monolith: one deployable unit—simple local dev, transactions across modules, until team and scale hurt. Modular monolith: clear package boundaries before splitting services.",
        "Microservices: independent deploys, isolated failure domains, polyglot—cost is network latency, distributed transactions, observability, and API versioning. Split on bounded contexts (billing vs catalog), not every entity table.",
      ],
      analogy: {
        title: "One building vs campus",
        body: "Monolith is departments in one building—easy hallway conversations. Microservices are separate buildings—you need buses (network) and mail (events) between them.",
      },
      example:
        "Start monolith with modules/order and modules/inventory; extract inventory service when team or scale demands separate SLOs.",
      code: `// Layered (folder mental model)
// routes/orders.ts     → HTTP, validation
// services/orders.ts   → business rules, transactions
// repos/orders.ts      → SQL/ORM

// Bad: SQL strings inside React route handlers`,
      pitfalls: [
        "Microservices day one—YAML fatigue without users.",
        "Distributed monolith: services share DB—no real boundaries.",
        "Skipping interfaces between layers—everything imports everything.",
      ],
      interviewTip:
        "Default to modular monolith; microservices when organizational scale or different scaling profiles force it.",
      keyTerms: [
        { term: "Bounded context", meaning: "DDD boundary where a domain model is consistent." },
        { term: "Modular monolith", meaning: "Single deploy with strict internal module boundaries." },
        { term: "Repository layer", meaning: "Abstraction over persistence; SQL lives here." },
        { term: "Use case / service layer", meaning: "Orchestrates domain rules and transactions." },
      ],
    },
    {
      slug: "scalability-basics",
      title: "Scalability basics",
      level: "intermediate",
      minutes: 11,
      summary:
        "Horizontal scaling, load balancing, and connection pooling—the vocabulary for 'how would this handle 10× traffic?'",
      explanation: [
        "Vertical scale: bigger machine—simple until limits and blast radius. Horizontal scale: more instances behind a load balancer—requires stateless app servers or sticky sessions only where needed.",
        "Load balancer: round-robin, least connections, health checks, TLS termination. Layer 7 can route /api to one pool and static to CDN.",
        "Stateless APIs: session in Redis, files in S3, no local disk assumptions—any instance can serve. WebSockets may need sticky sessions or shared pub/sub backplane.",
        "Connection pooling: DB has max connections; pools reuse TCP to Postgres/MySQL. Pool size ≈ modest multiple of CPU per instance—not one connection per concurrent request. Read replicas scale reads; writes still hit primary.",
      ],
      analogy: {
        title: "More cashiers, one ledger",
        body: "Adding servers is opening more checkout lanes. The database is the central ledger—every lane connects through a limited number of hoses (pool), not infinite spigots.",
      },
      example:
        "Three Node instances behind ALB; each pool size 10 to Postgres (30 total)—watch DB max_connections.",
      code: `// Health check endpoint for LB
// GET /health → 200 { status: "ok", db: "up" }

// pg pool (concept)
// new Pool({ max: 10, connectionTimeoutMillis: 5000 })`,
      pitfalls: [
        "Server-side in-memory sessions without sticky LB—users bounce instances.",
        "Oversized pools exhausting database connections.",
        "Caching ignored before sharding prematurely.",
      ],
      interviewTip:
        "Flow: CDN/cache → LB → stateless app → pool → primary DB; add replicas and queues before micro-sharding.",
      keyTerms: [
        { term: "Horizontal scaling", meaning: "Adding more machines/instances." },
        { term: "Load balancer", meaning: "Distributes traffic across healthy backends." },
        { term: "Stateless", meaning: "No required local memory between requests on an instance." },
        { term: "Read replica", meaning: "Copy of primary DB serving read-only queries." },
      ],
    },
    {
      slug: "relational-vs-nosql",
      title: "Relational vs NoSQL",
      level: "basic",
      minutes: 11,
      summary:
        "SQL shines for ACID, joins, and fixed relationships. NoSQL trades flexibility or partition scale for different consistency models—choose from access patterns, not hype.",
      explanation: [
        "Relational (Postgres, MySQL): tables, schemas, SQL, joins, transactions. Strong fit for money, inventory, accounts—data where integrity matters and queries cross entities.",
        "Document (MongoDB): JSON documents, flexible schema, embed vs reference. Good for catalogs with heterogeneous fields; watch unbounded document growth and join-like aggregations.",
        "Key-value (Redis, DynamoDB as KV): O(1) lookups by key. Wide-column (Cassandra, HBase): write-heavy, partition by key. Graph (Neo4j): traversals and relationships first-class.",
        "Polyglot persistence is normal: Postgres as source of truth + Elasticsearch for search + Redis for cache. Avoid two sources of truth without sync strategy.",
      ],
      analogy: {
        title: "Spreadsheet vs shoebox of notes",
        body: "SQL is a linked spreadsheet with rules. NoSQL shoeboxes are fast to chuck notes in—but relating two shoeboxes is your problem.",
      },
      example:
        "E-commerce orders in Postgres; product search index in OpenSearch fed by change events.",
      code: `// Relational: order + line items (FK)
// orders(id, user_id, total)
// order_items(order_id, product_id, qty, price)

// Document embed (when 1:few and read together)
// { "_id": "order1", "items": [{ "sku": "A", "qty": 2 }] }`,
      pitfalls: [
        "Mongo because 'schemaless' then discovering you need transactions across collections.",
        "Graph DB for simple CRUD tabular data.",
        "NoSQL to avoid learning SQL—joins move into application code.",
      ],
      interviewTip:
        "Answer with access patterns: 'I need ACID checkout → SQL; I need session cache → Redis.'",
      keyTerms: [
        { term: "ACID", meaning: "Atomicity, consistency, isolation, durability—relational forte." },
        { term: "Document store", meaning: "DB storing JSON-like documents keyed by id." },
        { term: "Access pattern", meaning: "How the app reads/writes data drives schema choice." },
        { term: "Polyglot persistence", meaning: "Multiple DB technologies for different jobs." },
      ],
    },
    {
      slug: "acid-properties",
      title: "ACID properties",
      level: "basic",
      minutes: 10,
      summary:
        "Atomicity, consistency, isolation, durability—four guarantees transactions provide. Interviewers want examples, not only definitions.",
      explanation: [
        "Atomicity: the whole transaction succeeds or the whole thing rolls back—transfer debit + credit together, never one without the other.",
        "Consistency: transaction moves DB from one valid state to another—constraints (FK, check, unique) hold after commit. (Also used loosely for 'business invariants'.)",
        "Isolation: concurrent transactions behave as if serialized to some order—degree controlled by isolation level (see dedicated topic).",
        "Durability: committed data survives crash—WAL/redo logs, fsync policies, replication lag caveats for 'durability' across nodes.",
      ],
      analogy: {
        title: "Bank transfer envelope",
        body: "Both signatures must be inside before the envelope is mailed. Tear it open midway and everything goes back on the desk (rollback).",
      },
      example:
        "BEGIN; UPDATE accounts SET balance = balance - 100 WHERE id = 1; UPDATE accounts SET balance = balance + 100 WHERE id = 2; COMMIT;",
      code: `BEGIN;
UPDATE accounts SET balance = balance - 50 WHERE id = 'a' AND balance >= 50;
UPDATE accounts SET balance = balance + 50 WHERE id = 'b';
-- constraint: balances >= 0
COMMIT;`,
      pitfalls: [
        "Thinking autocommit single statements are a 'transaction' for multi-step invariants.",
        "Ignoring replication lag when reading from replicas for 'just committed' data.",
        "Distributed ACID (2PC) without understanding latency and failure modes.",
      ],
      interviewTip:
        "Give the money transfer example, then pivot to isolation levels if they want depth.",
      keyTerms: [
        { term: "Atomicity", meaning: "All operations in a transaction commit or none do." },
        { term: "Isolation", meaning: "Concurrency control among simultaneous transactions." },
        { term: "Durability", meaning: "Committed data persists after failure." },
        { term: "WAL", meaning: "Write-ahead log—durability via logging before apply." },
      ],
    },
    {
      slug: "normalization",
      title: "Normalization & denormalization",
      level: "intermediate",
      minutes: 11,
      summary:
        "1NF, 2NF, 3NF reduce redundancy and update anomalies. Denormalize deliberately for read performance when you can afford redundant writes.",
      explanation: [
        "1NF: atomic columns, no repeating groups—no 'phone1, phone2' columns; use a phones table. Each cell one value.",
        "2NF: 1NF + no partial dependency on composite key—non-key fields depend on whole primary key (line item price depends on order_id+product_id, not product_id alone).",
        "3NF: 2NF + no transitive dependency—columns depend only on key, not on other non-key columns (store city in users because zip → city is transitive).",
        "Denormalize: duplicate counts (post.comment_count), materialized views, summary tables—update via triggers, jobs, or app logic. Trade write complexity and consistency for faster reads.",
      ],
      analogy: {
        title: "One address book",
        body: "Normalized: change someone's phone in one row. Denormalized: you copied their phone on every invitation—faster to read the invite, painful when they change numbers.",
      },
      example:
        "users, posts, comments in 3NF; add posts.comment_count updated on insert/delete for feed queries.",
      code: `-- 3NF sketch
-- users(id, name)
-- posts(id, user_id, title, body)
-- comments(id, post_id, user_id, body)

-- Denormalized cache column
-- ALTER TABLE posts ADD COLUMN comment_count INT DEFAULT 0;`,
      pitfalls: [
        "Over-normalizing for read-heavy dashboards—N+1 or huge joins.",
        "Denormalized counts drifting under concurrent updates without transactions.",
        "EAV anti-pattern (entity-attribute-value) replacing real columns without reason.",
      ],
      interviewTip:
        "Normalize for writes/integrity; denormalize with a named reason (feed latency, analytics).",
      keyTerms: [
        { term: "1NF", meaning: "Atomic values; no repeating column groups." },
        { term: "3NF", meaning: "No non-key attribute depends on another non-key attribute." },
        { term: "Update anomaly", meaning: "Redundant data causes inconsistent updates." },
        { term: "Denormalization", meaning: "Controlled redundancy to speed reads." },
      ],
    },
    {
      slug: "indexing",
      title: "Indexing",
      level: "intermediate",
      minutes: 12,
      summary:
        "B-tree indexes speed lookups and range scans; composite and covering indexes match query patterns. Indexes cost write amplification and storage.",
      explanation: [
        "Default B-tree (Postgres/InnoDB): good for =, <, >, BETWEEN, LIKE 'prefix%'. Not for leading-wildcard LIKE '%foo' or arbitrary function unless expression index.",
        "Composite index (a, b): leftmost prefix rule—index helps WHERE a = ? and WHERE a = ? AND b = ?; rarely helps b alone. Order columns by selectivity and query patterns.",
        "Covering index: includes all columns needed so query is index-only scan—no heap lookup. PK/clustered index defines row order in InnoDB clustered case.",
        "Costs: INSERT/UPDATE/DELETE maintain indexes; too many indexes slow writes. EXPLAIN shows index scan vs sequential scan. Partial indexes (WHERE active = true) shrink size for filtered queries.",
      ],
      analogy: {
        title: "Book index at the back",
        body: "Finding a topic via the index is fast; every edition revision updates every index entry—more indexes, more editorial work on each print.",
      },
      example:
        "INDEX on users(email) for login; composite INDEX orders(user_id, created_at DESC) for 'my recent orders'.",
      code: `CREATE INDEX idx_orders_user_created
  ON orders (user_id, created_at DESC);

-- Query that uses leftmost prefix
-- SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC LIMIT 20;`,
      pitfalls: [
        "Indexing every column—write pain, planner confusion.",
        "Composite index with wrong column order vs actual WHERE.",
        "Assuming OR across columns uses one composite index well—often separate or BitmapOr.",
      ],
      interviewTip:
        "Say 'match indexes to WHERE and ORDER BY; verify with EXPLAIN; drop unused indexes.'",
      keyTerms: [
        { term: "B-tree index", meaning: "Balanced tree for equality and range lookups." },
        { term: "Composite index", meaning: "Index on multiple columns; order matters." },
        { term: "Covering index", meaning: "Index contains all columns the query needs." },
        { term: "Sequential scan", meaning: "Full table read—OK for small tables, bad at scale." },
      ],
    },
    {
      slug: "isolation-levels",
      title: "Transactions & isolation levels",
      level: "advanced",
      minutes: 14,
      summary:
        "Read Committed, Repeatable Read, Serializable—and anomalies dirty read, non-repeatable read, phantom read.",
      explanation: [
        "Read Uncommitted: can see uncommitted (dirty) data—rare in practice. Read Committed: each statement sees latest committed rows—default in Postgres; non-repeatable reads possible.",
        "Repeatable Read: same transaction sees same snapshot for reads—MySQL InnoDB default; phantoms possible in some engines. Serializable: strongest—acts like serial execution; more locking/retries.",
        "Dirty read: see another txn's uncommitted write. Non-repeatable read: read row twice, value changed after someone committed. Phantom read: same range query returns new rows after insert commit.",
        "MVCC (multi-version concurrency control): readers don't block writers; snapshots via row versions. Serialization failures → retry transaction in app. Use explicit transactions for multi-step invariants.",
      ],
      analogy: {
        title: "Photo vs live window",
        body: "Repeatable read is a photo frozen at transaction start. Read committed is looking out the window again each time you ask—street may have changed.",
      },
      example:
        "Inventory hold: SERIALIZABLE or SELECT FOR UPDATE on product row during checkout window.",
      code: `SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;
BEGIN;
SELECT balance FROM accounts WHERE id = 1; -- 100
-- another txn commits change
SELECT balance FROM accounts WHERE id = 1; -- still 100 (RR snapshot)
COMMIT;`,
      pitfalls: [
        "Long transactions under SERIALIZABLE—deadlocks and retries.",
        "Autocommit reads assuming consistency across multiple SELECTs.",
        "Mixing isolation levels without knowing ORM defaults.",
      ],
      interviewTip:
        "Name the three anomalies and which level prevents each; mention MVCC in Postgres.",
      keyTerms: [
        { term: "MVCC", meaning: "Readers see snapshots; writers create new row versions." },
        { term: "Phantom read", meaning: "New rows appear in repeated range query." },
        { term: "Non-repeatable read", meaning: "Same row reads different values in one txn." },
        { term: "SELECT FOR UPDATE", meaning: "Row lock for update—pessimistic concurrency." },
      ],
    },
    {
      slug: "query-optimization",
      title: "Query optimization & N+1",
      level: "intermediate",
      minutes: 12,
      summary:
        "Read EXPLAIN plans, kill N+1 queries, avoid full table scans on hot paths.",
      explanation: [
        "EXPLAIN (ANALYZE, BUFFERS): shows plan nodes—Seq Scan, Index Scan, Nested Loop, Hash Join, cost estimates vs actual rows. Bad cardinality estimates → wrong join order; UPDATE STATISTICS.",
        "N+1: load 100 posts then 100 queries for authors—fix with JOIN, IN (...), or ORM include/join. DataLoader batches IDs in app layer.",
        "Avoid SELECT * in hot paths; fetch needed columns. Pagination with OFFSET on huge tables is slow—keyset pagination on indexed column.",
        "Full table scan: OK when most rows needed or table tiny; bad on millions of rows without filter index. Functions on indexed column prevent index use unless expression index.",
      ],
      analogy: {
        title: "One trip to the warehouse",
        body: "N+1 is sending a clerk per item. A join or IN list is one pallet pickup with a manifest.",
      },
      example:
        "Prisma: findMany({ include: { author: true } }) instead of loop with findUnique per post.",
      code: `-- N+1 (bad): SELECT * FROM posts;
-- then per row: SELECT * FROM users WHERE id = ?

-- Fixed
SELECT p.*, u.name
FROM posts p
JOIN users u ON u.id = p.author_id
WHERE p.published = true
LIMIT 20;`,
      pitfalls: [
        "Caching a slow query without fixing the plan.",
        "ORM lazy loading in loops in GraphQL resolvers—classic N+1.",
        "Missing index on foreign key used in JOIN/WHERE.",
      ],
      interviewTip:
        "Tell a story: spotted N+1 in logs → added join → 200 queries to 1; verified with EXPLAIN ANALYZE.",
      keyTerms: [
        { term: "N+1 query problem", meaning: "One query for list plus N queries for related rows." },
        { term: "EXPLAIN", meaning: "Shows how the planner executes a SQL statement." },
        { term: "Keyset pagination", meaning: "Page using last row's sort key, not OFFSET." },
        { term: "Cardinality estimate", meaning: "Planner's guess of row counts—drives plan choice." },
      ],
    },
    {
      slug: "replication-sharding",
      title: "Replication & sharding",
      level: "advanced",
      minutes: 12,
      summary:
        "Read replicas scale reads; replication lag bites 'read your writes'. Sharding partitions data across nodes—last resort with clear shard keys.",
      explanation: [
        "Primary-replica: async replication—replicas serve read-only traffic; lag means stale reads. Sync replication stronger but slower. Use replicas for analytics, not immediate post-checkout balance unless routed to primary.",
        "Failover: promote replica; connection strings and DNS matter. Split-brain risk without quorum (etcd, Pacemaker, managed RDS failover).",
        "Sharding: horizontal split—user_id % 4, or range, or geo. Cross-shard joins are painful; shard key must match dominant query path. Resharding is operational hell—plan headroom.",
        "Alternatives before sharding: bigger machine, read replicas, cache, archive cold data, CQRS read models.",
      ],
      analogy: {
        title: "Branch libraries",
        body: "Replicas are photocopies of the catalog—usually current enough. Sharding is splitting collections by city—no single building holds every book.",
      },
      example:
        "Write orders to primary; reporting dashboard reads replica with 'data may lag 30s' banner.",
      code: `-- App routing (concept)
// if (readOnly && tolerateLag) pool.replica.query(...)
// else pool.primary.query(...)

-- Shard by tenant_id hash
-- shard = hash(tenant_id) % N`,
      pitfalls: [
        "Reading wallet balance from lagging replica after deposit.",
        "Shard key that causes hot shard (all celeb traffic on one id).",
        "Cross-shard transactions—avoid or use saga/two-phase carefully.",
      ],
      interviewTip:
        "Replica for read scale + lag caveat; shard when single primary cannot hold data or write QPS.",
      keyTerms: [
        { term: "Replication lag", meaning: "Delay before replica applies primary writes." },
        { term: "Shard key", meaning: "Column/hash deciding which partition holds a row." },
        { term: "Hot shard", meaning: "Partition receiving disproportionate traffic." },
        { term: "Failover", meaning: "Promoting standby when primary fails." },
      ],
    },
    {
      slug: "cap-theorem",
      title: "CAP theorem (practical view)",
      level: "intermediate",
      minutes: 9,
      summary:
        "Under network partition, choose consistency or availability for those requests. PACELC extends the trade-off when network is fine.",
      explanation: [
        "CAP: Consistency (all nodes see same data), Availability (every request gets a response), Partition tolerance (system works despite network splits). Real distributed systems tolerate partitions—you trade C vs A during the partition.",
        "CP: refuse stale writes/reads during split (some quorum systems). AP: accept writes on both sides, resolve later (eventual consistency, CRDTs, last-write-wins with caution).",
        "PACELC: if Partition, A vs C; Else, Latency vs Consistency—typical Dynamo-style tunable per request.",
        "Interview sanity: single Postgres primary is CA in one DC until partition; multi-region forces CAP thinking.",
      ],
      analogy: {
        title: "Two offices lose the phone line",
        body: "Either stop signing contracts until HQ syncs (C) or both offices keep signing and reconcile conflicts later (A).",
      },
      example:
        "Shopping cart AP across regions; payment idempotency CP on primary ledger.",
      code: `// Quorum read (CP sketch): need W + R > N replicas
// Eventual (AP): write to local region, async replicate`,
      pitfalls: [
        "Claiming 'we are CAP all three'—partitions are not optional at scale.",
        "Last-write-wins losing legitimate updates without vector clocks.",
        "Ignoring operational partition frequency—design for recovery.",
      ],
      interviewTip:
        "Give partition example; say most SQL primaries favor CP for financial rows; caches/CDNs are AP.",
      keyTerms: [
        { term: "Partition", meaning: "Network split preventing nodes from talking." },
        { term: "Eventual consistency", meaning: "Replicas converge if no new writes." },
        { term: "Quorum", meaning: "Majority of nodes required for read/write." },
        { term: "PACELC", meaning: "CAP plus latency vs consistency when no partition." },
      ],
    },
    {
      slug: "schema-design",
      title: "Schema design (interview flows)",
      level: "intermediate",
      minutes: 14,
      summary:
        "Design tables for e-commerce, social feeds, and comments—entities, keys, indexes, and scale hooks interviewers sketch on whiteboards.",
      explanation: [
        "E-commerce: users, products, carts (cart_items), orders (immutable snapshot of price), order_items, payments (status enum), inventory (stock with version or CHECK). Never rely on live product.price on old orders.",
        "Social feed: posts(author_id, body, created_at), follows(follower_id, followee_id), fan-out on write vs read trade-off. Fan-out on write: timeline table(user_id, post_id, rank). Fan-out on read: query follows JOIN posts—OK for small graphs.",
        "Comments: threaded via parent_id self-FK or closure table for deep trees. likes unique (user_id, post_id). Counts denormalized optional.",
        "Always name PKs, FKs ON DELETE behavior (CASCADE vs RESTRICT), indexes on FK and filter columns, created_at/updated_at, soft delete deleted_at if product needs undo.",
      ],
      analogy: {
        title: "Lego baseplates",
        body: "Tables are plates; FK studs snap pieces together. Order snapshot is gluing the price sticker at purchase time so catalog changes do not rewrite history.",
      },
      example:
        "order_items stores unit_price_cents at checkout; product.price changes later do not alter past orders.",
      code: `CREATE TABLE order_items (
  id BIGSERIAL PRIMARY KEY,
  order_id BIGINT NOT NULL REFERENCES orders(id),
  product_id BIGINT NOT NULL,
  unit_price_cents INT NOT NULL,
  qty INT NOT NULL CHECK (qty > 0)
);
CREATE INDEX idx_order_items_order ON order_items(order_id);`,
      pitfalls: [
        "Mutable order totals without line snapshots—refunds become nightmares.",
        "Polymorphic comments (commentable_type/id) without FK integrity.",
        "UUID PK on huge insert-heavy tables without considering index bloat—still fine with gen_random_uuid().",
      ],
      interviewTip:
        "Talk aloud: entities → relationships → indexes → one scaling knob (cache, read replica, fan-out).",
      keyTerms: [
        { term: "Fan-out on write", meaning: "Precompute timelines when post is created." },
        { term: "Snapshot column", meaning: "Copies price/status at event time for history." },
        { term: "Foreign key", meaning: "Enforces referential integrity between tables." },
        { term: "Soft delete", meaning: "deleted_at flag instead of physical DELETE." },
      ],
    },
    {
      slug: "sql-joins",
      title: "SQL joins",
      level: "basic",
      minutes: 14,
      summary:
        "INNER, LEFT, RIGHT, FULL, SELF joins—and the classic pitfall of WHERE filtering away outer rows.",
      explanation: [
        "INNER JOIN: only matching rows from both tables. LEFT (OUTER) JOIN: all left rows; NULLs on right when no match—'all users and their orders if any'.",
        "RIGHT JOIN: rare—mirror of LEFT; swap tables. FULL OUTER: both sides preserved; unmatched NULL-padded. SELF JOIN: same table aliased—employees.manager_id → employees.id.",
        "Pitfall: LEFT JOIN then WHERE right.col = X turns into INNER behavior because NULL = X is unknown/false. Put right-side filters in ON clause for outer joins.",
        "Multiple joins order can matter for performance; optimizer usually reorders. Explicit JOIN syntax beats comma FROM a,b WHERE—clearer and safer.",
      ],
      analogy: {
        title: "Matching dance partners",
        body: "INNER: only pairs on the floor. LEFT: everyone from team A dances; solo if no partner from B.",
      },
      example:
        "Customers with no orders: LEFT JOIN orders ... WHERE orders.id IS NULL.",
      code: `SELECT u.id, u.name, o.id AS order_id
FROM users u
LEFT JOIN orders o ON o.user_id = u.id AND o.status = 'paid'
WHERE u.country = 'IN';

-- Customers with NO orders
SELECT u.*
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.id IS NULL;`,
      pitfalls: [
        "Cartesian product from missing JOIN condition.",
        "Filtering outer join in WHERE instead of ON.",
        "Joining on non-indexed columns on huge tables.",
      ],
      interviewTip:
        "Write LEFT JOIN + IS NULL for anti-join; mention EXISTS as alternative.",
      keyTerms: [
        { term: "INNER JOIN", meaning: "Returns rows with matches in both tables." },
        { term: "LEFT OUTER JOIN", meaning: "All left rows; right NULL if no match." },
        { term: "SELF JOIN", meaning: "Join table to itself via aliases." },
        { term: "Anti-join", meaning: "Rows in A with no match in B (LEFT + IS NULL)." },
      ],
    },
    {
      slug: "aggregation-group-by",
      title: "Aggregation & GROUP BY",
      level: "basic",
      minutes: 12,
      summary:
        "COUNT, SUM, AVG, MIN, MAX with GROUP BY; HAVING filters groups; WHERE filters rows before aggregation.",
      explanation: [
        "WHERE runs before grouping—filters input rows. GROUP BY collapses rows sharing keys. SELECT aggregates must list non-aggregated columns in GROUP BY (or be functionally dependent in engines that allow).",
        "HAVING filters groups after aggregation—WHERE cannot use aggregates. Example: departments with avg salary > 100k.",
        "COUNT(*) counts rows; COUNT(col) ignores NULL col. COUNT(DISTINCT col) unique non-nulls. SUM/AVG ignore NULL except COUNT behavior differs.",
        "GROUP BY ROLLUP/CUBE for subtotals—bonus mention. ORDER BY can use aliases or ordinal positions (avoid ordinals in production for clarity).",
      ],
      analogy: {
        title: "Sorting coins into jars",
        body: "GROUP BY is labeling jars by country. HAVING throws away jars with fewer than ten coins. WHERE removes bent coins before sorting.",
      },
      example:
        "Top spenders: GROUP BY user_id, SUM(total) ORDER BY sum DESC LIMIT 10.",
      code: `SELECT department_id, COUNT(*) AS headcount, AVG(salary) AS avg_sal
FROM employees
WHERE active = true
GROUP BY department_id
HAVING AVG(salary) > 100000;`,
      pitfalls: [
        "SELECT name without GROUP BY name—invalid in standard SQL.",
        "Using HAVING where WHERE belongs—slower.",
        "NULL department_id—still one group unless filtered.",
      ],
      interviewTip:
        "State processing order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.",
      keyTerms: [
        { term: "GROUP BY", meaning: "Buckets rows sharing key values for aggregates." },
        { term: "HAVING", meaning: "Filter on aggregated results after grouping." },
        { term: "Aggregate function", meaning: "Collapses many rows (SUM, COUNT, ...)." },
        { term: "DISTINCT", meaning: "Unique values within aggregate or SELECT." },
      ],
    },
    {
      slug: "subqueries-ctes",
      title: "Subqueries & CTEs",
      level: "intermediate",
      minutes: 13,
      summary:
        "Nested SELECTs, correlated subqueries, EXISTS, and WITH clauses for readable multi-step SQL.",
      explanation: [
        "Subquery in FROM (derived table), WHERE (scalar or IN), SELECT (scalar). Correlated subquery references outer row—runs per outer row; can be slow; try JOIN or EXISTS.",
        "EXISTS(subquery): true if subquery returns any row—often faster than IN for large sets; stops at first match. NOT EXISTS for anti-join without NULL IN pitfalls.",
        "CTE (WITH): names intermediate result—readable pipelines. Recursive CTE for hierarchies (org chart): anchor UNION ALL recursive part with termination.",
        "Postgres optimizer may inline CTEs (modern versions)—do not assume CTE is always optimization fence.",
      ],
      analogy: {
        title: "Rough draft paragraphs",
        body: "CTEs are outline sections you reuse. EXISTS asks 'is there at least one example?' without listing them all.",
      },
      example:
        "Products never ordered: SELECT * FROM products p WHERE NOT EXISTS (SELECT 1 FROM order_items oi WHERE oi.product_id = p.id).",
      code: `WITH monthly AS (
  SELECT user_id, DATE_TRUNC('month', created_at) AS m, SUM(total) AS revenue
  FROM orders
  GROUP BY user_id, DATE_TRUNC('month', created_at)
)
SELECT * FROM monthly WHERE revenue > 1000;`,
      pitfalls: [
        "IN (SELECT ...) when subquery returns NULL—UNKNOWN logic surprises.",
        "Correlated subquery on unindexed column—nested loops hell.",
        "Deeply nested subqueries—refactor to CTE for readability.",
      ],
      interviewTip:
        "Prefer EXISTS over IN for optional related rows; show a WITH for clarity in multi-step questions.",
      keyTerms: [
        { term: "CTE", meaning: "Common Table Expression—named subquery via WITH." },
        { term: "Correlated subquery", meaning: "Inner query references outer query row." },
        { term: "EXISTS", meaning: "Semi-join test—true if subquery has a row." },
        { term: "Recursive CTE", meaning: "UNION ALL pattern for trees and graphs." },
      ],
    },
    {
      slug: "window-functions",
      title: "Window functions",
      level: "advanced",
      minutes: 14,
      summary:
        "ROW_NUMBER, RANK, DENSE_RANK, LAG/LEAD, and running totals—analytics without collapsing rows.",
      explanation: [
        "Window: aggregate over a partition without GROUP BY hiding other columns. OVER (PARTITION BY dept ORDER BY salary DESC).",
        "ROW_NUMBER: unique 1..n per partition. RANK: ties same rank, gap after. DENSE_RANK: ties, no gap. Use ROW_NUMBER for top-N per group uniquely.",
        "LAG/LEAD: previous/next row in order—month-over-month deltas. SUM() OVER (ORDER BY date ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) running total.",
        "Frames: ROWS vs RANGE; default frame often RANGE UNBOUNDED PRECEDING TO CURRENT ROW for ORDER BY windows.",
      ],
      analogy: {
        title: "Running leaderboard overlay",
        body: "Each player keeps their row on screen while a rank badge floats beside them—that badge is the window function.",
      },
      example:
        "Second highest salary per department: filter WHERE rn = 2 from ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC).",
      code: `SELECT
  employee_id,
  department_id,
  salary,
  RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rnk
FROM employees;

-- Top 3 per dept (Postgres)
SELECT * FROM (
  SELECT e.*, ROW_NUMBER() OVER (PARTITION BY department_id ORDER BY salary DESC) AS rn
  FROM employees e
) t WHERE rn <= 3;`,
      pitfalls: [
        "Forgetting ORDER BY inside OVER—nondeterministic ranks.",
        "Using RANK when you need unique winners—use ROW_NUMBER.",
        "Mixing window functions and GROUP BY without subquery wrapper.",
      ],
      interviewTip:
        "Second highest salary: ORDER BY salary DESC LIMIT 1 OFFSET 1 OR DENSE_RANK filter rn=2.",
      keyTerms: [
        { term: "PARTITION BY", meaning: "Defines groups for window calculation." },
        { term: "ROW_NUMBER", meaning: "Unique sequential rank per partition." },
        { term: "LAG", meaning: "Value from prior row in window order." },
        { term: "Window frame", meaning: "Subset of rows included in OVER (...)." },
      ],
    },
    {
      slug: "constraints-keys",
      title: "Constraints & keys",
      level: "basic",
      minutes: 10,
      summary:
        "PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK, NOT NULL—schema rules the database enforces.",
      explanation: [
        "PRIMARY KEY: unique + NOT NULL; clustered in InnoDB. Surrogate id (BIGSERIAL/UUID) vs natural key (email)—surrogate common; keep natural UNIQUE.",
        "FOREIGN KEY: child references parent; ON DELETE CASCADE, SET NULL, RESTRICT. Indexes FK columns on child for join/delete performance.",
        "UNIQUE: alternate keys (email, slug). NULL handling: multiple NULLs allowed in UNIQUE in Postgres. CHECK: domain rules (price >= 0, status IN (...)).",
        "Composite PK (order_id, line_no) when natural. Deferrable constraints rare—usually validate per statement.",
      ],
      analogy: {
        title: "Building code",
        body: "Constraints are inspectors—violations fail the commit, not your app catch block alone.",
      },
      example:
        "UNIQUE (user_id, post_id) on likes prevents double-like.",
      code: `CREATE TABLE likes (
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  post_id BIGINT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, post_id)
);`,
      pitfalls: [
        "App-only validation without CHECK/FK—race allows bad rows.",
        "CASCADE deletes destroying history unintentionally.",
        "String PKs on high-insert tables without need.",
      ],
      interviewTip:
        "Say constraints live in DB for integrity under concurrency; app validates for UX.",
      keyTerms: [
        { term: "Primary key", meaning: "Unique identifier row per table." },
        { term: "Foreign key", meaning: "Enforces parent-child referential integrity." },
        { term: "CHECK constraint", meaning: "Boolean rule each row must satisfy." },
        { term: "Surrogate key", meaning: "Meaningless id (serial/UUID) as PK." },
      ],
    },
    {
      slug: "null-handling-sql",
      title: "NULL handling in SQL",
      level: "basic",
      minutes: 9,
      summary:
        "NULL is unknown—not false, not zero. Three-valued logic drives surprises in WHERE, COUNT, and aggregates.",
      explanation: [
        "Comparisons with NULL: = NULL is UNKNOWN; use IS NULL / IS NOT NULL. WHERE drops UNKNOWN rows—rows with NULL may vanish unexpectedly.",
        "AND/OR truth tables: NULL AND false = false; NULL AND true = NULL. COALESCE(a, b) first non-null; NULLIF(a,b) returns NULL if equal.",
        "COUNT(*) counts all rows; COUNT(email) skips NULL emails. AVG ignores NULLs—denominator is non-null count, not all rows.",
        "Optional relationships: LEFT JOIN may produce NULL FK columns—handle in app or SQL with COALESCE defaults.",
      ],
      analogy: {
        title: "Empty form field",
        body: "NULL is 'not filled'—not the same as writing zero or N/A unless you store those explicitly.",
      },
      example:
        "Users missing phone: WHERE phone IS NULL—not WHERE phone = NULL.",
      code: `SELECT
  COUNT(*) AS all_rows,
  COUNT(email) AS with_email,
  AVG(score) AS avg_non_null_score
FROM users;

SELECT COALESCE(nickname, name, 'Anonymous') AS display FROM users;`,
      pitfalls: [
        "NOT IN (subquery) when subquery can return NULL—whole predicate UNKNOWN.",
        "Summing nullable columns expecting NULL as 0—use COALESCE.",
        "Unique index treating NULLs—know your engine rules.",
      ],
      interviewTip:
        "Mention three-valued logic when discussing NOT IN vs NOT EXISTS.",
      keyTerms: [
        { term: "Three-valued logic", meaning: "TRUE, FALSE, UNKNOWN (NULL comparisons)." },
        { term: "COALESCE", meaning: "Returns first non-NULL argument." },
        { term: "IS NULL", meaning: "Only correct test for missing value." },
        { term: "UNKNOWN", meaning: "SQL truth value filtering WHERE out." },
      ],
    },
    {
      slug: "sql-transactions",
      title: "SQL transactions & savepoints",
      level: "intermediate",
      minutes: 10,
      summary:
        "BEGIN, COMMIT, ROLLBACK, and SAVEPOINT for multi-statement atomic units in SQL clients.",
      explanation: [
        "BEGIN or START TRANSACTION opens a unit; COMMIT makes changes durable; ROLLBACK discards since BEGIN. Autocommit mode runs each statement as its own transaction.",
        "SAVEPOINT name after partial work; ROLLBACK TO SAVEPOINT undoes to marker; RELEASE SAVEPOINT. Useful in large migrations or try/insert optional rows.",
        "DDL in Postgres is transactional (rollback CREATE TABLE); MySQL DDL may implicit commit—know your engine.",
        "Application should set transaction boundaries around invariants; ORMs expose transaction() callbacks.",
      ],
      analogy: {
        title: "Undo stack",
        body: "COMMIT is 'save file'; ROLLBACK is discard changes; savepoint is a bookmark you can jump back to without losing everything.",
      },
      example:
        "Transfer: BEGIN; two UPDATEs; COMMIT; on error ROLLBACK in catch.",
      code: `BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
SAVEPOINT after_debit;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
-- on failure:
ROLLBACK TO SAVEPOINT after_debit;
COMMIT;`,
      pitfalls: [
        "Holding transactions open while calling slow external APIs—locks held.",
        "Nested transactions in ORMs without savepoints—often flatten oddly.",
        "Assuming rollback fixes already-sent email side effect.",
      ],
      interviewTip:
        "Pair SQL transactions with app try/catch; side effects after commit or via outbox.",
      keyTerms: [
        { term: "BEGIN", meaning: "Starts an explicit SQL transaction." },
        { term: "COMMIT", meaning: "Persists all changes in the transaction." },
        { term: "SAVEPOINT", meaning: "Named marker for partial rollback." },
        { term: "Autocommit", meaning: "Each statement commits immediately by default." },
      ],
    },
    {
      slug: "classic-interview-queries",
      title: "Classic interview SQL patterns",
      level: "intermediate",
      minutes: 16,
      summary:
        "Second highest salary, duplicates, top-N per group, no orders, earn more than manager—patterns to drill verbatim.",
      explanation: [
        "Second highest salary: subquery MAX or ORDER BY salary DESC LIMIT 1 OFFSET 1; per-department use window DENSE_RANK = 2 or MAX where salary < (SELECT MAX...).",
        "Find duplicates: GROUP BY email HAVING COUNT(*) > 1; delete keeping MIN(id) via DELETE USING CTE.",
        "Top-N per group: ROW_NUMBER OVER (PARTITION BY dept ORDER BY sal DESC) wrap filter rn <= N.",
        "Customers with no orders: LEFT JOIN + IS NULL or NOT EXISTS. Employees earning more than manager: self-join employees e JOIN employees m ON e.manager_id = m.id WHERE e.salary > m.salary.",
        "Running total / gaps: window SUM; consecutive sessions need ROW_NUMBER difference trick (grp = date - row_number).",
      ],
      analogy: {
        title: "Flashcard drills",
        body: "These are scales for piano—muscle memory so you perform under whiteboard pressure.",
      },
      example:
        "Managers earning less than a report: self-join on manager_id with salary comparison.",
      code: `-- Second highest salary
SELECT MAX(salary) AS second
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);

-- Employees earning more than their manager
SELECT e.name AS employee, m.name AS manager
FROM employees e
JOIN employees m ON e.manager_id = m.id
WHERE e.salary > m.salary;

-- Duplicate emails
SELECT email, COUNT(*) FROM users GROUP BY email HAVING COUNT(*) > 1;`,
      pitfalls: [
        "OFFSET for second max when ties exist—clarify distinct salary vs row.",
        "DELETE duplicates without transaction or backup.",
        "Top-N using LIMIT globally instead of per partition.",
      ],
      interviewTip:
        "Ask clarifying questions: ties? per department? delete or list? Then pick window vs aggregate.",
      keyTerms: [
        { term: "Top-N per group", meaning: "Limit rows ranked within each partition." },
        { term: "Self-join", meaning: "Join employees to employees for manager rows." },
        { term: "HAVING COUNT", meaning: "Detect duplicate keys after GROUP BY." },
        { term: "Anti-join pattern", meaning: "LEFT JOIN ... WHERE right.id IS NULL." },
      ],
    },
  ],
};