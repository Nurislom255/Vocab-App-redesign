// server.js - VocabApp Online. Plain Node.js 22+ (uses the built-in node:sqlite), no npm packages.
//   node server.js              -> http://localhost:3000
//   PORT=80 node server.js      -> the default web port (needs sudo, or the systemd service)
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const W = require("./server/words");
const P = require("./server/players");
const V = require("./server/vocab");
const Q = require("./server/quiz");
const live = require("./server/live");
const L = require("./server/lessons");
const C = require("./server/cards");
const M = require("./server/matching");
const N = require("./server/mnemonics");
const R = require("./server/rooms");
const stats = require("./server/stats");
const Notices = require("./server/notices");
const Feedback = require("./server/feedback");
const Flash = require("./server/flashcards");
const Looks = require("./server/looks");


const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "0.0.0.0";   // 127.0.0.1 = only Caddy on the same server can reach it
// The built Svelte app (web/ -> web/dist, made by "pnpm build").
const PUBLIC = path.join(__dirname, "web", "dist");
if (!fs.existsSync(path.join(PUBLIC, "index.html"))) console.warn("web/dist is missing. Run: pnpm install && pnpm build");
const MIME = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".ico": "image/x-icon", ".json": "application/json",
  ".webmanifest": "application/manifest+json", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf",
};

function sendJson(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  res.end(JSON.stringify(body));
}

// Reads a JSON body. Bodies over 20 KB are refused instead of leaving the request hanging.
function readBody(req) {
  return new Promise((resolve) => {
    let raw = "", tooBig = false;
    req.on("data", (c) => { if (tooBig) return; raw += c; if (raw.length > 20000) { tooBig = true; raw = ""; } });
    req.on("end", () => { if (tooBig) return resolve(null); try { const v = JSON.parse(raw || "{}"); resolve(v && typeof v === "object" ? v : {}); } catch { resolve({}); } });
    req.on("error", () => resolve(null));
  });
}

function tokenOf(req, url) {
  const h = req.headers.authorization || "";
  if (h.startsWith("Bearer ")) return h.slice(7);
  return url.searchParams.get("token");
}

// Limits on actions that cost the server work or can be abused: guessing passwords (each check takes the server
// about 50 ms, during which games wait) and making guest accounts. Counted per address (Caddy passes the visitor's
// address in X-Forwarded-For) and kept in memory: a restart forgets them, which is fine. The limits per address
// are generous, since a whole class may share one school connection; per username they are strict.
const hits = new Map();   // "kind|key" -> times
function clientIp(req) {
  const direct = req.socket.remoteAddress || "";
  const fwd = String(req.headers["x-forwarded-for"] || "").split(",").pop().trim();   // the entry Caddy added
  return (direct === "127.0.0.1" || direct === "::1" || direct === "::ffff:127.0.0.1") && fwd ? fwd : direct;
}
function limit(kind, key, max, windowMs, message) {
  const k = kind + "|" + key, t = Date.now();
  const list = (hits.get(k) || []).filter((x) => t - x < windowMs);
  if (list.length >= max) throw new P.UserError(message);
  list.push(t);
  hits.set(k, list);
}
setInterval(() => {
  const t = Date.now();
  for (const [k, list] of hits) if (!list.some((x) => t - x < 60 * 60 * 1000)) hits.delete(k);
}, 10 * 60 * 1000).unref();
const TRY_LATER = "Too many tries. Wait a few minutes and try again.";

// Each route: [method, path, needsUser, handler(user, body, url, req, res)]
const mnemoMode = (b) => (b && b.mode === "advanced" ? "advanced" : "standard");

// Takes a player out of every queue and live game (before their account is deleted), so the game's end doesn't
// try to save results for someone who no longer exists.
function removeFromGames(user) {
  for (const m of [C, M, N]) { try { m.leave(user); } catch (err) { console.error("leave failed:", err); } }
}

const routes = [
  ["POST", "/api/guest", false, (u, b, url, req) => {
    limit("guest", clientIp(req), 100, 60 * 60 * 1000, "Too many new players from this connection. Try again later.");
    const { token, user } = P.createGuest(b.name);
    return { token, user: P.publicUser(user) };
  }],
  ["POST", "/api/login", false, (u, b, url, req) => {
    limit("login", clientIp(req), 100, 15 * 60 * 1000, TRY_LATER);
    limit("login-name", String(b.username || "").trim().toLowerCase(), 10, 15 * 60 * 1000, TRY_LATER);
    const { token, user } = P.login(b.username, b.password);
    return { token, user: P.publicUser(user) };
  }],
  ["POST", "/api/register", true, (u, b) => {
    const { user, recoveryCode } = P.register(u, b.username, b.password, b.name);
    return { user: P.publicUser(user), recoveryCode };
  }],
  // Forgot password (REDESIGN 3.16a): limited like sign-in, per address and per username.
  ["POST", "/api/recover", false, (u, b, url, req) => {
    limit("login", clientIp(req), 100, 15 * 60 * 1000, TRY_LATER);
    limit("login-name", String(b.username || "").trim().toLowerCase(), 10, 15 * 60 * 1000, TRY_LATER);
    const { token, user, recoveryCode } = P.recover(b.username, b.code, b.password);
    return { token, user: P.publicUser(user), recoveryCode };
  }],
  ["POST", "/api/logout", true, (u, b, url, req) => { P.logout(tokenOf(req, url)); return { ok: true }; }],
  // newBadges: milestone badges reached since the last check (the app shows a toast for each).
  ["GET", "/api/me", true, (u) => { const newBadges = Looks.checkBadges(u); return { user: P.publicUser(u), newBadges }; }],
  // Store (REDESIGN 3.16e): avatar colors and icons, frames, name colors, win effects, badges.
  ["GET", "/api/store", true, (u) => Looks.store(u)],
  ["POST", "/api/store/buy", true, (u, b) => Looks.buy(u, b.id)],
  ["POST", "/api/store/use", true, (u, b) => Looks.use(u, b)],
  // Gifts and deductions from the admin page. The app asks every 45 s while open, so this also tells "online".
  ["GET", "/api/notices", true, (u) => ({ notices: Notices.unseen(u.id), changedAt: Notices.touched(u.id) })],
  ["POST", "/api/notices/seen", true, (u, b) => { Notices.markSeen(u.id, b.id); return { ok: true }; }],
  ["POST", "/api/notices/report", true, (u, b) => { Notices.report(u.id, b.id, b.text); return { ok: true }; }],
  // Bug reports and suggestions (the Feedback button): 10 an hour per player is plenty for a real person.
  ["POST", "/api/feedback", true, (u, b, url, req) => {
    limit("feedback", u.id, 10, 60 * 60 * 1000, "That's a lot of reports in a short time. Try again in a while, or message us on Telegram.");
    const context = { ...(b.context && typeof b.context === "object" ? b.context : {}), device: P.deviceLabel(req.headers["user-agent"]) };
    return { ok: true, ...Feedback.send(u, b.kind, b.text, context) };
  }],
  ["GET", "/api/devices", true, (u, b, url, req) => ({ devices: P.devices(u.id, tokenOf(req, url)) })],
  ["POST", "/api/devices/signout", true, (u, b, url, req) => { P.signOutDevice(u.id, tokenOf(req, url), b.id); return { devices: P.devices(u.id, tokenOf(req, url)) }; }],
  ["POST", "/api/devices/signout-others", true, (u, b, url, req) => { const n = P.signOutOthers(u.id, tokenOf(req, url)); return { signedOut: n, devices: P.devices(u.id, tokenOf(req, url)) }; }],
  ["POST", "/api/account/password", true, (u, b, url, req) => (limit("password", u.id, 10, 15 * 60 * 1000, TRY_LATER), { ok: true, signedOut: P.changePassword(u, tokenOf(req, url), b.current, b.next) })],
  ["POST", "/api/account/recovery", true, (u, b) => (limit("password", u.id, 10, 15 * 60 * 1000, TRY_LATER), { recoveryCode: P.newRecoveryCode(u, b.password) })],
  ["POST", "/api/account/clear", true, (u, b) => (limit("password", u.id, 10, 15 * 60 * 1000, TRY_LATER), { user: P.publicUser(P.clearData(u, b)) })],
  ["POST", "/api/account/delete", true, (u, b) => { limit("password", u.id, 10, 15 * 60 * 1000, TRY_LATER); removeFromGames(u); P.deleteAccount(u, b); return { ok: true }; }],
  ["GET", "/api/username-check", true, (u, b, url) => P.checkUsername(url.searchParams.get("u"))],
  ["GET", "/api/vocab", true, (u) => V.saved(u)],
  ["POST", "/api/vocab/update", true, (u) => V.update(u)],
  ["POST", "/api/name", true, (u, b) => ({ user: P.publicUser(P.setName(u, b.name)) })],
  // A new username: at most 5 changes a day, so names can't be churned through or held back for others.
  ["POST", "/api/username", true, (u, b) => {
    limit("username-change", u.id, 5, 24 * 60 * 60 * 1000, "You've changed your username a lot today. Try again tomorrow.");
    return { user: P.publicUser(P.setUsername(u, b.username)) };
  }],
  ["GET", "/api/dashboard", true, (u) => P.dashboard(u)],

  ["GET", "/api/library", true, (u) => {
    const lib = P.library(u), counts = L.countByCourse(u.major), passed = L.passedByCourse(u.id, u.major);
    lib.subjects.forEach((s) => { s.lessons = counts[s.id] || 0; s.lessonsPassed = passed[s.id] || 0; });
    return lib;
  }],
  ["POST", "/api/session-days", true, (u, b) => ({ user: P.publicUser(P.setSessionDays(u, b.days)) })],
  ["POST", "/api/major", true, (u, b) => {
    return { user: P.publicUser(P.setMajor(u, b.major, L.MAJORS)) };
  }],
  ["POST", "/api/starter", true, (u, b) => ({ unlocked: P.chooseStarter(u, b.subjects) })],
  ["POST", "/api/unlock", true, (u, b) => ({ user: P.publicUser(P.buyLibrary(u, b.subject)) })],

  ["GET", "/api/search", true, (u, b, url) => P.searchWords(u.id, url.searchParams.get("q"))],
  ["GET", "/api/saved", true, (u) => P.folders(u.id)],
  ["GET", "/api/saved/folder", true, (u, b, url) => P.folderWords(u.id, url.searchParams.get("id"))],
  ["GET", "/api/saved/word", true, (u, b, url) => ({ saved: P.savedIn(u.id, url.searchParams.get("id")) })],
  ["POST", "/api/saved/word", true, (u, b) => P.saveWord(u.id, b.word, b.folder, b.on !== false)],
  ["POST", "/api/saved/folder/new", true, (u, b) => ({ folder: P.createFolder(u.id, b.name).id, ...P.folders(u.id) })],
  ["POST", "/api/saved/folder/rename", true, (u, b) => { P.renameFolder(u.id, b.id, b.name); return P.folders(u.id); }],
  ["POST", "/api/saved/folder/delete", true, (u, b) => { P.deleteFolder(u.id, b.id); return P.folders(u.id); }],
  ["GET", "/api/leaderboard", true, (u, b, url) => P.leaderboard(url.searchParams.get("tab") || "weekly", u.id)],

  ["GET", "/api/course", true, (u, b, url) => {
    const s = W.SUBJECT_BY_ID.get(url.searchParams.get("id"));
    if (!s) throw new P.UserError("That course doesn't exist.");
    if (!P.unlockedIds(u.id).includes(s.id)) throw new P.UserError("Unlock this course first.");
    const at = W.placement(s.id, u.major) || s;
    return { id: s.id, name: s.name, year: at.year, semester: at.semester, weeks: L.courseLessons(u.id, s.id, u.major),
      needsMajor: !u.major && L.needsMajor(s.id) };
  }],
  ["GET", "/api/lesson", true, (u, b, url) => {
    const l = L.lesson(u.id, url.searchParams.get("id"), u.major);
    if (!l) throw new P.UserError("That lesson doesn't exist.");
    if (!P.unlockedIds(u.id).includes(l.course)) throw new P.UserError("Unlock this course first.");
    l.courseName = W.SUBJECT_BY_ID.get(l.course)?.name || l.course;
    return l;
  }],
  ["POST", "/api/lesson/answer", true, (u, b) => L.answer(u.id, b.id, b.q, b.choice, P)],
  ["POST", "/api/lesson/test", true, (u, b) => {
    const t = L.startTest(u.id, b.id, P);
    if (!P.unlockedIds(u.id).includes(t.course)) throw new P.UserError("Unlock this course first.");
    return t;
  }],
  ["POST", "/api/lesson/test/submit", true, (u, b) => L.submitTest(u.id, b.id, b.choices, P, u.major)],
  ["GET", "/api/quiz/options", true, (u) => Q.quizOptions(u)],
  // Flashcards (REDESIGN 5.4): 10 words of a course or a Saved folder; a flip gives a little XP.
  ["POST", "/api/flashcards", true, (u, b) => Flash.deal(u, { course: b.course, folder: b.folder }, b.skip)],
  ["POST", "/api/flashcards/flip", true, (u, b) => {
    limit("flip", u.id, 120, 60 * 1000, "Slow down a little.");
    return Flash.flip(u, b.uuid);
  }],
  ["POST", "/api/quiz/start", true, (u, b) => Q.quizStart(u, b)],
  ["POST", "/api/quiz/next", true, (u) => Q.quizNext(u)],
  ["POST", "/api/quiz/hint", true, (u, b) => Q.quizHint(u)],
  ["POST", "/api/quiz/answer", true, (u, b) => Q.quizAnswer(u, b.choice, b.ms)],

  ["POST", "/api/pong", true, (u, b) => { live.pong(u.id, b.id); return { ok: true }; }],
  // Card challenge
  ["GET", "/api/cards", true, (u) => ({ room: C.current(u), queue: C.queueStatus(u.id), modes: C.MODES, powers: C.POWERS })],
  ["GET", "/api/cards/sources", true, (u) => C.sources(u)],
  ["POST", "/api/cards/bots", true, (u, b) => ({ room: C.playBots(u, b.mode, b.words) })],
  ["POST", "/api/cards/queue", true, (u, b) => C.joinQueue(u, b.mode, b.bots !== false, b.words)],
  ["POST", "/api/cards/skip", true, (u) => C.skipQueue(u)],
  ["POST", "/api/cards/create", true, (u, b) => ({ room: C.createRoom(u, b.mode, b.words, b.bots === true) })],
  ["GET", "/api/rooms/find", true, (u, b, url) => R.findRoom(url.searchParams.get("code"))],
  // The host changes their friends room (3P.4): { game, mode, words, bots }, any of them. A new game moves the room.
  ["POST", "/api/rooms/settings", true, (u, b) => {
    const at = [["cards", C], ["matching", M], ["mnemonics", N]].find(([, g]) => g.current(u));
    if (!at) throw new P.UserError("You're not in a room.");
    if (b.game && b.game !== at[0]) return { room: R.moveRoom(u, at[0], String(b.game), b.mode) };
    const changes = {};
    for (const k of ["mode", "words", "bots", "locked"]) if (b[k] !== undefined) changes[k] = b[k];
    return { room: at[1].setRoom(u, changes) };
  }],
  // The host removes a player from their friends room before the game starts: { id }.
  ["POST", "/api/rooms/kick", true, (u, b) => {
    const at = [C, M, N].find((g) => g.current(u));
    if (!at) throw new P.UserError("You're not in a room.");
    return { room: at.kick(u, b.id) };
  }],
  ["POST", "/api/cards/join", true, (u, b) => ({ room: C.joinRoom(u, b.code) })],
  ["POST", "/api/cards/start", true, (u) => { C.startRoom(u); return { ok: true }; }],
  ["POST", "/api/cards/again", true, (u) => { C.again(u); return { ok: true }; }],
  ["POST", "/api/cards/leave", true, (u) => { C.leave(u); return { ok: true }; }],
  ["POST", "/api/cards/throw", true, (u, b) => C.throwCard(u, b)],
  ["POST", "/api/cards/answer", true, (u, b) => C.answer(u, String(b.choice || ""), b.ms, Q.fairTime)],
  ["GET", "/api/matching", true, (u) => ({ room: M.current(u), queue: M.queueStatus(u.id) })],
  ["GET", "/api/matching/sources", true, (u) => M.sources(u)],
  ["POST", "/api/matching/solo", true, (u, b) => ({ room: M.playSolo(u, "standard", b.words) })],
  ["POST", "/api/matching/bots", true, (u, b) => ({ room: M.playBots(u, "standard", b.words) })],
  ["POST", "/api/matching/queue", true, (u, b) => M.joinQueue(u, "standard", b.bots !== false, b.words)],
  ["POST", "/api/matching/skip", true, (u) => M.skipQueue(u)],
  ["POST", "/api/matching/create", true, (u, b) => ({ room: M.createRoom(u, "standard", b.words, b.bots === true) })],
  ["POST", "/api/matching/join", true, (u, b) => ({ room: M.joinRoom(u, b.code) })],
  ["POST", "/api/matching/start", true, (u) => { M.startRoom(u); return { ok: true }; }],
  ["POST", "/api/matching/again", true, (u) => { M.again(u); return { ok: true }; }],
  ["POST", "/api/matching/leave", true, (u) => { M.leave(u); return { ok: true }; }],
  ["POST", "/api/matching/try", true, (u, b) => M.tryPair(u, b, Q.fairTime)],
  // Mnemonics: two modes (standard | advanced), matchmaking keeps them apart.
  ["GET", "/api/mnemonics", true, (u) => ({ room: N.current(u), queue: N.queueStatus(u.id) })],
  ["GET", "/api/mnemonics/sources", true, (u) => N.sources(u)],
  ["POST", "/api/mnemonics/solo", true, (u, b) => ({ room: N.playSolo(u, mnemoMode(b), b.words) })],
  ["POST", "/api/mnemonics/bots", true, (u, b) => ({ room: N.playBots(u, mnemoMode(b), b.words) })],
  ["POST", "/api/mnemonics/queue", true, (u, b) => N.joinQueue(u, mnemoMode(b), b.bots !== false, b.words)],
  ["POST", "/api/mnemonics/skip", true, (u) => N.skipQueue(u)],
  ["POST", "/api/mnemonics/create", true, (u, b) => ({ room: N.createRoom(u, mnemoMode(b), b.words, b.bots === true) })],
  ["POST", "/api/mnemonics/join", true, (u, b) => ({ room: N.joinRoom(u, b.code) })],
  ["POST", "/api/mnemonics/start", true, (u) => { N.startRoom(u); return { ok: true }; }],
  ["POST", "/api/mnemonics/again", true, (u) => { N.again(u); return { ok: true }; }],
  ["POST", "/api/mnemonics/leave", true, (u) => { N.leave(u); return { ok: true }; }],
  ["POST", "/api/mnemonics/ready", true, (u) => N.ready(u)],
  ["POST", "/api/mnemonics/answer", true, (u, b) => N.answerQuestion(u, b, Q.fairTime)],
  ["GET", "/api/subjects", false, () => ({
    subjects: W.SUBJECTS.map((s) => ({ id: s.id, name: s.name, year: s.year, semester: s.semester, elective: s.elective, words: s.words.length })),
  })],
];

async function handleApi(req, res, url) {
  if (url.pathname === "/api/stream" && req.method === "GET") {
    const user = P.userFromToken(tokenOf(req, url));
    if (!user) return sendJson(res, 401, { error: "Please sign in again." });
    stats.seen(user.id);
    live.open(user.id, req, res);
    const cards = C.current(user);
    if (cards) live.send(user.id, "cards", cards);
    const matching = M.current(user);
    if (matching) live.send(user.id, "matching", matching);
    const mnemonics = N.current(user);
    if (mnemonics) live.send(user.id, "mnemonics", mnemonics);
    return;
  }
  const route = routes.find((r) => r[0] === req.method && r[1] === url.pathname);
  if (!route) return sendJson(res, 404, { error: "Unknown request." });
  const body = req.method === "POST" ? await readBody(req) : {};
  if (body === null) return sendJson(res, 413, { error: "That request is too large." });
  let user = null;
  if (route[2]) {
    user = P.userFromToken(tokenOf(req, url));
    if (!user) return sendJson(res, 401, { error: "Please sign in again." });
    stats.seen(user.id);
    P.noteSession(tokenOf(req, url), req.headers["user-agent"]);
  }
  try {
    sendJson(res, 200, (await route[3](user, body, url, req, res)) || { ok: true });
  } catch (err) {
    if (err instanceof P.UserError) return sendJson(res, 400, { error: err.message });
    console.error(err);
    sendJson(res, 500, { error: "Something went wrong on the server." });
  }
}

function serveStatic(req, res, url) {
  let file;
  try { file = decodeURIComponent(url.pathname); } catch { res.writeHead(400); return res.end("Bad request"); }
  if (file === "/" || !path.extname(file)) file = "/index.html";      // the app handles its own pages
  const full = path.join(PUBLIC, file);
  if (!full.startsWith(PUBLIC + path.sep)) { res.writeHead(403); return res.end(); }
  fs.readFile(full, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    // Files in /assets have a content hash in their name, so browsers may keep them for a year.
    const cache = file.startsWith("/assets/") ? "public, max-age=31536000, immutable" : "no-cache";
    res.writeHead(200, { "Content-Type": MIME[path.extname(full)] || "application/octet-stream", "Cache-Control": cache });
    res.end(data);
  });
}

// Remove data nobody reads any more (old guests, unused sessions, old game rows and XP rows): now and every 6 hours.
function runCleanup() {
  try {
    const n = P.cleanup();
    if (Object.values(n).some(Boolean)) console.log("Cleanup:", JSON.stringify(n));
  } catch (err) { console.error("Cleanup failed:", err); }
}
runCleanup();
setInterval(runCleanup, 6 * 60 * 60 * 1000).unref();

// The admin page: only on 127.0.0.1 inside the server, reached over an SSH tunnel (see DEPLOY.md). Never public.
require("./server/admin").start({ removeFromGames });

// One bad request must never stop the server (and every game running on it).
http.createServer((req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    if (url.pathname.startsWith("/api/")) {
      handleApi(req, res, url).catch((err) => { console.error(err); sendJson(res, 500, { error: "Server error." }); });
    } else serveStatic(req, res, url);
  } catch (err) {
    console.error("bad request:", req.method, String(req.url).slice(0, 200), err.message);
    if (!res.headersSent) { res.writeHead(400); res.end("Bad request"); }
  }
}).listen(PORT, HOST, () => {
  console.log("VocabApp Online is running on http://localhost:" + PORT);
  console.log("Loaded " + W.WORDS.size + " dictionary words and " + W.SUBJECTS.length + " course libraries.");
});
