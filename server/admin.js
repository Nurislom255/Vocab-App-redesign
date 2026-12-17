// admin.js - the admin page. It listens ONLY on 127.0.0.1 (port ADMIN_PORT, default 3001) inside the server, so it
// is never reachable from the internet: Caddy forwards vocabapp.tech to port 3000 only, and AWS keeps 3001 closed.
// You open it through an SSH tunnel (see DEPLOY.md), so your SSH key is the login. There are no admin accounts.
//
// Extra guards for a page on localhost, against other websites open in your browser while the tunnel is up:
//  - the Host header must be localhost / 127.0.0.1 (stops DNS-rebinding sites from talking to it);
//  - changes are POSTs with a JSON body and, if the browser sends one, an Origin on localhost (stops cross-site forms);
//  - no CORS headers, a strict Content-Security-Policy, and the page can't be framed.
// Every change is written to admin_log.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { one, all, run } = require("./db");
const P = require("./players");
const live = require("./live");
const stats = require("./stats");
const Notices = require("./notices");
const Manage = require("./manage");
const Looks = require("./looks");
const Feedback = require("./feedback");

const PORT = Number(process.env.ADMIN_PORT) || 3001;
const HOST = "127.0.0.1";                    // fixed on purpose: never 0.0.0.0
const DIR = path.join(__dirname, "admin");
const FILES = { "/": ["index.html", "text/html; charset=utf-8"], "/admin.js": ["admin.js", "text/javascript; charset=utf-8"],
  "/admin.css": ["admin.css", "text/css; charset=utf-8"] };
const DAY = 24 * 60 * 60 * 1000;
const LOCAL = new Set(["localhost", "127.0.0.1", "[::1]"]);

const HEADERS = {
  "Cache-Control": "no-store",
  "X-Frame-Options": "DENY",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Content-Security-Policy": "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self'; form-action 'none'; frame-ancestors 'none'; base-uri 'none'",
};

class AdminError extends Error {}

function hostname(value) {
  try { return new URL("http://" + value).hostname; } catch { return ""; }
}
function sendJson(res, status, body) {
  res.writeHead(status, { ...HEADERS, "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}
function readJson(req) {
  return new Promise((resolve) => {
    let raw = "";
    req.on("data", (c) => { raw += c; if (raw.length > 5000) req.destroy(); });
    req.on("end", () => { try { resolve(JSON.parse(raw || "{}")); } catch { resolve(null); } });
    req.on("error", () => resolve(null));
  });
}
function logAction(action, userId, detail = "") {
  run("INSERT INTO admin_log (at, action, user_id, detail) VALUES (?, ?, ?, ?)", Date.now(), action, userId ?? null, detail);
}
function userOr404(id) {
  const u = P.getUser(Number(id));
  if (!u) throw new AdminError("That user no longer exists.");
  return u;
}
// A readable temporary password: 12 characters without look-alikes (0/O, 1/l/I).
function tempPassword() {
  const abc = "abcdefghjkmnpqrstuvwxyz23456789";
  return Array.from(crypto.randomBytes(12), (b) => abc[b % abc.length]).join("").replace(/(.{4})(?!$)/g, "$1-");
}

const isOnline = (id) => stats.isOnline(id) || live.isOnline(id);
const amounts = (coins, xp) => [coins ? Math.abs(coins) + " coins" : "", xp ? Math.abs(xp) + " XP" : ""].filter(Boolean).join(" and ");
const LAST_ACTIVE = "(SELECT MAX(COALESCE(s.used_at, s.created_at)) FROM sessions s WHERE s.user_id = u.id)";

function overview() {
  const now = Date.now();
  const count = (sql, ...a) => one(sql, ...a).n;
  return {
    accounts: count("SELECT COUNT(*) AS n FROM users WHERE is_guest = 0"),
    guests: count("SELECT COUNT(*) AS n FROM users WHERE is_guest = 1"),
    newAccounts7d: count("SELECT COUNT(*) AS n FROM users WHERE is_guest = 0 AND created_at >= ?", now - 7 * DAY),
    active24h: count("SELECT COUNT(DISTINCT user_id) AS n FROM sessions WHERE created_at >= ?", now - DAY),
    online: stats.onlineCount(),
    openReports: Notices.openReports(),
    openFeedback: Feedback.openCount(),
    games24h: count("SELECT COUNT(*) AS n FROM games WHERE played_at >= ?", now - DAY),
    games7d: count("SELECT COUNT(*) AS n FROM games WHERE played_at >= ?", now - 7 * DAY),
    lessonsPassed: count("SELECT COUNT(*) AS n FROM lesson_tests WHERE passed_at IS NOT NULL"),
  };
}

function users(url) {
  const q = (url.searchParams.get("q") || "").trim().toLowerCase();
  const kind = url.searchParams.get("kind") || "accounts";
  const offset = Math.max(0, Number(url.searchParams.get("offset")) || 0);
  const where = [], args = [];
  if (kind === "accounts") where.push("u.is_guest = 0");
  else if (kind === "guests") where.push("u.is_guest = 1");
  if (q) {
    where.push("(LOWER(u.name) LIKE ? OR u.username LIKE ?)");
    const like = "%" + q.replace(/^@/, "").replace(/[%_\\]/g, (c) => "\\" + c) + "%";
    args.push(like, like);
  }
  const sqlWhere = where.length ? "WHERE " + where.join(" AND ").replace(/LIKE \?/g, "LIKE ? ESCAPE '\\'") : "";
  const total = one("SELECT COUNT(*) AS n FROM users u " + sqlWhere, ...args).n;
  const rows = all(`SELECT u.id, u.name, u.username, u.is_guest, u.created_at, u.total_xp, u.coins, u.games_played,
      u.blocked_at, ${LAST_ACTIVE} AS last_active, (SELECT COUNT(*) FROM sessions s WHERE s.user_id = u.id) AS devices
      FROM users u ${sqlWhere} ORDER BY COALESCE(last_active, u.created_at) DESC, u.id DESC LIMIT 50 OFFSET ?`, ...args, offset);
  return {
    total, offset,
    rows: rows.map((r) => ({ id: r.id, name: r.name, username: r.username, guest: !!r.is_guest, createdAt: r.created_at,
      lastActive: r.last_active, devices: r.devices, xp: r.total_xp, coins: r.coins, games: r.games_played, online: !r.blocked_at && isOnline(r.id),
      blocked: !!r.blocked_at })),
  };
}

function user(url) {
  const u = userOr404(url.searchParams.get("id"));
  const n = (sql) => one(sql, u.id).n;
  return {
    id: u.id, name: u.name, username: u.username, guest: !!u.is_guest, createdAt: u.created_at, major: u.major,
    xp: u.total_xp, coins: u.coins, rating: u.rating, games: u.games_played, streak: Manage.currentStreak(u), lastDay: u.last_day,
    online: !u.blocked_at && isOnline(u.id), blockedAt: u.blocked_at, blockedReason: u.blocked_reason,
    mastered: n("SELECT COUNT(*) AS n FROM word_stats WHERE user_id = ? AND mastered = 1"),
    lessonsPassed: n("SELECT COUNT(*) AS n FROM lesson_tests WHERE user_id = ? AND passed_at IS NOT NULL"),
    savedWords: n("SELECT COUNT(*) AS n FROM saved_words s JOIN folders f ON f.id = s.folder_id WHERE f.user_id = ?"),
    libraries: P.unlockedIds(u.id),
    // Sessions only by when they were last used: tokens never leave the server.
    devices: all("SELECT device, COALESCE(used_at, created_at) AS used FROM sessions WHERE user_id = ? ORDER BY used DESC", u.id)
      .map((s) => ({ device: s.device || "Unknown device", used: s.used })),
    recent: all("SELECT mode, opponents, score, place, players, xp, played_at FROM games WHERE user_id = ? ORDER BY played_at DESC LIMIT 10", u.id),
    log: all("SELECT at, action, detail FROM admin_log WHERE user_id = ? ORDER BY at DESC LIMIT 20", u.id),
    notices: all("SELECT at, coins, xp, text, reason, seen_at, report_at, resolution FROM notices WHERE user_id = ? ORDER BY at DESC LIMIT 10", u.id),
  };
}

function start({ removeFromGames }) {
  const actions = {
    "/api/signout": (b) => {
      const u = userOr404(b.id);
      const n = P.signOutAll(u.id);
      logAction("sign out everywhere", u.id, n + " session(s) · " + (u.username ? "@" + u.username : u.name));
      return { ok: true, sessions: n };
    },
    "/api/reset-password": (b) => {
      const u = userOr404(b.id);
      if (u.is_guest) throw new AdminError("Guests have no password.");
      const password = tempPassword();
      P.setPassword(u.id, password);
      logAction("reset password", u.id, "@" + u.username + " · signed out everywhere");   // the password itself is never logged
      return { ok: true, password };
    },
    "/api/adjust": (b) => {
      const u = userOr404(b.id);
      const n = Notices.adjust(u.id, b.coins, b.xp, b.reason);
      Notices.touch(u.id);
      const name = u.username ? "@" + u.username : "guest " + u.name;
      logAction(n.coins > 0 || n.xp > 0 ? "gift" : "deduction", u.id,
        (n.coins > 0 || n.xp > 0 ? "+" : "−") + amounts(n.coins, n.xp) + " · " + name + (n.reason ? " · " + n.reason : ""));
      return { ok: true, ...n };
    },
    "/api/report/resolve": (b) => {
      const { notice, gift } = Notices.resolve(b.id, !!b.refund);
      logAction(gift ? "report refunded" : "report dismissed", notice.user_id,
        "report #" + notice.id + (gift ? " · +" + amounts(gift.coins, gift.xp) : ""));
      return { ok: true };
    },
    // Feedback tab: mark a bug report or suggestion done (or open again), optionally with a reply to the player.
    "/api/feedback/close": (b) => {
      const f = Feedback.close(b.id, b.done !== false, b.reply, (userId, fb, reply) => { Notices.reply(userId, fb.id, reply); Notices.touch(userId); });
      const who = f.username ? "@" + f.username : "guest " + f.name;
      logAction(b.reply ? "feedback replied" : b.done === false ? "feedback reopened" : "feedback done", f.user_id,
        (f.kind === "idea" ? "suggestion" : "bug report") + " #" + f.id + " · " + who);
      return { ok: true };
    },
    // Progress and account changes (manage.js). b.tell: tell the player, with b.message as the admin's message.
    "/api/reset": (b) => change(b, "reset progress", (u) => Manage.resetProgress(u.id, b.parts)),
    "/api/set": (b) => change(b, "set values", (u) => Manage.setValues(u.id, b.values)),
    "/api/library": (b) => change(b, b.owned ? "give library" : "take library", (u) => Manage.setLibrary(u.id, b.subject, !!b.owned)),
    // Store items and badges (REDESIGN 3.16): give, take (refund optional), or reset the look.
    "/api/looks/set": (b) => change(b, b.owned ? "give item" : "take item", (u) => Looks.adminSet(u, b.item, !!b.owned, !!b.refund)),
    "/api/looks/reset": (b) => change(b, "reset look", (u) => Looks.adminResetLook(u)),
    "/api/rename": (b) => change(b, "rename", (u) => Manage.rename(u.id, b.name, b.username)),
    "/api/block": (b) => {
      const u = userOr404(b.id);
      const r = Manage.block(u.id, b.reason);
      removeFromGames(u);
      logAction("block", u.id, r.log);
      return { ok: true };
    },
    "/api/unblock": (b) => change(b, "unblock", (u) => Manage.unblock(u.id)),
    "/api/delete": (b) => {
      const u = userOr404(b.id);
      const expected = u.is_guest ? "DELETE" : "@" + u.username;
      if (String(b.confirm || "").trim() !== expected) throw new AdminError("Type " + expected + " to confirm.");
      removeFromGames(u);
      P.deleteUser(u.id);
      logAction("delete user", u.id, (u.is_guest ? "guest " + u.name : "@" + u.username + " (" + u.name + ")"));
      return { ok: true };
    },
  };

  function change(b, action, fn) {
    const u = userOr404(b.id);
    const r = fn(u);
    Notices.touch(u.id);
    const told = !!b.tell && !!r.text;
    if (told) Notices.tell(u.id, r.text, b.message);
    logAction(action, u.id, (u.username ? "@" + u.username : "guest " + u.name) + " · " + r.log + (told ? " · told" : " · not told"));
    return { ok: true, told, text: r.text, changes: r.changes };
  }

  const server = http.createServer(async (req, res) => {
    // Only requests addressed to localhost (the SSH tunnel's end) are answered.
    if (!LOCAL.has(hostname(req.headers.host || ""))) { res.writeHead(421, HEADERS); return res.end("Misdirected request"); }
    let url;
    try { url = new URL(req.url, "http://localhost"); } catch { res.writeHead(400, HEADERS); return res.end("Bad request"); }
    try {
      if (req.method === "GET" && FILES[url.pathname]) {
        const [file, type] = FILES[url.pathname];
        res.writeHead(200, { ...HEADERS, "Content-Type": type });
        return res.end(fs.readFileSync(path.join(DIR, file)));
      }
      if (req.method === "GET" && url.pathname === "/api/overview") return sendJson(res, 200, overview());
      if (req.method === "GET" && url.pathname === "/api/users") return sendJson(res, 200, users(url));
      if (req.method === "GET" && url.pathname === "/api/user") return sendJson(res, 200, user(url));
      if (req.method === "GET" && url.pathname === "/api/looks") return sendJson(res, 200, Looks.adminView(userOr404(url.searchParams.get("id"))));
      if (req.method === "GET" && url.pathname === "/api/libraries") return sendJson(res, 200, Manage.libraries(userOr404(url.searchParams.get("id")).id));
      if (req.method === "GET" && url.pathname === "/api/charts") return sendJson(res, 200, stats.charts());
      if (req.method === "GET" && url.pathname === "/api/reports") return sendJson(res, 200, Notices.reports());
      if (req.method === "GET" && url.pathname === "/api/feedback") return sendJson(res, 200, Feedback.list());
      if (req.method === "GET" && url.pathname === "/api/log") {
        return sendJson(res, 200, all("SELECT at, action, user_id, detail FROM admin_log ORDER BY at DESC LIMIT 100"));
      }
      if (req.method === "POST" && actions[url.pathname]) {
        const origin = req.headers.origin;
        if (origin && !LOCAL.has(hostname(origin.replace(/^https?:\/\//, "")))) return sendJson(res, 403, { error: "Wrong origin." });
        if (!String(req.headers["content-type"] || "").startsWith("application/json")) return sendJson(res, 415, { error: "Send JSON." });
        const body = await readJson(req);
        if (!body) return sendJson(res, 400, { error: "Bad request." });
        return sendJson(res, 200, actions[url.pathname](body));
      }
      sendJson(res, 404, { error: "Not found." });
    } catch (err) {
      if (err instanceof AdminError || err instanceof P.UserError) return sendJson(res, 400, { error: err.message });
      console.error("Admin:", err);
      sendJson(res, 500, { error: "Something went wrong." });
    }
  });
  server.on("error", (err) => console.error("Admin page not started (" + err.code + " on " + HOST + ":" + PORT + ")."));
  server.listen(PORT, HOST, () => console.log("Admin page on http://" + HOST + ":" + PORT + " (this machine only)."));
}

module.exports = { start };
