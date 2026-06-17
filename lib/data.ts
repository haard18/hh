/**
 * Dashboard data layer — backed by REAL data.
 *
 *   data/roster.json         hand-maintained roster (names, handles, projects)
 *   lib/feed.generated.json  snapshot written by `npm run sync` (scripts/sync.mjs),
 *                            which pulls real tweets for each handle via `bird`.
 *
 * Everything here is derived from those two files. Re-run `npm run sync` to
 * refresh the feed; edit roster.json to change who's in the house.
 */
import rosterJson from "@/data/roster.json";
import feedJson from "@/lib/feed.generated.json";

export type Accent = "red" | "ink";

export type Cohort = {
  name: string;
  edition: string;
  location: string;
  villa: string;
  startISO: string;
  demoDayISO: string;
  totalDays: number;
  size: number;
  org: string;
  xUrl: string;
  applyUrl: string;
};

export type Builder = {
  id: string;
  name: string;
  handle: string | null;
  role: string;
  project: string;
  projectUrl: string | null;
  blurb: string;
  accent: Accent;
  // live stats, merged from the synced feed
  posts7d: number;
  totalLikes: number;
  totalReposts: number;
  lastPostISO: string | null;
  momentum: number[];
};

export type ActivityType =
  | "ship"
  | "launch"
  | "post"
  | "fundraise"
  | "milestone"
  | "demo"
  | "commit"
  | "join";

export type Activity = {
  id: string;
  type: ActivityType;
  builderId: string;
  text: string;
  createdISO: string;
  baseline: string;
  meta?: string;
  href?: string;
};

export type Tweet = {
  id: string;
  builderId: string;
  text: string;
  createdISO: string;
  baseline: string;
  likes: number;
  reposts: number;
  replies: number;
  url: string;
};

export type Project = {
  key: string;
  name: string;
  blurb: string;
  url: string | null;
  live: boolean;
  builders: Builder[];
  /** most recent post time across its builders, for ordering */
  lastISO: string | null;
};

// ── cohort ───────────────────────────────────────────────────────────────────
export const cohort: Cohort = rosterJson.cohort as Cohort;

export const syncedAt: string = feedJson.syncedAt;

// ── builders (roster ⨯ synced stats) ──────────────────────────────────────────
const statsById = new Map(
  feedJson.builders.map((b) => [b.id, b] as const),
);

export const builders: Builder[] = (rosterJson.builders as Array<
  Omit<Builder, "posts7d" | "totalLikes" | "totalReposts" | "lastPostISO" | "momentum"> & { accent: string }
>).map((b) => {
  const s = statsById.get(b.id);
  return {
    ...b,
    accent: (b.accent === "red" ? "red" : "ink") as Accent,
    posts7d: s?.posts7d ?? 0,
    totalLikes: s?.totalLikes ?? 0,
    totalReposts: s?.totalReposts ?? 0,
    lastPostISO: s?.lastPostISO ?? null,
    momentum: s?.momentum ?? [0, 0, 0, 0, 0, 0, 0],
  };
});

const byId = new Map(builders.map((b) => [b.id, b] as const));
export const builderById = (id: string): Builder =>
  byId.get(id) ?? builders[0];

// ── feeds ─────────────────────────────────────────────────────────────────────
export const tweets: Tweet[] = feedJson.tweets as Tweet[];

export const activity: Activity[] = (feedJson.activity as Array<
  Omit<Activity, "type"> & { type: string }
>).map((a) => ({ ...a, type: a.type as ActivityType }));

// ── derived ───────────────────────────────────────────────────────────────────

/** Distinct projects, with co-builders aggregated (e.g. heyvena = haard + dishita). */
export function projects(): Project[] {
  const map = new Map<string, Project>();
  for (const b of builders) {
    const key = b.project.toLowerCase().trim();
    const existing = map.get(key);
    if (existing) {
      existing.builders.push(b);
      existing.url = existing.url ?? b.projectUrl;
      existing.live = existing.live || !!b.projectUrl;
      if (b.lastPostISO && (!existing.lastISO || b.lastPostISO > existing.lastISO))
        existing.lastISO = b.lastPostISO;
    } else {
      map.set(key, {
        key,
        name: b.project,
        blurb: b.blurb,
        url: b.projectUrl,
        live: !!b.projectUrl,
        builders: [b],
        lastISO: b.lastPostISO,
      });
    }
  }
  return [...map.values()].sort((a, b) => {
    if (a.live !== b.live) return a.live ? -1 : 1;
    return (b.lastISO ?? "").localeCompare(a.lastISO ?? "");
  });
}

/** Top cohort numbers, all real. */
export function cohortStats() {
  const distinctProjects = new Set(
    builders.map((b) => b.project.toLowerCase().trim()),
  ).size;
  const posts7d = builders.reduce((n, b) => n + b.posts7d, 0);
  const reach = builders.reduce((n, b) => n + b.totalLikes + b.totalReposts, 0);
  const live = projects().filter((p) => p.live).length;
  return {
    size: cohort.size,
    projects: distinctProjects,
    posts7d,
    reach,
    live,
  };
}

/** Builders ranked by real recent X activity + engagement. */
export function leaderboard() {
  return [...builders]
    .map((b) => ({
      builder: b,
      score: b.posts7d * 40 + b.totalLikes + b.totalReposts * 2,
    }))
    .sort((a, b) => b.score - a.score);
}
