// mnemonics.svelte.js - Mnemonics state on the device: the live stream from the server (room updates and
// matchmaking status) and the player's actions.
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { playPrefs, wordsOf } from "./playPrefs.svelte.js";
import { followRoom, kickedOut } from "./friendsRoom.js";
import { session, api, attempt, invalidate, refreshUser, rememberGame, toast } from "./app.svelte.js";

export const mnemonics = $state({
  room: null,        // what the server lets this player see (see server/mnemonics.js view())
  queue: null,       // matchmaking status while waiting for random players
  loaded: false,
  deadline: 0,       // performance.now() time when the room's timer runs out
  studyEnds: 0,      // performance.now() time when the study time runs out
  qDeadline: 0,      // performance.now() time when the current question runs out
  qShownAt: 0,       // performance.now() time when the current question appeared
  lastSetup: null,   // { opponents, mode, words } to play again with the same choices
});

let stream = null;
let lastQ = null;

function apply(room) {
  mnemonics.room = room;
  if (!room) { lastQ = null; return; }
  const t = performance.now();
  mnemonics.deadline = t + room.timeLeftMs;
  mnemonics.studyEnds = t + room.studyLeftMs;
  const q = room.question;
  if (q && q.seq !== lastQ) {
    lastQ = q.seq;
    mnemonics.qShownAt = t + q.startsInMs - (room.questionMs - q.leftMs);
    mnemonics.qDeadline = mnemonics.qShownAt + room.questionMs;
  }
  if (room.phase === "ended") { invalidate("/api/dashboard", "/api/leaderboard", "/api/mnemonics/sources"); refreshUser().catch(() => {}); }
}

// Opens the live stream (once) and loads the current state.
export async function connect() {
  if (!stream && session.token) {
    stream = new EventSource("/api/stream?token=" + encodeURIComponent(session.token));
    stream.addEventListener("mnemonics", (e) => { const d = JSON.parse(e.data); if (kickedOut(d) || followRoom(d)) apply(null); else apply(d); });
    stream.addEventListener("mnemonicsQueue", (e) => { mnemonics.queue = JSON.parse(e.data); });
    stream.addEventListener("ping", (e) => { api("/api/pong", { id: JSON.parse(e.data).id }).catch(() => {}); });
    // The stream says hello on every (re)connect. After a drop (phone in the background, server restart)
    // the room may have changed or closed meanwhile, so load it again.
    let first = true;
    stream.addEventListener("hello", () => { if (first) first = false; else load(); });
    // A friends room waiting in its lobby checks it still exists (twice a minute, and when the app comes back
    // to the front), so a closed room doesn't keep showing a code that no longer works.
    const waiting = () => mnemonics.room && mnemonics.room.kind === "friends" && mnemonics.room.phase === "lobby";
    setInterval(() => { if (waiting() && document.visibilityState === "visible") load(true); }, 30000);
    document.addEventListener("visibilitychange", () => { if (waiting() && document.visibilityState === "visible") load(true); });
  }
  await load();
  mnemonics.loaded = true;
}

async function load(check = false) {
  try {
    const r = await api("/api/mnemonics");
    if (check && !r.room && mnemonics.room) toast("This room has closed. Open a new one to play with friends.");
    apply(r.room);
    mnemonics.queue = r.queue;
  } catch { /* shown as "not in a game" */ }
}

export function disconnect() {
  if (stream) { stream.close(); stream = null; }
}

// opponents: "solo" | "bots" | "random" | "friends"; mode: "standard" | "advanced";
// words: { from, ids }; none: the pick in Preferences (random players meet only players with the same pick).
// bots: whether bots may take empty seats in a game with random players (Preferences, REDESIGN 3P.6).
export async function startMnemonics(opponents, mode, words = null, bots = playPrefs.mnemonics.bots) {
  mnemonics.lastSetup = { opponents, mode, words, bots };
  if (opponents === "random") {
    const r = await attempt("/api/mnemonics/queue", { mode, bots, words: words || wordsOf("mnemonics") });
    if (r && !r.started) { mnemonics.room = null; mnemonics.queue = r; }
    if (r) rememberGame("mnemonics");
  return !!r;
  }
  const path = { solo: "/api/mnemonics/solo", bots: "/api/mnemonics/bots", friends: "/api/mnemonics/create" }[opponents];
  const r = await attempt(path, { mode, words });
  if (r) { mnemonics.queue = null; apply(r.room); }
  if (r) rememberGame("mnemonics");
  return !!r;
}

export async function joinMnemonics(code) {
  const r = await attempt("/api/mnemonics/join", { code });
  if (r) { mnemonics.lastSetup = { opponents: "friends" }; apply(r.room); }
  return !!r;
}

export async function leaveMnemonics() {
  await attempt("/api/mnemonics/leave", {});
  mnemonics.room = null;
  mnemonics.queue = null;
}

export const skipWaiting = () => attempt("/api/mnemonics/skip", {});
export const startRoom = () => attempt("/api/mnemonics/start", {});
export const playAgainTogether = () => attempt("/api/mnemonics/again", {});
export const doneStudying = () => attempt("/api/mnemonics/ready", {});

// One answer. The reply says whether it was right; the stream brings the next question.
export async function answerQuestion(seq, option) {
  try {
    return await api("/api/mnemonics/answer", { seq, option, ms: Math.round(performance.now() - mnemonics.qShownAt) });
  } catch (e) {
    return { error: e.message };
  }
}
