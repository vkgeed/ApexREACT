export const socialLinks = [
  {
    id: "portfolio",
    label: "Portfolio",
    href: "https://vkgeed.in",
    accent: "bg-cyan text-ink",
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/vkgeed",
    accent: "bg-lime text-ink",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/@vkgeed",
    handle: "vkgeed",
    channelId: "UC2SD4iV4Vgvx32OWg6oSAFg",
    accent: "bg-red text-white",
  },
] as const;

export type SocialStats = {
  youtubeSubscribers: number | null;
};