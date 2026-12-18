// matching.svelte.js - Matching state on the device: the live stream from the server (room updates and
// matchmaking status) and the player's actions.
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { playPrefs, wordsOf } from "./playPrefs.svelte.js";
import { followRoom, kickedOut } from "./friendsRoom.js";
import { session, api, attempt, invalidate, refreshUser, rememberGame, toast } from "./app.svelte.js";

export const matching = $state({
  room: null,        // what the server lets this player see (see server/matching.js view())
  queue: null,       // matchmaking status while waiting for random players
  loaded: false,
  deadline: 0,       // performance.now() time when the current timer runs out
  openedAt: 0,       // performance.now() time when the board opened
  lastSetup: null,   // { opponents, words } to play again with the same choices
});

let stream = null;
let lastPhase = null;

function apply(room) {
  matching.room = room;
  if (!room) { lastPhase = null; return; }
  matching.deadline = performance.now() + room.timeLeftMs;
  if (room.phase === "play" && lastPhase !== "play") matching.openedAt = performance.now() - (room.limitMs - room.timeLeftMs);
  lastPhase = room.phase;
  if (room.phase === "ended") { invalidate("/api/dashboard", "/api/leaderboard", "/api/matching/sources"); refreshUser().catch(() => {}); }
}

// Opens the live stream (once) and loads the current state.
export async function connect() {
  if (!stream && session.token) {
    stream = new EventSource("/api/stream?token=" + encodeURIComponent(session.token));
    stream.addEventListener("matching", (e) => { const d = JSON.parse(e.data); if (kickedOut(d) || followRoom(d)) apply(null); else apply(d); });
    stream.addEventListener("matchingQueue", (e) => { matching.queue = JSON.parse(e.data); });
    stream.addEventListener("ping", (e) => { api("/api/pong", { id: JSON.parse(e.data).id }).catch(() => {}); });
    // The stream says hello on every (re)connect. After a drop (phone in the background, server restart)
    // the room may have changed or closed meanwhile, so load it again.
    let first = true;
    stream.addEventListener("hello", () => { if (first) first = false; else load(); });
    // A friends room waiting in its lobby checks it still exists (twice a minute, and when the app comes back
    // to the front), so a closed room doesn't keep showing a code that no longer works.
    const waiting = () => matching.room && matching.room.kind === "friends" && matching.room.phase === "lobby";
    setInterval(() => { if (waiting() && document.visibilityState === "visible") load(true); }, 30000);
    document.addEventListener("visibilitychange", () => { if (waiting() && document.visibilityState === "visible") load(true); });
  }
  await load();
  matching.loaded = true;
}

async function load(check = false) {
  try {
    const r = await api("/api/matching");
    if (check && !r.room && matching.room) toast("This room has closed. Open a new one to play with friends.");
    apply(r.room);
    matching.queue = r.queue;
  } catch { /* shown as "not in a game" */ }
}

export function disconnect() {
  if (stream) { stream.close(); stream = null; }
}

// opponents: "solo" | "bots" | "random" | "friends". words: { from, ids }; none: the pick in Preferences (random players meet only players with the same pick).
// bots: whether bots may take empty seats in a game with random players (Preferences, REDESIGN 3P.6).
export async function startMatching(opponents, words = null, bots = playPrefs.matching.bots) {
  matching.lastSetup = { opponents, words, bots };
  if (opponents === "random") {
    const r = await attempt("/api/matching/queue", { bots, words: words || wordsOf("matching") });
    if (r && !r.started) { matching.room = null; matching.queue = r; }
    if (r) rememberGame("matching");
  return !!r;
  }
  const path = { solo: "/api/matching/solo", bots: "/api/matching/bots", friends: "/api/matching/create" }[opponents];
  const r = await attempt(path, { words });
  if (r) { matching.queue = null; apply(r.room); }
  if (r) rememberGame("matching");
  return !!r;
}

export async function joinMatching(code) {
  const r = await attempt("/api/matching/join", { code });
  if (r) { matching.lastSetup = { opponents: "friends" }; apply(r.room); }
  return !!r;
}

export async function leaveMatching() {
  await attempt("/api/matching/leave", {});
  matching.room = null;
  matching.queue = null;
}

export const skipWaiting = () => attempt("/api/matching/skip", {});
export const startRoom = () => attempt("/api/matching/start", {});
export const playAgainTogether = () => attempt("/api/matching/again", {});

// One try. Answers come back right away; the stream brings everyone's progress.
export async function tryPair(word, meaning) {
  try {
    return await api("/api/matching/try", { word, meaning, ms: Math.round(performance.now() - matching.openedAt) });
  } catch (e) {
    return { error: e.message };
  }
}
