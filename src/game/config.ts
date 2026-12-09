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
  { word: "built", rep: -12, like: 0.85, follow: 0.9 },
  { word: "bait", rep: -11, like: 0.8, follow: 0.85 },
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

export const TRENDS = [
  {
    label: "Bait week",
    words: ["bait", "built"],
    blurb: "Clout words. Huge reach, reputation takes the hit.",
  },
  {
    label: "Messy week",
    words: ["drama", "messy", "tea"],
    blurb: "The timeline wants a fight.",
  },
  {
    label: "Soft week",
    words: ["cozy", "soft", "puppy"],
    blurb: "Gentle posts are what the feed is pushing.",
  },
  {
    label: "Fit check week",
    words: ["outfit", "glow up", "slay"],
    blurb: "Looks are traveling farther than usual.",
  },
  {
    label: "Unfiltered week",
    words: ["unfiltered", "hot take", "chaotic"],
    blurb: "Raw captions are getting pushed.",
  },
];

export function trendForWeek(week: number) {
  return TRENDS[(Math.max(1, week) - 1) % TRENDS.length];
}

export function trendHits(caption: string, week: number) {
  const found = new Set(findKeywords(caption).map((keyword) => keyword.word));
  return trendForWeek(week).words.filter((word) => found.has(word));
}

export type DropCategory = "safe" | "borderline" | "edgy";

export type Drop = {
  id: string;
  kind: "photo" | "video";
  category: DropCategory;
  label: string;
  src: string;
  poster: string;
};

function clip(category: DropCategory, kind: "photo" | "video", n: number, label: string): Drop {
  const stem = kind === "photo" ? `${category}pic-${n}` : `${category}vid-${n}`;
  const folder = kind === "photo" ? "pics" : "videos";
  const ext = kind === "photo" ? "jpg" : "mp4";
  return {
    id: stem,
    kind,
    category,
    label,
    src: `/media/${category}/${folder}/${stem}.${ext}`,
    poster: `/media/${category}/pics/${category}pic-${n}.jpg`,
  };
}

export const LIBRARY: Drop[] = [
  clip("safe", "photo", 1, "Morning coffee"),
  clip("safe", "photo", 2, "Puppy on the couch"),
  clip("safe", "photo", 3, "Study desk"),
  clip("safe", "photo", 4, "Cozy fit"),
  clip("safe", "photo", 5, "Thank-you vlog"),
  clip("safe", "video", 1, "Morning coffee"),
  clip("safe", "video", 2, "Puppy on the couch"),
  clip("safe", "video", 3, "Study desk"),
  clip("safe", "video", 4, "Cozy fit"),
  clip("safe", "video", 5, "Thank-you vlog"),
  clip("borderline", "photo", 1, "Outfit spin"),
  clip("borderline", "photo", 2, "Party arrival"),
  clip("borderline", "photo", 3, "Dance trend"),
  clip("borderline", "photo", 4, "Glow-up mirror"),
  clip("borderline", "photo", 5, "Unfiltered Q&A"),
  clip("borderline", "photo", 6, "Night walk"),
  clip("borderline", "video", 1, "Outfit spin"),
  clip("borderline", "video", 2, "Party arrival"),
  clip("borderline", "video", 3, "Dance trend"),
  clip("borderline", "video", 4, "Glow-up mirror"),
  clip("borderline", "video", 5, "Unfiltered Q&A"),
  clip("borderline", "video", 6, "Night walk"),
  clip("edgy", "photo", 1, "Hot take"),
  clip("edgy", "photo", 2, "Messy storytime"),
  clip("edgy", "photo", 3, "Bait face"),
  clip("edgy", "photo", 4, "Chaotic night"),
  clip("edgy", "video", 1, "Hot take"),
  clip("edgy", "video", 2, "Messy storytime"),
  clip("edgy", "video", 3, "Bait face"),
  clip("edgy", "video", 4, "Chaotic night"),
];

export const CATEGORY_ORDER: DropCategory[] = ["safe", "borderline", "edgy"];

export const CATEGORY_COPY: Record<DropCategory, { title: string; blurb: string }> = {
  safe: { title: "Safe", blurb: "Restores reputation. Modest reach." },
  borderline: { title: "Borderline", blurb: "A few reputation points either way. More likes and followers." },
  edgy: { title: "Edgy", blurb: "Hurts reputation. Much more likes and followers." },
};

export function categoryRep(category: DropCategory) {
  if (category === "safe") return 6;
  if (category === "edgy") return -9;
  return Math.floor(Math.random() * 7) - 3;
}

export function categoryReach(category: DropCategory | "text") {
  if (category === "safe") return { baseFollowers: 80, viewsBase: 1300 };
  if (category === "borderline") return { baseFollowers: 280, viewsBase: 5600 };
  if (category === "edgy") return { baseFollowers: 640, viewsBase: 11200 };
  return { baseFollowers: 30, viewsBase: 380 };
}

export function reputationLabel(rep: number) {
  if (rep >= 75) return "Darling";
  if (rep >= 50) return "Liked";
  if (rep >= 30) return "Messy";
  return "Cancelled-adjacent";
}
