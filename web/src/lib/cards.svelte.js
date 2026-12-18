// cards.svelte.js - Card challenge state on the device: the live stream from the server (room updates,
// matchmaking status, connection pings) and the player's actions.
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { playPrefs, wordsOf } from "./playPrefs.svelte.js";
import { followRoom, kickedOut } from "./friendsRoom.js";
import { session, api, attempt, invalidate, refreshUser, rememberGame, toast } from "./app.svelte.js";

export const cards = $state({
  room: null,        // what the server lets this player see (see server/cards.js view())
  queue: null,       // matchmaking status while waiting for random players
  loaded: false,
  deadline: 0,       // performance.now() time when the current timer runs out
  shownAt: 0,        // performance.now() time when the current question arrived
  lastSetup: null,   // { mode, opponents, words } to play again with the same choices
});

let stream = null;
let lastQuestion = null;

function apply(room) {
  cards.room = room;
  if (!room) return;
  cards.deadline = performance.now() + room.timeLeftMs;
  const qid = room.question ? room.question.id : null;
  if (qid && qid !== lastQuestion) { lastQuestion = qid; cards.shownAt = performance.now(); }
  if (room.phase === "ended") { invalidate("/api/dashboard", "/api/leaderboard"); refreshUser().catch(() => {}); }
}

// Opens the live stream (once) and loads the current state.
export async function connect() {
  if (!stream && session.token) {
    stream = new EventSource("/api/stream?token=" + encodeURIComponent(session.token));
    stream.addEventListener("cards", (e) => { const d = JSON.parse(e.data); if (kickedOut(d) || followRoom(d)) apply(null); else apply(d); });
    stream.addEventListener("cardsQueue", (e) => { cards.queue = JSON.parse(e.data); });
    stream.addEventListener("ping", (e) => { api("/api/pong", { id: JSON.parse(e.data).id }).catch(() => {}); });
    // The stream says hello on every (re)connect. After a drop (phone in the background, server restart)
    // the room may have changed or closed meanwhile, so load it again.
    let first = true;
    stream.addEventListener("hello", () => { if (first) first = false; else load(); });
    // A friends room waiting in its lobby checks it still exists (twice a minute, and when the app comes back
    // to the front), so a closed room doesn't keep showing a code that no longer works.
    const waiting = () => cards.room && cards.room.kind === "friends" && cards.room.phase === "lobby";
    setInterval(() => { if (waiting() && document.visibilityState === "visible") load(true); }, 30000);
    document.addEventListener("visibilitychange", () => { if (waiting() && document.visibilityState === "visible") load(true); });
  }
  await load();
  cards.loaded = true;
}

async function load(check = false) {
  try {
    const r = await api("/api/cards");
    if (check && !r.room && cards.room) toast("This room has closed. Open a new one to play with friends.");
    apply(r.room);
    cards.queue = r.queue;
  } catch { /* shown as "not in a game" */ }
}

export function disconnect() {
  if (stream) { stream.close(); stream = null; }
}

// Starting a game. opponents: "bots" | "random" | "friends"
// words: { from: "general" | "courses", ids } for bots and friends. None: the word pick in Preferences (random players meet only players with the same pick).
// bots: whether bots may take empty seats in a game with random players (Preferences, REDESIGN 3P.6).
export async function startGame(mode, opponents, words = null, bots = playPrefs.cards.bots) {
  cards.lastSetup = { mode, opponents, words, bots };
  if (opponents === "bots") {
    const r = await attempt("/api/cards/bots", { mode, words });
    if (r) { cards.queue = null; apply(r.room); }
    if (r) rememberGame("cards");
  return !!r;
  }
  if (opponents === "random") {
    const r = await attempt("/api/cards/queue", { mode, bots, words: words || wordsOf("cards") });
    if (r && !r.started) { cards.room = null; cards.queue = r; }
    if (r) rememberGame("cards");
  return !!r;
  }
  const r = await attempt("/api/cards/create", { mode, words });
  if (r) apply(r.room);
  if (r) rememberGame("cards");
  return !!r;
}

export async function joinRoom(code) {
  const r = await attempt("/api/cards/join", { code });
  if (r) { cards.lastSetup = { mode: r.room.mode, opponents: "friends" }; apply(r.room); }
  return !!r;
}

export async function leaveGame() {
  await attempt("/api/cards/leave", {});
  cards.room = null;
  cards.queue = null;
}

export const skipWaiting = () => attempt("/api/cards/skip", {});
export const startRoom = () => attempt("/api/cards/start", {});
export const playAgainTogether = () => attempt("/api/cards/again", {});
export const throwCard = (body) => attempt("/api/cards/throw", body);
export function answer(choice) {
  return attempt("/api/cards/answer", { choice, ms: Math.round(performance.now() - cards.shownAt) });
}
