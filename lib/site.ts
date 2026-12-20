/** Public site URL for absolute OG/Twitter/canonical links. Set after deploy. */
export function getSiteUrl(): URL {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL);
  }
  if (process.env.VERCEL_URL) {
    return new URL(`https://${process.env.VERCEL_URL}`);
  }
  return new URL("http://localhost:3000");
}

export const siteConfig = {
  name: "ApexReact",
  title: "ApexReact — One-day React & JavaScript interview revision",
  shortTitle: "ApexReact",
  description:
    "One-stop JavaScript, TypeScript, React, and full-stack interview revision: day plan, analogies, code, pitfalls, interview tips, and key terms—from basics to advanced.",
  ogImageAlt:
    "ApexReact — Revise React and JavaScript like a final boss. One-day technical interview revision with 65 topics.",
  ogImagePath: "/og.png",
  author: {
    name: "Vishal",
    url: "https://vkgeed.in",
    github: "https://github.com/vkgeed",
  },
  twitterHandle: "@vkgeed",
} as const;