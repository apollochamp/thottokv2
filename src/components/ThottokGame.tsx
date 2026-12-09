import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Bookmark, Heart, MessageCircle, RotateCcw, Share2, Sparkles, Users } from "lucide-react";
import {
  ACTION_ORDER,
  CONFIG,
  POST_TYPES,
  findKeywords,
  handleFromName,
  reputationLabel,
  type ActionKey,
} from "@/game/config";

type Post = {
  id: string;
  caption: string;
  image: string;
  views: number;
  likes: number;
  followersGained: number;
  week: number;
  keywords: string[];
};

type Notice = { tone: "ok" | "bad"; text: string } | null;

type Save = {
  name: string;
  followers: number;
  likes: number;
  reputation: number;
  week: number;
  actionsThisWeek: number;
  posts: Post[];
  won: boolean;
};

const SAVE_KEY = "thottok-manager-v2";

function loadSave(): Save | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Save;
    if (!parsed.name) return null;
    return parsed;
  } catch {
    return null;
  }
}

function blank(name: string): Save {
  return {
    name,
    followers: CONFIG.startingFollowers,
    likes: 0,
    reputation: CONFIG.startingReputation,
    week: 1,
    actionsThisWeek: 0,
    posts: [],
    won: false,
  };
}

function clamp(n: number) {
  return Math.max(0, Math.min(100, Math.round(n)));
}

export function ThottokGame() {
  const [save, setSave] = useState<Save | null>(null);
  const [draftName, setDraftName] = useState("");
  const [notice, setNotice] = useState<Notice>(null);
  const [ready, setReady] = useState(false);
  const [composer, setComposer] = useState<ActionKey | null>(null);
  const [caption, setCaption] = useState("");

  useEffect(() => {
    setSave(loadSave());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || !save) return;
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  }, [save, ready]);

  const hits = useMemo(() => findKeywords(caption), [caption]);

  if (!ready) return <main className="min-h-full bg-bg" />;

  if (!save) {
    return (
      <main className="flex min-h-full items-center justify-center bg-bg px-5 text-fg">
        <form
          className="w-full max-w-md rounded-3xl bg-surface p-6"
          onSubmit={(event) => {
            event.preventDefault();
            const name = draftName.trim();
            if (name.length < 2) return;
            setSave(blank(name));
          }}
        >
          <p className="text-xs tracking-[0.22em] text-primary uppercase">Thottok</p>
          <h1 className="mt-2 text-3xl font-semibold">Name your girl.</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            You manage a Gen Z creator climbing toward a million followers. Her name is yours to pick.
          </p>
          <label className="mt-6 block text-sm text-muted" htmlFor="creator-name">
            Display name
          </label>
          <input
            id="creator-name"
            value={draftName}
            onChange={(event) => setDraftName(event.target.value)}
            placeholder="Lila Brooks"
            maxLength={24}
            className="mt-2 w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-fg outline-none focus:border-primary"
          />
          <p className="mt-2 text-sm text-muted">{handleFromName(draftName || "new")}</p>
          <button
            type="submit"
            disabled={draftName.trim().length < 2}
            className="mt-5 w-full rounded-xl bg-primary px-4 py-3 font-semibold text-primary-ink disabled:opacity-40"
          >
            Open her account
          </button>
        </form>
      </main>
    );
  }

  const progress = Math.min(100, (save.followers / CONFIG.goal) * 100);
  const actionsLeft = CONFIG.actionsPerWeek - save.actionsThisWeek;
  const handle = handleFromName(save.name);

  function publish() {
    if (!save || !composer || save.won) return;
    const text = caption.trim();
    if (!text) {
      setNotice({ tone: "bad", text: "Write a caption before it goes live." });
      return;
    }
    if (save.actionsThisWeek >= CONFIG.actionsPerWeek) {
      setNotice({ tone: "bad", text: "No posts left this week. End the week first." });
      return;
    }
    const type = POST_TYPES[composer];
    const matched = findKeywords(text);
    const repDelta = type.repChange + matched.reduce((sum, keyword) => sum + keyword.rep, 0);
    const likeBoost = 1 + matched.reduce((sum, keyword) => sum + keyword.like, 0);
    const followBoost = 1 + matched.reduce((sum, keyword) => sum + keyword.follow, 0);
    const heat = 1 + ((100 - save.reputation) / 100) * 1.2;
    const followersGained = Math.max(
      1,
      Math.round(type.baseFollowers * heat * followBoost * (0.75 + Math.random() * 0.5)),
    );
    const views = Math.round(type.viewsBase * heat * likeBoost * (0.85 + Math.random() * 0.4));
    const likes = Math.max(1, Math.round(views * (0.05 + Math.random() * 0.05) * likeBoost));
    const nextFollowers = save.followers + followersGained;
    const keywordNames = matched.map((keyword) => keyword.word);
    setSave({
      ...save,
      followers: nextFollowers,
      likes: save.likes + likes,
      reputation: clamp(save.reputation + repDelta),
      actionsThisWeek: save.actionsThisWeek + 1,
      won: nextFollowers >= CONFIG.goal,
      posts: [
        {
          id: `${Date.now()}-${composer}`,
          caption: text,
          image: type.image,
          views,
          likes,
          followersGained,
          week: save.week,
          keywords: keywordNames,
        },
        ...save.posts,
      ],
    });
    const repText = `${repDelta >= 0 ? "+" : ""}${repDelta} reputation`;
    setNotice({
      tone: repDelta < -6 ? "bad" : "ok",
      text: keywordNames.length
        ? `Hit ${keywordNames.join(", ")}. ${repText}. +${likes.toLocaleString()} likes.`
        : `Posted. ${repText}. +${likes.toLocaleString()} likes.`,
    });
    setComposer(null);
    setCaption("");
  }

  function endWeek() {
    if (!save || save.won) return;
    let followers = save.followers;
    let text = `Week ${save.week} is over. Three new posts.`;
    let tone: "ok" | "bad" = "ok";
    if (save.reputation < 35 && Math.random() < 0.4) {
      const lost = Math.round(followers * 0.08);
      followers = Math.max(0, followers - lost);
      text = `The comments turned. Low reputation cost ${lost.toLocaleString()} followers.`;
      tone = "bad";
    } else if (save.actionsThisWeek === 0) {
      text = "Nothing posted. The For You page moved on.";
    }
    setSave({
      ...save,
      followers,
      week: save.week + 1,
      actionsThisWeek: 0,
      won: followers >= CONFIG.goal,
    });
    setNotice({ tone, text });
  }

  function restart() {
    localStorage.removeItem(SAVE_KEY);
    setSave(null);
    setDraftName("");
    setNotice(null);
    setComposer(null);
    setCaption("");
  }

  return (
    <main className="min-h-full bg-bg text-fg">
      <div className="mx-auto flex min-h-full max-w-6xl flex-col lg:h-dvh lg:flex-row">
        <aside className="flex flex-col gap-4 border-b border-border bg-surface p-4 lg:w-80 lg:shrink-0 lg:overflow-y-auto lg:border-r lg:border-b-0 lg:p-5">
          <div className="flex items-center gap-3">
            <img src={CONFIG.avatar} alt="" className="size-14 rounded-full object-cover" />
            <div>
              <p className="text-lg font-semibold leading-tight">{save.name}</p>
              <p className="text-sm text-muted">{handle}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <Stat icon={<Users className="size-3.5" />} label="Followers" value={compact(save.followers)} />
            <Stat icon={<Heart className="size-3.5" />} label="Likes" value={compact(save.likes)} />
            <Stat icon={<Sparkles className="size-3.5" />} label="Week" value={String(save.week)} />
          </div>

          <Meter label="To 1 million" value={progress} fill="bg-primary" detail={`${progress.toFixed(progress < 10 ? 2 : 1)}%`} />
          <Meter
            label={`Reputation · ${reputationLabel(save.reputation)}`}
            value={save.reputation}
            fill="bg-safe"
            detail={String(save.reputation)}
          />
          <p className="text-xs leading-relaxed text-muted">
            Words like drama, messy, and hot take pull likes and followers, and chip reputation. Soft words like cozy, puppy, and grateful repair it.
          </p>

          {notice ? (
            <p className={`rounded-xl px-3 py-2 text-sm ${notice.tone === "bad" ? "bg-primary/15" : "bg-surface-2"}`}>
              {notice.text}
            </p>
          ) : null}

          <div className="flex flex-col gap-2">
            <p className="text-xs tracking-wide text-muted uppercase">Posts left · {Math.max(0, actionsLeft)}</p>
            {ACTION_ORDER.map((key) => {
              const type = POST_TYPES[key];
              return (
                <button
                  key={key}
                  type="button"
                  disabled={save.won || actionsLeft <= 0}
                  onClick={() => {
                    setComposer(key);
                    setCaption("");
                  }}
                  className="rounded-xl border border-border bg-surface-2 px-3 py-3 text-left hover:border-primary disabled:opacity-40"
                >
                  <span className="block text-sm font-semibold">{type.label}</span>
                  <span className="mt-0.5 block text-xs text-muted">{type.blurb}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={endWeek}
              disabled={save.won}
              className="mt-1 rounded-xl bg-primary px-3 py-3 text-sm font-semibold text-primary-ink disabled:opacity-40"
            >
              End week
            </button>
            <button type="button" onClick={restart} className="inline-flex items-center justify-center gap-2 py-2 text-sm text-muted">
              <RotateCcw className="size-4" />
              New creator
            </button>
          </div>
        </aside>

        <section className="flex min-h-[70vh] flex-1 flex-col bg-bg lg:min-h-0">
          <header className="flex items-center justify-between px-4 py-3">
            <h1 className="text-lg font-semibold tracking-tight">For You</h1>
            <p className="text-sm text-muted">
              {save.actionsThisWeek}/{CONFIG.actionsPerWeek} this week
            </p>
          </header>
          <div className="flex flex-1 flex-col items-center gap-4 overflow-y-auto px-3 pb-8">
            {save.won ? (
              <div className="w-full max-w-sm rounded-2xl bg-surface px-6 py-8 text-center">
                <Sparkles className="mx-auto size-8 text-primary" />
                <h2 className="mt-3 text-2xl font-semibold">One million.</h2>
                <p className="mt-2 text-sm text-muted">
                  {save.name} made it in week {save.week} with {save.likes.toLocaleString()} likes and reputation {save.reputation}.
                </p>
              </div>
            ) : null}
            {save.posts.length === 0 && !save.won ? (
              <p className="max-w-xs pt-16 text-center text-sm text-muted">
                Her For You page is quiet. Pick a format, write the caption, and post it.
              </p>
            ) : null}
            {save.posts.map((post) => (
              <article key={post.id} className="relative h-[32rem] w-full max-w-sm overflow-hidden rounded-2xl bg-surface">
                <img src={post.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-bg via-bg/10 to-transparent" />
                <div className="absolute right-3 bottom-24 flex flex-col items-center gap-4 text-fg">
                  <Rail icon={<Heart className="size-7 fill-primary text-primary" />} label={compact(post.likes)} />
                  <Rail icon={<MessageCircle className="size-7" />} label={compact(Math.round(post.likes * 0.08))} />
                  <Rail icon={<Bookmark className="size-7" />} label={compact(Math.round(post.likes * 0.12))} />
                  <Rail icon={<Share2 className="size-7" />} label="Share" />
                </div>
                <div className="absolute right-0 bottom-0 left-0 p-4 pr-16">
                  <p className="text-sm font-semibold">{handle}</p>
                  <p className="mt-1 line-clamp-3 text-sm">{post.caption}</p>
                  <p className="mt-2 text-xs text-muted">
                    {post.views.toLocaleString()} views · +{post.followersGained.toLocaleString()} followers
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {composer ? (
        <div className="fixed inset-0 z-20 flex items-end justify-center bg-bg/70 p-3 sm:items-center">
          <div className="w-full max-w-md rounded-3xl bg-surface p-5">
            <p className="text-xs tracking-wide text-primary uppercase">{POST_TYPES[composer].label}</p>
            <h2 className="mt-1 text-xl font-semibold">Write the caption</h2>
            <textarea
              value={caption}
              onChange={(event) => setCaption(event.target.value)}
              maxLength={180}
              rows={4}
              placeholder="morning coffee and a soft reset, or the messy tea nobody asked for"
              className="mt-4 w-full resize-none rounded-xl border border-border bg-surface-2 px-3 py-3 text-sm text-fg outline-none focus:border-primary"
            />
            <div className="mt-3 flex min-h-8 flex-wrap gap-2">
              {hits.length === 0 ? (
                <span className="text-xs text-muted">No keywords yet.</span>
              ) : (
                hits.map((keyword) => (
                  <span key={keyword.word} className="rounded-full bg-surface-2 px-2 py-1 text-xs">
                    {keyword.word} {keyword.rep > 0 ? `+${keyword.rep}` : keyword.rep} rep
                  </span>
                ))
              )}
            </div>
            <div className="mt-4 flex gap-2">
              <button type="button" onClick={() => setComposer(null)} className="flex-1 rounded-xl border border-border py-3 text-sm">
                Cancel
              </button>
              <button type="button" onClick={publish} className="flex-1 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-ink">
                Post
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}

function compact(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 10_000) return `${Math.round(n / 1000)}K`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toLocaleString();
}

function Stat({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl bg-surface-2 px-2 py-2">
      <p className="flex items-center gap-1 text-xs text-muted">
        {icon}
        {label}
      </p>
      <p className="mt-1 text-base font-semibold tabular-nums">{value}</p>
    </div>
  );
}

function Meter({ label, value, fill, detail }: { label: string; value: number; fill: string; detail: string }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className="text-muted">{label}</span>
        <span className="font-medium">{detail}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-surface-2">
        <div className={`h-full ${fill}`} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
      </div>
    </div>
  );
}

function Rail({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      {icon}
      <span className="text-xs font-medium">{label}</span>
    </div>
  );
}
