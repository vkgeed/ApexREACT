import Link from "next/link";
import { FooterSocial } from "@/components/footer-social";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t-[3px] border-ink bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-4 py-8 pb-[calc(2rem+env(safe-area-inset-bottom,0px))]">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-2xl text-yellow">ApexReact</p>
            <p className="mt-2 max-w-xl text-sm leading-6">
              One day. One library. JavaScript and React from first principles to
              senior interview follow-ups.
            </p>
          </div>
          <Link
            href="/rapid"
            className="pressable inline-flex h-fit w-fit border-[3px] border-yellow bg-pink px-4 py-2 font-extrabold uppercase text-ink shadow-[4px_4px_0_#ffe14a]"
          >
            Rapid fire
          </Link>
        </div>

        <FooterSocial />
      </div>
    </footer>
  );
}