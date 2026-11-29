/** Screenshots of the posts and chats that brought people to the store. Drop the image in public/traffic/ and add a row here. */
export interface TrafficShot {
  src: string;
  alt: string;
  caption: string;
}

export const trafficShots: TrafficShot[] = [
  {
    src: "/traffic/x-first-post.jpg",
    alt: "X post from 27 November asking people to pull a piece down off the rail",
    caption: "X, 27 November. The first post asks someone to pull a piece down. It does not name the two homepage versions.",
  },
  {
    src: "/traffic/reddit-roast.jpg",
    alt: "Reddit post in r/RoastMyWebsite asking for a roast of the demo store",
    caption: "r/RoastMyWebsite. A request for a first-ten-seconds roast, and for one piece someone would actually consider. The link is tagged reddit-roast.",
  },
  {
    src: "/traffic/reddit-side-project-removed.jpg",
    alt: "Reddit post in r/SideProject that the site's filter removed",
    caption: "r/SideProject, the first try. Reddit's filter removed it. A later post in the same community stayed up.",
  },
  {
    src: "/traffic/whatsapp.jpg",
    alt: "WhatsApp message asking someone to open the store and look at one piece",
    caption: "WhatsApp. A message asking for thirty seconds and one piece. This is the largest tagged source on the live page.",
  },
  {
    src: "/traffic/discord.jpg",
    alt: "Discord message in the Flagsmith channel about the demo store",
    caption: "Discord, the Flagsmith built-with-flagsmith channel, Sunday morning. The link is tagged discord.",
  },
  {
    src: "/traffic/x-update.jpg",
    alt: "X post with the weekend share card, 81 visitors from 13 countries",
    caption: "X, Sunday. An update at 81 visitors, with the share card from that hour. The log later reached 96.",
  },
  {
    src: "/traffic/reddit-side-project.jpg",
    alt: "Reddit post in r/SideProject about 81 visitors and the homepage test",
    caption: "r/SideProject, the post that stayed up. The same update, and the observation that the homepage layout changed whether people opened a piece.",
  },
];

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
