#!/usr/bin/env node
/**
 * Pulls real tweets for the cohort via the `bird` CLI (X GraphQL over browser
 * cookies) and writes a normalized snapshot to lib/feed.generated.json.
 *
 *   npm run sync
 *
 * The app only ever reads the generated snapshot, so it builds and deploys
 * anywhere — `bird` (and X cookies) are only needed on the machine that syncs.
 * Re-run whenever you want fresh data; wire it to cron for a live feel.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const roster = JSON.parse(readFileSync(join(root, "data/roster.json"), "utf8"));

const PER_HANDLE = 12;
const FEED_LIMIT = 28;
const ACTIVITY_LIMIT = 40;
const DAY = 86_400_000;

const now = Date.now();
const syncedAt = new Date(now).toISOString();

// ── helpers ────────────────────────────────────────────────────────────────
function relativeFromMinutes(min) {
  if (min < 1) return "now";
  if (min < 60) return `${Math.round(min)}m`;
  const h = min / 60;
  if (h < 24) return `${Math.round(h)}h`;
  const d = h / 24;
  if (d < 7) return `${Math.round(d)}d`;
  return `${Math.round(d / 7)}w`;
}

function clean(text) {
  return text
    .replace(/https:\/\/t\.co\/\w+/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+\n/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

function classify(text) {
  const t = text.toLowerCase();
  if (/\b(raised|raising|funding|funded|backed|angel|pre-?seed|seed round|cheque|check)\b/.test(t))
    return "fundraise";
  if (/\b(ship|shipped|shipping|launch|launched|released|going live|is live|built|made|drop|dropped)\b/.test(t))
    return "ship";
  if (/\b\d[\d,]*\s*(users|signups|sign-ups|stars|customers|waitlist|downloads|paying|wau|mau)\b/.test(t))
    return "milestone";
  if (/\b(demo|demo day|presenting|presented)\b/.test(t)) return "demo";
  return "post";
}

function fetchTweets(handle) {
  try {
    const out = execFileSync("bird", ["user-tweets", handle, "-n", String(PER_HANDLE), "--json"], {
      encoding: "utf8",
      maxBuffer: 1024 * 1024 * 16,
      stdio: ["ignore", "pipe", "ignore"], // swallow the harmless Safari-cookie warning
    });
    const parsed = JSON.parse(out);
    const arr = Array.isArray(parsed) ? parsed : Object.values(parsed);
    return arr.filter((t) => t && t.id && typeof t.text === "string");
  } catch (e) {
    console.warn(`  ! ${handle}: ${String(e.message).split("\n")[0].slice(0, 80)}`);
    return [];
  }
}

// ── fetch ──────────────────────────────────────────────────────────────────
console.log(`syncing ${roster.builders.length} builders via bird ...`);

const builderStats = [];
const allTweets = [];

for (const b of roster.builders) {
  if (!b.handle) {
    builderStats.push({ id: b.id, posts7d: 0, totalLikes: 0, totalReposts: 0, lastPostISO: null, momentum: [0, 0, 0, 0, 0, 0, 0] });
    continue;
  }

  const raw = fetchTweets(b.handle);
  // originals only: drop retweets and @-replies so feeds show each builder's own voice
  const originals = raw.filter((t) => !t.text.startsWith("RT @") && !t.text.startsWith("@"));

  const momentum = [0, 0, 0, 0, 0, 0, 0];
  let totalLikes = 0;
  let totalReposts = 0;
  let lastPostISO = null;

  for (const t of originals) {
    const created = new Date(t.createdAt).getTime();
    if (!Number.isFinite(created)) continue;
    const minutesAgo = Math.max(0, Math.round((now - created) / 60_000));
    const dayIdx = Math.floor((now - created) / DAY);
    if (dayIdx >= 0 && dayIdx < 7) momentum[6 - dayIdx] += 1;

    totalLikes += t.likeCount || 0;
    totalReposts += t.retweetCount || 0;
    if (!lastPostISO || created > new Date(lastPostISO).getTime())
      lastPostISO = new Date(created).toISOString();

    const text = clean(t.text);
    if (!text) continue;
    allTweets.push({
      id: t.id,
      builderId: b.id,
      handle: b.handle,
      text,
      createdISO: new Date(created).toISOString(),
      minutesAgo,
      baseline: relativeFromMinutes(minutesAgo),
      likes: t.likeCount || 0,
      reposts: t.retweetCount || 0,
      replies: t.replyCount || 0,
      type: classify(text),
      url: `https://x.com/${b.handle}/status/${t.id}`,
    });
  }

  builderStats.push({
    id: b.id,
    posts7d: momentum.reduce((a, c) => a + c, 0),
    totalLikes,
    totalReposts,
    lastPostISO,
    momentum,
  });

  console.log(`  ✓ @${b.handle}: ${originals.length} originals, ${momentum.reduce((a, c) => a + c, 0)} in last 7d`);
}

// ── derive feeds ─────────────────────────────────────────────────────────────
allTweets.sort((a, b) => b.minutesAgo - a.minutesAgo === 0 ? 0 : a.minutesAgo - b.minutesAgo);

const tweets = allTweets.slice(0, FEED_LIMIT).map((t) => ({
  id: t.id,
  builderId: t.builderId,
  text: t.text,
  createdISO: t.createdISO,
  baseline: t.baseline,
  likes: t.likes,
  reposts: t.reposts,
  replies: t.replies,
  url: t.url,
}));

const activity = allTweets.slice(0, ACTIVITY_LIMIT).map((t) => ({
  id: `act-${t.id}`,
  type: t.type,
  builderId: t.builderId,
  text: t.text.length > 140 ? `${t.text.slice(0, 137)}…` : t.text,
  createdISO: t.createdISO,
  baseline: t.baseline,
  meta: t.likes > 0 ? `♥ ${t.likes}` : undefined,
  href: t.url,
}));

const feed = {
  syncedAt,
  syncedBaseline: "now",
  builders: builderStats,
  tweets,
  activity,
};

writeFileSync(join(root, "lib/feed.generated.json"), JSON.stringify(feed, null, 2) + "\n");
console.log(`\nwrote lib/feed.generated.json — ${tweets.length} tweets, ${activity.length} activity, synced ${syncedAt}`);
