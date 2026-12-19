# ApexReact

**ApexReact** is a one-stop revision app for **JavaScript** and **React** technical interviews. It is built for a single focused day of study—or bite-sized sessions before an interview—without jumping between docs, videos, and cheat sheets.

Each topic is written to be understood out loud: simple explanation, analogy, example, code, common pitfalls, an interview tip, and **key terms** to remember.

---

## Live demo

_Add your deployment URL here after you deploy._

Set the public URL so link previews (Open Graph, X, LinkedIn) resolve images correctly:

```env
# .env.local or your host's env settings
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

On Vercel, `VERCEL_URL` is used automatically if `NEXT_PUBLIC_SITE_URL` is not set. Localhost works for dev; production should use your real domain.

Social preview image: `public/og.png` (served as `/og.png`).

---

## Features

| Feature | Description |
| --- | --- |
| **Library** | 10 sections, **65 topics** from basics to senior follow-ups |
| **Day plan** | Timed blocks (~08:00–19:00) that order topics for one full revision day |
| **Topic pages** | Explanation, analogy, example, copyable code, pitfalls, interview tips, key terms |
| **Search** | Find concepts and key terms across the whole library |
| **Progress** | Mark topics as revised; progress is saved in your browser (`localStorage`) |
| **Rapid fire** | Last-pass drill: key terms only, with links back to full topics |
| **UI** | Neubrutalism theme—high contrast, bold type, tactile cards |

---

## Curriculum

1. **JavaScript Foundations** — types, coercion, `var`/`let`/`const`, truthiness  
2. **Functions, Scope & Closures** — arrows, hoisting, closures, `this`, `call`/`apply`/`bind`  
3. **Objects, Arrays & Prototypes** — array methods, prototypes, classes, immutability, `Map`/`Set`  
4. **Async JavaScript & the Event Loop** — promises, `async`/`await`, event loop, `fetch`, debounce/throttle  
5. **Advanced JavaScript** — execution context, events, modules, generators, memory  
6. **TypeScript** — types, narrowing, generics, utility types, React + TS, `tsconfig` / strict mode  
7. **React Core** — JSX, props, state, lists, forms, lifting state, reconciliation & Fiber  
8. **React Hooks** — rules of hooks, `useState` through concurrent hooks, custom hooks  
9. **React Patterns & Performance** — memo, Suspense, error boundaries, portals, state management  
10. **React 19, Next.js & Interviews** — RSC, hydration, App Router, testing, how to structure answers  

---

## Quick start

```bash
git clone <your-repo-url>
cd apexreact
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Other scripts

```bash
npm run build   # production build
npm run start   # serve production build
npm run lint    # ESLint
```

---

## Suggested workflow

1. Start from **Home** or open the **Day plan** if you have a full day.  
2. Read each topic; say the **key terms** without looking at the screen.  
3. Click **Mark revised** when you are happy with that topic.  
4. Use **Search** for weak spots (e.g. `closure`, `hydration`, `useEffect`).  
5. End with **Rapid fire** the night before (or morning of) your interview.

---

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, static generation)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)

Content lives in typed modules under `lib/content/`; routes are generated from that data (`generateStaticParams`).

---

## Project structure (high level)

```text
apexreact/
├── app/                    # Routes: home, /learn, /day, /search, /rapid
├── components/             # UI, header, footer, progress, search
├── lib/
│   ├── content/            # Section & topic content (source of truth)
│   ├── social-stats.ts     # Optional YouTube subscriber badge in footer
│   └── types.ts            # Topic / Section types
└── public/
```

To add or edit topics, update the relevant file in `lib/content/` and follow the existing `Topic` shape in `lib/types.ts`.

---

## Environment variables (optional)

Create `.env.local` in the project root if you want:

| Variable | Purpose |
| --- | --- |
| `YOUTUBE_API_KEY` | Use the [YouTube Data API](https://developers.google.com/youtube/v3) for subscriber count instead of parsing the public channel page |

Without a key, the footer still attempts an hourly refresh from the public `@vkgeed` channel page.

---

## Author

Built by **Vishal** ([@vkgeed](https://github.com/vkgeed))

- Portfolio: [vkgeed.in](https://vkgeed.in)  
- GitHub: [github.com/vkgeed](https://github.com/vkgeed)  
- YouTube: [@vkgeed](https://www.youtube.com/@vkgeed)

---

## License

This project is private by default (`"private": true` in `package.json`). Adjust licensing if you open-source the repo.