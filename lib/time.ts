/**
 * Deterministic, SSR-safe relative time. Events store `minutesAgo` as a plain
 * number so the server and client render identical strings (no `Date.now()`),
 * which avoids hydration mismatches. When wired to a real backend, convert an
 * absolute timestamp to minutes-ago on the client and feed it here.
 */
export function relativeFromMinutes(minutes: number): string {
  if (minutes < 1) return "now";
  if (minutes < 60) return `${Math.round(minutes)}m`;
  const hours = minutes / 60;
  if (hours < 24) return `${Math.round(hours)}h`;
  const days = hours / 24;
  if (days < 7) return `${Math.round(days)}d`;
  const weeks = days / 7;
  return `${Math.round(weeks)}w`;
}

/** Compact number: 1200 -> 1.2k, 15300 -> 15.3k */
export function compact(n: number): string {
  if (n < 1000) return `${n}`;
  if (n < 1_000_000) {
    const k = n / 1000;
    return `${k >= 10 ? Math.round(k) : k.toFixed(1)}k`.replace(".0k", "k");
  }
  const m = n / 1_000_000;
  return `${m >= 10 ? Math.round(m) : m.toFixed(1)}m`.replace(".0m", "m");
}

export type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  /** elapsed fraction of the residency, 0..1 */
  progress: number;
  /** 1-indexed current day of the residency */
  currentDay: number;
  done: boolean;
};

export function computeCountdown(
  startISO: string,
  endISO: string,
  now: number,
): Countdown {
  const start = new Date(startISO).getTime();
  const end = new Date(endISO).getTime();
  const totalMs = Math.max(end - start, 1);
  const remaining = Math.max(end - now, 0);
  const elapsed = Math.min(Math.max(now - start, 0), totalMs);

  const dayMs = 1000 * 60 * 60 * 24;
  return {
    days: Math.floor(remaining / dayMs),
    hours: Math.floor((remaining % dayMs) / (1000 * 60 * 60)),
    minutes: Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((remaining % (1000 * 60)) / 1000),
    progress: elapsed / totalMs,
    currentDay: Math.min(Math.floor(elapsed / dayMs) + 1, Math.ceil(totalMs / dayMs)),
    done: remaining <= 0,
  };
}
