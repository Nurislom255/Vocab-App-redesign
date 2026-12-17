// feedback.js - bug reports and suggestions sent from the app (the Feedback button in the corner of every page and
// in every game's top bar). They go to the admin page's Feedback tab, where the admin marks them done and can reply;
// a reply reaches the player once, as a notice (notices.js), like other messages from the administrators.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const { one, all, run } = require("./db");
const { UserError } = require("./players");

const KINDS = new Set(["bug", "idea"]);
const MAX_TEXT = 1000;

// Where it was sent from, as the app describes it: page, game and question, device. Only short strings are kept.
function cleanContext(raw) {
  const out = {};
  if (!raw || typeof raw !== "object") return out;
  for (const key of ["where", "game", "detail", "device", "screen"]) {
    const v = raw[key];
    if (typeof v === "string" && v.trim()) out[key] = v.trim().slice(0, 200);
  }
  return out;
}

function send(user, kindIn, textIn, contextIn) {
  const kind = KINDS.has(kindIn) ? kindIn : "bug";
  const text = String(textIn || "").trim();
  if (text.length < 3) throw new UserError("Write a few words first.");
  if (text.length > MAX_TEXT) throw new UserError("Keep it under " + MAX_TEXT + " characters.");
  const id = run(`INSERT INTO feedback (user_id, name, username, kind, text, context, at) VALUES (?, ?, ?, ?, ?, ?, ?)`,
    user.id, user.name, user.is_guest ? null : user.username, kind, text, JSON.stringify(cleanContext(contextIn)), Date.now()).lastInsertRowid;
  return { id: Number(id) };
}

// Admin page: open ones first, then the newest.
function list() {
  return all(`SELECT f.id, f.user_id, f.name, f.username, f.kind, f.text, f.context, f.at, f.done_at, f.reply, f.reply_at,
        u.is_guest AS guest, (u.id IS NULL) AS deleted
      FROM feedback f LEFT JOIN users u ON u.id = f.user_id
      ORDER BY (f.done_at IS NOT NULL), f.at DESC LIMIT 300`)
    .map((r) => ({ ...r, guest: !!r.guest, deleted: !!r.deleted, context: safeJson(r.context) }));
}
function openCount() {
  return one("SELECT COUNT(*) AS n FROM feedback WHERE done_at IS NULL").n;
}
function safeJson(s) {
  try { return JSON.parse(s || "{}"); } catch { return {}; }
}

function get(id) {
  const f = one("SELECT * FROM feedback WHERE id = ?", Number(id));
  if (!f) throw new UserError("That report no longer exists.");
  return f;
}
// Marks it done (or open again). replyIn: optional message the player sees once.
function close(id, done, replyIn, tell) {
  const f = get(id);
  const reply = String(replyIn || "").trim().slice(0, 500);
  const now = Date.now();
  if (reply) {
    if (!f.user_id) throw new UserError("That player deleted their account, so they can't get a reply.");
    if (f.reply_at) throw new UserError("You already replied to this one.");
    run("UPDATE feedback SET reply = ?, reply_at = ? WHERE id = ?", reply, now, f.id);
    tell(f.user_id, f, reply);
  }
  run("UPDATE feedback SET done_at = ? WHERE id = ?", done ? (f.done_at || now) : null, f.id);
  return { ...f, reply: reply || f.reply };
}

module.exports = { send, list, openCount, close, MAX_TEXT };
