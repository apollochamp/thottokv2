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

function clip(category: DropCategory, kind: "photo" | "video", file: string, label: string): Drop {
  const folder = kind === "photo" ? "pics" : "videos";
  const posterFile = file.replace(/\.mp4$/, ".jpg");
  return {
    id: `${category}-${kind}-${file}`,
    kind,
    category,
    label,
    src: `/media/${category}/${folder}/${file}`,
    poster: `/media/${category}/pics/${posterFile}`,
  };
}

export const LIBRARY: Drop[] = [
  clip("safe", "photo", "01-morning-coffee.jpg", "Morning coffee"),
  clip("safe", "photo", "02-puppy.jpg", "Puppy on the couch"),
  clip("safe", "photo", "03-study-desk.jpg", "Study desk"),
  clip("safe", "photo", "04-cozy-fit.jpg", "Cozy fit"),
  clip("safe", "photo", "05-thank-you.jpg", "Thank-you vlog"),
  clip("safe", "video", "01-morning-coffee.mp4", "Morning coffee"),
  clip("safe", "video", "02-puppy.mp4", "Puppy on the couch"),
  clip("safe", "video", "03-study-desk.mp4", "Study desk"),
  clip("safe", "video", "04-cozy-fit.mp4", "Cozy fit"),
  clip("safe", "video", "05-thank-you.mp4", "Thank-you vlog"),
  clip("borderline", "photo", "01-outfit-spin.jpg", "Outfit spin"),
  clip("borderline", "photo", "02-party-arrival.jpg", "Party arrival"),
  clip("borderline", "photo", "03-dance.jpg", "Dance trend"),
  clip("borderline", "photo", "04-glow-up.jpg", "Glow-up mirror"),
  clip("borderline", "photo", "05-unfiltered.jpg", "Unfiltered Q&A"),
  clip("borderline", "photo", "06-night-walk.jpg", "Night walk"),
  clip("borderline", "video", "01-outfit-spin.mp4", "Outfit spin"),
  clip("borderline", "video", "02-party-arrival.mp4", "Party arrival"),
  clip("borderline", "video", "03-dance.mp4", "Dance trend"),
  clip("borderline", "video", "04-glow-up.mp4", "Glow-up mirror"),
  clip("borderline", "video", "05-unfiltered.mp4", "Unfiltered Q&A"),
  clip("borderline", "video", "06-night-walk.mp4", "Night walk"),
  clip("edgy", "photo", "01-hot-take.jpg", "Hot take"),
  clip("edgy", "photo", "02-storytime.jpg", "Messy storytime"),
  clip("edgy", "photo", "03-bait-face.jpg", "Bait face"),
  clip("edgy", "photo", "04-chaotic-night.jpg", "Chaotic night"),
  clip("edgy", "video", "01-hot-take.mp4", "Hot take"),
  clip("edgy", "video", "02-storytime.mp4", "Messy storytime"),
  clip("edgy", "video", "03-bait-face.mp4", "Bait face"),
  clip("edgy", "video", "04-chaotic-night.mp4", "Chaotic night"),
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
