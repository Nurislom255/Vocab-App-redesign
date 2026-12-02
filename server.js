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
const G = require("./server/games");
const live = require("./server/live");

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "0.0.0.0";   // 127.0.0.1 = only Caddy on the same server can reach it
const PUBLIC = path.join(__dirname, "public");
const MIME = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".json": "application/json",
  ".webmanifest": "application/manifest+json",
};

function sendJson(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve) => {
    let raw = "";
    req.on("data", (c) => { raw += c; if (raw.length > 20000) req.destroy(); });
    req.on("end", () => { try { resolve(JSON.parse(raw || "{}")); } catch { resolve({}); } });
  });
}

function tokenOf(req, url) {
  const h = req.headers.authorization || "";
  if (h.startsWith("Bearer ")) return h.slice(7);
  return url.searchParams.get("token");
}

// Each route: [method, path, needsUser, handler(user, body, url, req, res)]
const routes = [
  ["POST", "/api/guest", false, (u, b) => {
    const { token, user } = P.createGuest(b.name);
    return { token, user: P.publicUser(user) };
  }],
  ["POST", "/api/login", false, (u, b) => {
    const { token, user } = P.login(b.username, b.password);
    return { token, user: P.publicUser(user) };
  }],
  ["POST", "/api/register", true, (u, b) => ({ user: P.publicUser(P.register(u, b.username, b.password, b.name)) })],
  ["POST", "/api/logout", true, (u, b, url, req) => { P.logout(tokenOf(req, url)); return { ok: true }; }],
  ["GET", "/api/me", true, (u) => ({ user: P.publicUser(u) })],
  ["GET", "/api/dashboard", true, (u) => P.dashboard(u)],

  ["GET", "/api/library", true, (u) => P.library(u)],
  ["POST", "/api/starter", true, (u, b) => ({ unlocked: P.chooseStarter(u, b.subjects) })],
  ["POST", "/api/unlock", true, (u, b) => ({ user: P.publicUser(P.buyLibrary(u, b.subject)) })],

  ["GET", "/api/search", true, (u, b, url) => P.searchWords(u.id, url.searchParams.get("q"))],
  ["GET", "/api/word", true, (u, b, url) => {
    const card = P.wordCard(u.id, url.searchParams.get("id"));
    if (!card) throw new P.UserError("That word doesn't exist.");
    return card;
  }],
  ["GET", "/api/favourites", true, (u) => ({ words: P.favourites(u.id) })],
  ["POST", "/api/favourites", true, (u, b) => ({ favourite: P.setFavourite(u.id, b.id, !!b.on) })],
  ["GET", "/api/leaderboard", true, (u, b, url) => P.leaderboard(url.searchParams.get("tab") || "weekly", u.id)],

  ["GET", "/api/learn", true, (u, b, url) => P.learnCards(u, url.searchParams.get("subject"))],
  ["POST", "/api/learn/review", true, (u, b) => P.reviewCard(u, b.id, b.knew)],
  ["POST", "/api/solo/start", true, (u, b) => G.soloStart(u, b.subject)],
  ["POST", "/api/solo/next", true, (u) => G.soloNext(u)],
  ["POST", "/api/solo/hint", true, (u, b) => G.soloHint(u, b.type)],
  ["POST", "/api/solo/answer", true, (u, b) => G.soloAnswer(u, b.choice, b.ms)],

  ["POST", "/api/pong", true, (u, b) => { live.pong(u.id, b.id); return { ok: true }; }],
  ["GET", "/api/room", true, (u) => ({ room: G.current(u) })],
  ["POST", "/api/play/bots", true, (u, b) => ({ code: G.playBots(u, b.mode, b.topics) })],
  ["POST", "/api/play/queue", true, (u, b) => G.joinQueue(u, b.mode, b.topics)],
  ["POST", "/api/play/cancel", true, (u) => { G.leaveQueue(u.id); return { ok: true }; }],
  ["POST", "/api/room/create", true, (u, b) => ({ code: G.createLobby(u, b.mode, b.topics) })],
  ["POST", "/api/room/join", true, (u, b) => ({ code: G.joinLobby(u, b.code) })],
  ["POST", "/api/room/settings", true, (u, b) => { G.lobbySettings(u, b); return { ok: true }; }],
  ["POST", "/api/room/start", true, (u) => { G.startLobby(u); return { ok: true }; }],
  ["POST", "/api/room/again", true, (u) => { G.backToLobby(u); return { ok: true }; }],
  ["POST", "/api/room/leave", true, (u) => { G.leave(u); return { ok: true }; }],
  ["POST", "/api/game/answer", true, (u, b) => G.answer(u, b.choice, b.ms)],
  ["POST", "/api/game/card", true, (u, b) => { G.chooseCard(u, b.id); return { ok: true }; }],
  ["POST", "/api/game/match", true, (u, b) => G.matchAttempt(u, b.word, b.def, b.ms)],
  ["GET", "/api/subjects", false, () => ({
    subjects: W.SUBJECTS.map((s) => ({ id: s.id, name: s.name, year: s.year, semester: s.semester, elective: s.elective, words: s.words.length })),
    modes: G.MODES,
  })],
];

async function handleApi(req, res, url) {
  if (url.pathname === "/api/stream" && req.method === "GET") {
    const user = P.userFromToken(tokenOf(req, url));
    if (!user) return sendJson(res, 401, { error: "Please sign in again." });
    live.open(user.id, req, res);
    const room = G.current(user);
    if (room) live.send(user.id, "room", room);
    return;
  }
  const route = routes.find((r) => r[0] === req.method && r[1] === url.pathname);
  if (!route) return sendJson(res, 404, { error: "Unknown request." });
  const body = req.method === "POST" ? await readBody(req) : {};
  let user = null;
  if (route[2]) {
    user = P.userFromToken(tokenOf(req, url));
    if (!user) return sendJson(res, 401, { error: "Please sign in again." });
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
  let file = decodeURIComponent(url.pathname);
  if (file === "/" || !path.extname(file)) file = "/index.html";      // the app handles its own pages
  const full = path.join(PUBLIC, file);
  if (!full.startsWith(PUBLIC)) { res.writeHead(403); return res.end(); }
  fs.readFile(full, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": MIME[path.extname(full)] || "application/octet-stream", "Cache-Control": "no-cache" });
    res.end(data);
  });
}

http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname.startsWith("/api/")) {
    handleApi(req, res, url).catch((err) => { console.error(err); sendJson(res, 500, { error: "Server error." }); });
  } else serveStatic(req, res, url);
}).listen(PORT, HOST, () => {
  console.log("VocabApp Online is running on http://localhost:" + PORT);
  console.log("Loaded " + W.WORDS.size + " dictionary words and " + W.SUBJECTS.length + " course libraries.");
});
