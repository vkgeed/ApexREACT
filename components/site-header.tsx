"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useProgress } from "@/components/progress-provider";
import { totalTopics } from "@/lib/stats";

const links = [
  { href: "/", label: "Home" },
  { href: "/day", label: "Day plan" },
  { href: "/learn", label: "Library" },
  { href: "/rapid", label: "Rapid fire" },
  { href: "/search", label: "Search" },
];

function ProgressMeter({ done, total, pct }: { done: number; total: number; pct: number }) {
  return (
    <div className="w-full border-[3px] border-ink bg-white px-3 py-1.5 shadow-[3px_3px_0_#111] md:min-w-[160px] md:w-auto">
      <div className="flex items-center justify-between text-xs font-extrabold uppercase">
        <span>Revised</span>
        <span>
          {done}/{total}
        </span>
      </div>
      <div className="mt-1 h-3 border-2 border-ink bg-paper">
        <div className="h-full bg-lime transition-[width] duration-200" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const { revised, ready } = useProgress();
  const [menuOpen, setMenuOpen] = useState(false);
  const total = totalTopics;
  const done = ready ? revised.length : 0;
  const pct = Math.round((done / total) * 100);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-ink bg-yellow pt-[env(safe-area-inset-top,0px)]">
      <div className="mx-auto max-w-7xl px-4 pb-3 pt-3">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center border-[3px] border-ink bg-pink font-display text-lg shadow-[4px_4px_0_#111] sm:h-11 sm:w-11 sm:text-xl">
              A
            </span>
            <span className="min-w-0">
              <span className="block truncate font-display text-xl leading-none tracking-tight sm:text-2xl">
                ApexReact
              </span>
              <span className="hidden text-xs font-bold uppercase tracking-[0.16em] sm:block">
                Interview revision OS
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <div className="hidden md:block">
              <ProgressMeter done={done} total={total} pct={pct} />
            </div>
            <button
              type="button"
              className="pressable grid h-11 w-11 shrink-0 place-items-center border-[3px] border-ink bg-white shadow-[3px_3px_0_#111] md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
              <span className="flex flex-col gap-1.5" aria-hidden>
                <span
                  className={`block h-0.5 w-5 bg-ink transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
                />
                <span
                  className={`block h-0.5 w-5 bg-ink transition-opacity ${menuOpen ? "opacity-0" : ""}`}
                />
                <span
                  className={`block h-0.5 w-5 bg-ink transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </div>

        <div className="mt-3 md:hidden">
          <ProgressMeter done={done} total={total} pct={pct} />
        </div>

        <nav className="mt-3 hidden flex-wrap items-center gap-2 md:flex" aria-label="Main">
          {links.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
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
      </div>

      {menuOpen ? (
        <>
          <button
            type="button"
            className="fixed inset-0 z-30 bg-ink/40 md:hidden"
            aria-label="Close menu overlay"
            onClick={() => setMenuOpen(false)}
          />
          <nav
            id="mobile-nav"
            className="fixed inset-x-0 bottom-0 z-40 max-h-[min(70dvh,28rem)] overflow-y-auto border-t-[3px] border-ink bg-yellow px-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] pt-4 shadow-[0_-8px_0_#111] md:hidden"
            aria-label="Main"
          >
            <ul className="grid gap-2">
              {links.map((link) => {
                const active =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`pressable flex min-h-12 items-center border-[3px] border-ink px-4 py-3 text-base font-extrabold uppercase tracking-wide shadow-[4px_4px_0_#111] ${
                        active ? "bg-lime" : "bg-white"
                      }`}
                      aria-current={active ? "page" : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </>
      ) : null}
    </header>
  );
}