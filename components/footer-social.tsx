import Link from "next/link";
import { formatSocialCount, getSocialStats } from "@/lib/social-stats";
import { socialLinks } from "@/lib/social";

function SocialIcon({ id }: { id: (typeof socialLinks)[number]["id"] }) {
  const className = "h-5 w-5 shrink-0";

  switch (id) {
    case "github":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.93c.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.19a11.05 11.05 0 0 1 2.9-.39c.98.01 1.97.13 2.9.39 2.2-1.5 3.17-1.19 3.17-1.19.64 1.58.24 2.75.12 3.04.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.41-5.28 5.69.42.36.79 1.08.79 2.18 0 1.58-.01 2.85-.01 3.24 0 .31.21.67.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M23.5 6.2a3 3 0 0 0-2.12-2.12C19.7 3.5 12 3.5 12 3.5s-7.7 0-9.38.58A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.12 2.12c1.68.58 9.38.58 9.38.58s7.7 0 9.38-.58a3 3 0 0 0 2.12-2.12A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.75 15.57V8.43L15.82 12 9.75 15.57Z" />
        </svg>
      );
    case "portfolio":
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
        </svg>
      );
    default:
      return null;
  }
}

function countForLink(
  id: (typeof socialLinks)[number]["id"],
  stats: Awaited<ReturnType<typeof getSocialStats>>,
): string | null {
  if (id === "youtube" && stats.youtubeSubscribers != null) {
    return `${formatSocialCount(stats.youtubeSubscribers)} subs`;
  }
  return null;
}

export async function FooterSocial() {
  const stats = await getSocialStats();

  return (
    <div className="border-t-[3px] border-yellow/30 pt-6">
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-yellow">
        Built by Vishal · vkgeed
      </p>
      <ul className="mt-4 flex flex-wrap gap-3">
        {socialLinks.map((link) => {
          const metric = countForLink(link.id, stats);
          return (
            <li key={link.id}>
              <Link
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`pressable inline-flex items-center gap-2 border-[3px] border-yellow px-3 py-2 text-sm font-extrabold uppercase shadow-[3px_3px_0_#ffe14a] ${link.accent}`}
              >
                <SocialIcon id={link.id} />
                <span>{link.label}</span>
                {metric ? (
                  <span className="sticker border-yellow bg-lime text-ink normal-case">
                    {metric}
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}