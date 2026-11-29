/** Screenshots of the posts and chats that brought people to the store. Drop the image in public/traffic/ and add a row here. */
export interface TrafficShot {
  src: string;
  alt: string;
  caption: string;
}

export const trafficShots: TrafficShot[] = [];

const SOURCE_LABELS: Record<string, string> = {
  whatsapp: "WhatsApp",
  "discord-groups": "Discord groups",
  discord: "Discord",
  direct: "Opened the address",
  reddit: "Reddit",
  "reddit-roast": "Reddit roast",
  "reddit-webdev": "r/webdev",
  x: "X",
  flagsmith: "Flagsmith",
  devto: "dev.to",
  peerlist: "Peerlist",
  bluesky: "Bluesky",
  linkedin: "LinkedIn",
  wemakedevs: "WeMakeDevs",
  hackernews: "Hacker News",
  dailydev: "daily.dev",
};

export function sourceLabel(source: string): string {
  return SOURCE_LABELS[source] ?? source;
}
