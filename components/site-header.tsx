"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useProgress } from "@/components/progress-provider";
import { totalTopics } from "@/lib/stats";

const links = [
  { href: "/", label: "Home" },
  { href: "/day", label: "Day plan" },
  { href: "/learn", label: "Library" },
  { href: "/rapid", label: "Rapid fire" },
  { href: "/search", label: "Search" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { revised, ready } = useProgress();
  const total = totalTopics;
  const done = ready ? revised.length : 0;
  const pct = Math.round((done / total) * 100);

  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-ink bg-yellow">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center border-[3px] border-ink bg-pink font-display text-xl shadow-[4px_4px_0_#111]">
            A
          </span>
          <span>
            <span className="block font-display text-2xl leading-none tracking-tight">
              ApexReact
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.16em]">
              Interview revision OS
            </span>
          </span>
        </Link>

        <nav className="flex flex-wrap items-center gap-2">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`pressable border-[3px] border-ink px-3 py-1.5 text-sm font-extrabold uppercase tracking-wide text-ink shadow-[3px_3px_0_#111] ${
                  active
                    ? "bg-lime shadow-[5px_5px_0_#111] -translate-x-0.5 -translate-y-0.5"
                    : "bg-white"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="min-w-[160px] border-[3px] border-ink bg-white px-3 py-1.5 shadow-[3px_3px_0_#111]">
          <div className="flex items-center justify-between text-xs font-extrabold uppercase">
            <span>Revised</span>
            <span>
              {done}/{total}
            </span>
          </div>
          <div className="mt-1 h-3 border-2 border-ink bg-paper">
            <div
              className="h-full bg-lime"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
