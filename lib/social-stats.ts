import type { SocialStats } from "@/lib/social";

const REVALIDATE_SECONDS = 60 * 60;

export function formatSocialCount(value: number): string {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(value % 1_000_000 === 0 ? 0 : 1)}M`;
  }
  if (value >= 10_000) {
    return `${Math.round(value / 1000)}K`;
  }
  if (value >= 1_000) {
    return `${(value / 1000).toFixed(1)}K`;
  }
  return value.toLocaleString("en-US");
}

function parseCompactNumber(raw: string): number | null {
  const cleaned = raw.replace(/,/g, "").trim();
  const match = cleaned.match(/^([\d.]+)\s*([KMB])?$/i);
  if (!match) return null;
  const base = Number(match[1]);
  if (Number.isNaN(base)) return null;
  const unit = match[2]?.toUpperCase();
  if (unit === "K") return Math.round(base * 1_000);
  if (unit === "M") return Math.round(base * 1_000_000);
  if (unit === "B") return Math.round(base * 1_000_000_000);
  return Math.round(base);
}

async function fetchYouTubeSubscribersFromApi(
  channelId: string,
  handle: string,
): Promise<number | null> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return null;

  const query = channelId
    ? `id=${channelId}`
    : `forHandle=${handle.replace(/^@/, "")}`;
  const url = `https://www.googleapis.com/youtube/v3/channels?part=statistics&${query}&key=${key}`;

  try {
    const res = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS } });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      items?: { statistics?: { subscriberCount?: string } }[];
    };
    const count = data.items?.[0]?.statistics?.subscriberCount;
    return count ? Number(count) : null;
  } catch {
    return null;
  }
}

async function fetchYouTubeSubscribersFromPage(
  handle: string,
): Promise<number | null> {
  try {
    const res = await fetch(`https://www.youtube.com/@${handle.replace(/^@/, "")}`, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; ApexReact/1.0; +https://vkgeed.in)",
        "Accept-Language": "en-US,en;q=0.9",
      },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;

    const html = await res.text();
    const labelMatch = html.match(
      /"accessibilityLabel":"([^"]*subscribers[^"]*)"/i,
    );
    if (!labelMatch) return null;

    const numberMatch = labelMatch[1].match(/([\d.,]+[KMB]?)\s+subscribers/i);
    if (!numberMatch) return null;

    return parseCompactNumber(numberMatch[1]);
  } catch {
    return null;
  }
}

export async function getSocialStats(): Promise<SocialStats> {
  const handle = "vkgeed";
  const channelId = "UC2SD4iV4Vgvx32OWg6oSAFg";

  const [fromApi, fromPage] = await Promise.all([
    fetchYouTubeSubscribersFromApi(channelId, handle),
    fetchYouTubeSubscribersFromPage(handle),
  ]);

  return {
    youtubeSubscribers: fromApi ?? fromPage,
  };
}