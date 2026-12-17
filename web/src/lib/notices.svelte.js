// notices.svelte.js - gifts, deductions and other changes from the administrators (server/notices.js).
// The app asks for new ones every 45 seconds while it is open and visible (this also tells the server the player
// is online). They are shown only on a menu page (Home, Play, Learn, Ranks, Profile, Settings, Saved), never in a
// game, a game's setup, a course or a lesson; a notice waits until the player is back on one. A notice counts as
// seen only when the player closes it, so one that arrived just before they closed the app shows next time.
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { api, session, route, refreshUser, invalidate } from "./app.svelte.js";

// version goes up when a notice is closed, so the page behind it reloads its numbers (coins, XP).
export const notices = $state({ list: [], version: 0 });

const MENUS = new Set(["", "play", "learn", "ranks", "profile", "settings", "saved", "store"]);
export const onMenu = () => MENUS.has(route.name) && route.args.length === 0;

// The admin page changed the player (changedAt) without a notice: reload their numbers, but only on a menu page.
let timer = 0, lastChange = null, stale = false;
async function check() {
  if (!session.user || document.hidden) return;
  try {
    const { notices: list, changedAt = 0 } = await api("/api/notices");
    const known = new Set(notices.list.map((n) => n.id));
    for (const n of list) if (!known.has(n.id)) notices.list.push(n);
    if (lastChange !== null && changedAt !== lastChange) stale = true;
    lastChange = changedAt;
    if (stale && onMenu() && !notices.list.length) {
      stale = false;
      invalidate("/api/");
      await refreshUser();
      notices.version++;
    }
  } catch { /* offline: try again next time */ }
}
export function startNotices() {
  if (timer) return;
  check();
  timer = setInterval(check, 45000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) check(); });
}

async function settled(n) {
  notices.list = notices.list.filter((x) => x.id !== n.id);
  stale = false;                                   // reloaded just below
  invalidate("/api/");
  await refreshUser().catch(() => {});
  notices.version++;
}
export async function dismissNotice(n) {
  await api("/api/notices/seen", { id: n.id }).catch(() => {});
  await settled(n);
}
export async function reportNotice(n, text) {
  await api("/api/notices/report", { id: n.id, text });
  await settled(n);
}

// "50 coins and 20 XP"
export function amounts(n) {
  return [n.coins ? Math.abs(n.coins) + (Math.abs(n.coins) === 1 ? " coin" : " coins") : "", n.xp ? Math.abs(n.xp) + " XP" : ""]
    .filter(Boolean).join(" and ");
}
