// Today's-menu freshness and service hours, evaluated in Vadodara time (IST) regardless of the viewer's timezone.
import { fmtTime, type Hours } from "../content/site.ts";

export type TodayItem = { label: string; dish?: string; note?: string };
export type TodayGroup = { title: string; titleGu: string; items: TodayItem[] };
export type TodayMenu = { date: string; groups: TodayGroup[] };

const ISO = /^\d{4}-\d{2}-\d{2}$/;

export function istDate(now: Date = new Date()): string {
  // en-CA formats as YYYY-MM-DD
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now);
}

export function formatMenuDate(date: string): string | null {
  if (!ISO.test(date)) return null;
  const d = new Date(`${date}T12:00:00+05:30`);
  if (Number.isNaN(d.getTime()) || istDate(d) !== date) return null; // rejects 2026-02-31
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "Asia/Kolkata",
  }).format(d);
}

export type MenuStatus =
  | { kind: "today"; label: string }
  | { kind: "stale"; label: string }
  | { kind: "invalid" };

export function menuStatus(date: string, now: Date = new Date()): MenuStatus {
  const label = formatMenuDate(date);
  if (!label) return { kind: "invalid" };
  return istDate(now) === date ? { kind: "today", label } : { kind: "stale", label };
}

const mins = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

/** Minutes since midnight in Vadodara. */
export function istMinutes(now: Date = new Date()): number {
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now);
  return Number(p.find((x) => x.type === "hour")!.value) * 60 + Number(p.find((x) => x.type === "minute")!.value);
}

/** Which meal is being served at `nowMins` (IST), or which comes next. */
export function serviceAt(nowMins: number, hours: Hours[]): { live: boolean; text: string } {
  for (const h of hours) {
    if (nowMins >= mins(h.opens) && nowMins < mins(h.closes)) return { live: true, text: `${h.label} is being served now, until ${fmtTime(h.closes)}` };
  }
  const next = hours.find((h) => nowMins < mins(h.opens));
  if (next) return { live: false, text: `${next.label} from ${fmtTime(next.opens)} today` };
  return { live: false, text: `${hours[0].label} from ${fmtTime(hours[0].opens)} tomorrow` };
}
