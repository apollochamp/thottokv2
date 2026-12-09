export type ActionKey = "wholesome" | "trendy" | "bold" | "livestream" | "collab";

export type PostType = {
  key: ActionKey;
  label: string;
  blurb: string;
  image: string;
  baseFollowers: number;
  repChange: number;
  viewsBase: number;
};

export type Keyword = {
  word: string;
  rep: number;
  like: number;
  follow: number;
};

export const CONFIG = {
  goal: 1_000_000,
  startingFollowers: 840,
  startingReputation: 78,
  actionsPerWeek: 3,
  avatar: "/media/avatar.jpg",
};

export const POST_TYPES: Record<ActionKey, PostType> = {
  wholesome: {
    key: "wholesome",
    label: "Soft post",
    blurb: "Morning, pets, cozy. Lifts reputation.",
    image: "/media/post-puppy.jpg",
    baseFollowers: 90,
    repChange: 6,
    viewsBase: 1400,
  },
  trendy: {
    key: "trendy",
    label: "Trend",
    blurb: "Dance or style clip. Solid reach.",
    image: "/media/post-dance.jpg",
    baseFollowers: 240,
    repChange: -2,
    viewsBase: 4800,
  },
  bold: {
    key: "bold",
    label: "Hot take",
    blurb: "Loud opinion. Big reach, reputation dips.",
    image: "/media/post-fashion.jpg",
    baseFollowers: 520,
    repChange: -8,
    viewsBase: 10200,
  },
  livestream: {
    key: "livestream",
    label: "Live",
    blurb: "Talk-to-camera. Steady and personal.",
    image: "/media/avatar.jpg",
    baseFollowers: 160,
    repChange: 2,
    viewsBase: 3400,
  },
  collab: {
    key: "collab",
    label: "Collab",
    blurb: "Share the clip with another creator.",
    image: "/media/post-dance.jpg",
    baseFollowers: 340,
    repChange: -3,
    viewsBase: 6400,
  },
};

export const ACTION_ORDER: ActionKey[] = [
  "wholesome",
  "trendy",
  "bold",
  "livestream",
  "collab",
];

export const KEYWORDS: Keyword[] = [
  { word: "drama", rep: -8, like: 0.45, follow: 0.5 },
  { word: "messy", rep: -7, like: 0.4, follow: 0.42 },
  { word: "shade", rep: -6, like: 0.32, follow: 0.3 },
  { word: "tea", rep: -5, like: 0.28, follow: 0.26 },
  { word: "unfiltered", rep: -6, like: 0.3, follow: 0.28 },
  { word: "controversial", rep: -9, like: 0.5, follow: 0.48 },
  { word: "hot take", rep: -7, like: 0.38, follow: 0.36 },
  { word: "exposed", rep: -8, like: 0.42, follow: 0.4 },
  { word: "cancelled", rep: -10, like: 0.55, follow: 0.4 },
  { word: "party", rep: -4, like: 0.22, follow: 0.24 },
  { word: "outfit", rep: -2, like: 0.18, follow: 0.2 },
  { word: "glow up", rep: -1, like: 0.2, follow: 0.22 },
  { word: "slay", rep: 1, like: 0.16, follow: 0.14 },
  { word: "viral", rep: -3, like: 0.34, follow: 0.3 },
  { word: "chaotic", rep: -5, like: 0.26, follow: 0.22 },
  { word: "grateful", rep: 6, like: 0.06, follow: 0.05 },
  { word: "wholesome", rep: 7, like: 0.04, follow: 0.08 },
  { word: "soft", rep: 4, like: 0.05, follow: 0.06 },
  { word: "cozy", rep: 4, like: 0.05, follow: 0.05 },
  { word: "morning", rep: 3, like: 0.04, follow: 0.04 },
  { word: "routine", rep: 3, like: 0.03, follow: 0.04 },
  { word: "puppy", rep: 5, like: 0.1, follow: 0.12 },
  { word: "kindness", rep: 6, like: 0.04, follow: 0.06 },
  { word: "aesthetic", rep: 2, like: 0.12, follow: 0.1 },
  { word: "study", rep: 4, like: 0.03, follow: 0.04 },
  { word: "coffee", rep: 2, like: 0.06, follow: 0.04 },
];

export function handleFromName(name: string) {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 16);
  return `@${slug || "newgirl"}`;
}

export function findKeywords(caption: string) {
  const lower = caption.toLowerCase();
  return KEYWORDS.filter((keyword) => {
    const pattern = keyword.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
    return new RegExp(`(?:^|[^a-z])${pattern}(?:[^a-z]|$)`, "i").test(lower);
  });
}

export function reputationLabel(rep: number) {
  if (rep >= 75) return "Darling";
  if (rep >= 50) return "Liked";
  if (rep >= 30) return "Messy";
  return "Cancelled-adjacent";
}
