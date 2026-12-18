// app.svelte.js - shared app state: session, router, server calls with caching, theme, toasts.
// Drafted with help from Claude (AI); reviewed and modified by the team.

// ---------------------------------------------------------------------------
// Session
// ---------------------------------------------------------------------------
export const session = $state({
  token: localStorage.getItem("va-token"),
  user: null,
  subjects: [],
  ready: false,
});

export function setToken(token) {
  session.token = token;
  try { token ? localStorage.setItem("va-token", token) : localStorage.removeItem("va-token"); } catch { /* private mode */ }
}

// ---------------------------------------------------------------------------
// Server calls
// ---------------------------------------------------------------------------
export async function api(path, body) {
  const res = await fetch(path, {
    method: body === undefined ? "GET" : "POST",
    headers: { "Content-Type": "application/json", ...(session.token ? { Authorization: "Bearer " + session.token } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  }).catch(() => null);
  if (!res) throw new Error("Can't reach the server. Check your connection.");
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && session.token) {
    setToken(null);
    session.user = null;
    clearCache();
  }
  // A 404 here means the page and the server are different versions (the app was just updated).
  if (res.status === 404) throw new Error("This part of the app isn't available right now. Reload the page and try again.");
  if (!res.ok) throw new Error(data.error || "Something went wrong.");
  return data;
}

// Runs a server call and shows its error as a toast. Returns null on error.
export async function attempt(path, body) {
  try { return await api(path, body); } catch (err) { toast(err.message, "error"); return null; }
}

// Cached GET: shows the last known data at once, then refreshes it in the background.
// Pages never wait on a blank screen: while there's no data yet they show placeholders.
const cache = new Map();
export function resource(path) {
  const r = $state({ data: cache.get(path) ?? null, loading: !cache.has(path), error: null });
  api(path)
    .then((d) => { cache.set(path, d); r.data = d; r.error = null; })
    .catch((e) => { r.error = e.message; })
    .finally(() => { r.loading = false; });
  return r;
}
export function prefetch(path) {
  if (!cache.has(path) && session.token) api(path).then((d) => cache.set(path, d)).catch(() => {});
}
export function invalidate(...prefixes) {
  for (const key of [...cache.keys()]) if (prefixes.some((p) => key.startsWith(p))) cache.delete(key);
}
function clearCache() { cache.clear(); }

// Majors. The major decides which courses Learn and the first visit list first, and which Physics lessons a player sees.
export const MAJORS = [["cs", "Computer Science"], ["be", "Biomedical Engineering"], ["ie", "Industrial Engineering"]];
export async function chooseMajor(major) {
  const r = await attempt("/api/major", { major });
  if (!r) return false;
  session.user = r.user;
  invalidate("/api/course", "/api/lesson", "/api/library");
  return true;
}

// How long the account stays signed in without being used (90, 135 or 180 days).
export async function chooseSessionDays(days) {
  const r = await attempt("/api/session-days", { days });
  if (!r) return false;
  session.user = r.user;
  return true;
}

// Also tells the player about a level up and any badge they just earned (REDESIGN 3.16b, 3.16d).
export async function refreshUser() {
  const { user, newBadges } = await api("/api/me");
  const before = session.user?.id === user.id ? session.user.level?.level : null;
  session.user = user;
  if (before && user.level && user.level.level > before) toast("Level up! You're now level " + user.level.level + ".");
  for (const b of newBadges || []) toast("New badge: " + b.label + ". Show it from Store → Badges.");
  return user;
}

export async function boot() {
  try {
    if (session.token) {
      await refreshUser();
      const { subjects } = await api("/api/subjects");
      session.subjects = subjects;
    }
  } catch {
    setToken(null);
    session.user = null;
  }
  session.ready = true;
}

export async function signedIn(token, user) {
  setToken(token);
  clearCache();
  session.user = user;
  await boot();
}

export async function signOut() {
  await attempt("/api/logout", {});
  setToken(null);
  clearCache();
  session.user = null;
  go("#/");
}

// Settings → Your data. proof: { password } for accounts, { confirm: "CLEAR" | "DELETE" } for guests.
// Afterwards this device's saved game choices go too (the theme stays) and the page reloads, so nothing old is
// left in memory: after Clear the app asks for the two free libraries again; after Delete it opens the welcome screen.
const DEVICE_KEYS = ["va-cards", "va-matching", "va-mnemonics", "va-quiz", "va-last", "va-vocab", "va-rules-seen"];
function restart() {
  try { DEVICE_KEYS.forEach((k) => localStorage.removeItem(k)); } catch { /* private mode */ }
  location.replace(location.pathname + "#/");
  location.reload();
}
export async function clearAccountData(proof) {
  await api("/api/account/clear", proof);
  restart();
}
export async function deleteAccount(proof) {
  await api("/api/account/delete", proof);
  setToken(null);
  restart();
}

// The game last started on this device (quiz | cards | matching | mnemonics), for Home's "Play now" (lib/lastGame.js).
export function rememberGame(game) {
  try { localStorage.setItem("va-last", game); } catch { /* private mode */ }
}

// ---------------------------------------------------------------------------
// Router: #/name/arg1/arg2
// ---------------------------------------------------------------------------
export const route = $state({ name: "", args: [] });
function readHash() {
  const [, name = "", ...args] = (location.hash || "#/").split("/");
  route.name = name;
  route.args = args.map(decodeURIComponent);
}
readHash();
addEventListener("hashchange", () => { readHash(); scrollTo({ top: 0 }); });
export function go(hash) { location.hash = hash; }

// ---------------------------------------------------------------------------
// Theme: system, light or dark
// ---------------------------------------------------------------------------
export const prefs = $state({ theme: localStorage.getItem("va-theme") || "system" });
const media = matchMedia("(prefers-color-scheme: dark)");
export function applyTheme() {
  const dark = prefs.theme === "dark" || (prefs.theme === "system" && media.matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}
media.addEventListener("change", applyTheme);
export function setTheme(t) {
  prefs.theme = t;
  localStorage.setItem("va-theme", t);
  // A short cross-fade instead of a hard flash, where the browser supports it.
  if (document.startViewTransition) document.startViewTransition(applyTheme);
  else applyTheme();
}

// ---------------------------------------------------------------------------
// Toasts
// ---------------------------------------------------------------------------
export const toasts = $state([]);
let toastId = 0;
export function toast(message, kind = "info") {
  const id = ++toastId;
  toasts.push({ id, message, kind });
  setTimeout(() => {
    const i = toasts.findIndex((t) => t.id === id);
    if (i !== -1) toasts.splice(i, 1);
  }, 3200);
}

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------
export const plural = (n, word) => n + " " + word + (n === 1 ? "" : "s");
// The search dialog (components/Search.svelte), opened from the search button by the coins or Ctrl/⌘ + K.
export const searchUI = $state({ open: false });
export const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform);
export function greeting() {
  const h = new Date().getHours();
  return h < 5 ? "Good night" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

// When a course is taken, for the player's major: "Year 1, Semester 2" (courses carry year and semester).
export const courseWhen = (c) => (c && c.year ? `Year ${c.year}, Semester ${c.semester}` : "");
