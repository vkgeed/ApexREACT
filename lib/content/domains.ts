import type { Domain } from "@/lib/types";

export const javascriptReactDomainSlug = "javascript-and-react";
export const backendDomainSlug = "backend-database-infrastructure";

export const domains: Domain[] = [
  {
    slug: javascriptReactDomainSlug,
    title: "JavaScript & React",
    kicker: "Frontend interviews",
    blurb:
      "Language fundamentals through the modern React stack—the core of most product-engineering screens.",
    color: "#ffe14a",
    accent: "#111111",
  },
  {
    slug: backendDomainSlug,
    title: "Backend, Database & Infrastructure",
    kicker: "Beyond the UI",
    blurb:
      "Typed APIs, data layers, and deployment talking points for full-stack and platform-style interviews.",
    color: "#6bcb77",
    accent: "#111111",
  },
];

export function getDomain(slug: string): Domain | undefined {
  return domains.find((domain) => domain.slug === slug);
}