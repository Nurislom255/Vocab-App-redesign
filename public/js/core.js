// core.js - shared pieces: talking to the server, the live stream, page routing, small UI helpers.
// Drafted with help from Claude (AI); reviewed and modified by the team.

export const state = {
  token: localStorage.getItem("va-token") || null,
  user: null,
  subjects: [],          // all 15 libraries
  room: null,            // current multiplayer room (from the live stream)
  queue: null,           // random matchmaking status
};

// ---------------------------------------------------------------------------
// Server calls
// ---------------------------------------------------------------------------
export async function api(path, body) {
  const res = await fetch(path, {
    method: body === undefined ? "GET" : "POST",
    headers: { "Content-Type": "application/json", ...(state.token ? { Authorization: "Bearer " + state.token } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  }).catch(() => null);
  if (!res) throw new Error("Can't reach the server. Check your connection.");
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && state.token) {
    setToken(null);
    location.hash = "#/";
    location.reload();
  }
  if (!res.ok) throw new Error(data.error || "Something went wrong.");
  return data;
}

// Runs a server call and shows its error as a toast. Returns null on error.
export async function attempt(path, body) {
  try { return await api(path, body); } catch (err) { toast(err.message, "error"); return null; }
}

export function setToken(token) {
  state.token = token;
  try { token ? localStorage.setItem("va-token", token) : localStorage.removeItem("va-token"); } catch { /* private mode */ }
}

export async function refreshUser() {
  const { user } = await api("/api/me");
  state.user = user;
  emit("user");
  return user;
}

// ---------------------------------------------------------------------------
// Live stream: game rooms, matchmaking updates, and connection-delay pings
// ---------------------------------------------------------------------------
let stream = null;
export function connectStream() {
  if (stream) stream.close();
  if (!state.token) return;
  stream = new EventSource("/api/stream?token=" + state.token);
  stream.addEventListener("ping", (e) => {
    const { id } = JSON.parse(e.data);
    fetch("/api/pong", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + state.token },
      body: JSON.stringify({ id }) }).catch(() => {});
  });
  stream.addEventListener("room", (e) => {
    state.room = JSON.parse(e.data);
    state.queue = null;
    emit("room");
    if (!location.hash.startsWith("#/game")) location.hash = "#/game";
  });
  stream.addEventListener("queue", (e) => { state.queue = JSON.parse(e.data); emit("queue"); });
}

// ---------------------------------------------------------------------------
// Tiny event bus so views can react to changes
// ---------------------------------------------------------------------------
const listeners = {};
export function on(name, fn) { (listeners[name] ||= new Set()).add(fn); return () => listeners[name].delete(fn); }
export function emit(name) { (listeners[name] || []).forEach((fn) => fn()); }

// ---------------------------------------------------------------------------
// DOM helper: el("div", { class: "x", onclick }, children...). Text is always safe (textContent).
// ---------------------------------------------------------------------------
export function el(tag, attrs, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
    else if (k === "html") node.innerHTML = v;            // only for our own icons
    else if (k === "style" && typeof v === "object") Object.assign(node.style, v);
    else node.setAttribute(k, v === true ? "" : v);
  }
  for (const c of children.flat(Infinity)) {
    if (c === null || c === undefined || c === false) continue;
    node.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return node;
}

export function toast(message, kind = "info") {
  const box = document.getElementById("toast");
  box.textContent = message;
  box.className = "toast show " + kind;
  clearTimeout(toast.t);
  toast.t = setTimeout(() => { box.className = "toast"; }, 3400);
}

export const icon = (name, size = 18) => el("span", { class: "icon", "aria-hidden": "true", html: ICONS[name].replace("<svg", `<svg width="${size}" height="${size}"`) });

const s = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
export const ICONS = {
  search: s('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  star: s('<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'),
  starFill: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
  lock: s('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
  unlock: s('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/>'),
  coin: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" fill="#E4B547" stroke="#B5862A" stroke-width="1.5"/><circle cx="12" cy="12" r="5.5" fill="none" stroke="#B5862A" stroke-width="1.5"/></svg>',
  flame: s('<path d="M12 21c4 0 7-2.7 7-6.6 0-3.6-2.6-5.6-4.2-8.4-.5 2.2-1.6 3.4-3 4.3.2-2.9-1-5.6-3.3-7.3-.2 3.5-3.5 6-3.5 10.6C5 18.3 8 21 12 21z"/>'),
  trophy: s('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>'),
  cards: s('<rect x="3" y="6" width="12" height="15" rx="2"/><path d="M9 3h10a2 2 0 0 1 2 2v13"/>'),
  bolt: s('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
  link: s('<path d="M9 7H6a3 3 0 0 0 0 6h3M15 7h3a3 3 0 0 1 0 6h-3M8 10h8"/>'),
  book: s('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>'),
  grid: s('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
  user: s('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  users: s('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>'),
  bot: s('<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M9 14h.01M15 14h.01"/>'),
  globe: s('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
  moon: s('<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>'),
  sun: s('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  check: s('<path d="m5 12 5 5 9-10"/>'),
  x: s('<path d="M6 6l12 12M18 6 6 18"/>'),
  arrow: s('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  back: s('<path d="M19 12H5M11 18l-6-6 6-6"/>'),
  target: s('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),
  chart: s('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  door: s('<path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5M10 17l5-5-5-5M15 12H3"/>'),
};

// ---------------------------------------------------------------------------
// Router: #/path/arg -> view
// ---------------------------------------------------------------------------
const views = {};
let cleanup = null;
export function route(name, render) { views[name] = render; }

export async function navigate() {
  const [, name = "", ...args] = (location.hash || "#/").split("/");
  const view = views[name] || views[""];
  if (cleanup) { try { cleanup(); } catch { /* ignore */ } cleanup = null; }
  const main = document.getElementById("main");
  document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === (name || "home")));
  try {
    cleanup = (await view(main, ...args)) || null;
  } catch (err) {
    main.replaceChildren(el("div", { class: "page" }, el("p", { class: "empty" }, err.message)));
  }
  main.focus({ preventScroll: true });
}

// ---------------------------------------------------------------------------
// Small formatting helpers
// ---------------------------------------------------------------------------
export const subjectName = (id) => (state.subjects.find((x) => x.id === id) || {}).name || id;
export const plural = (n, word) => n + " " + word + (n === 1 ? "" : "s");
export function timeAgo(ms) {
  const sec = Math.round((Date.now() - ms) / 1000);
  if (sec < 60) return "just now";
  if (sec < 3600) return Math.round(sec / 60) + " min ago";
  if (sec < 86400) return Math.round(sec / 3600) + " h ago";
  return Math.round(sec / 86400) + " d ago";
}
export const coinChip = (n) => el("span", { class: "coin-chip" }, icon("coin", 16), String(n));
export const MODE_NAMES = { quiz: "Quiz race", cards: "Card challenge", matching: "Matching", solo: "Practice quiz" };
