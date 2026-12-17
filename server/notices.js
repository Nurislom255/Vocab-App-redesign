// notices.js - gifts and deductions of coins and XP from the admin page, other changes the admin chose to tell the
// player about (progress reset, new rating, a library, a new name), and the player's side of them.
// The player sees each one once, on a menu page (the app never interrupts a game or a lesson). A deduction or a
// change can be reported as a mistake; the admin then refunds a deduction, or closes the report.
// XP changes only the all-time total: weekly and daily ranks stay as they were earned by playing.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const { one, all, run, transaction } = require("./db");
const { UserError } = require("./players");

const LIMIT = 100000;
const int = (v) => {
  const n = Number(v || 0);
  if (!Number.isInteger(n) || Math.abs(n) > LIMIT) throw new UserError("Amounts are whole numbers up to " + LIMIT + ".");
  return n;
};

// Gives (positive) or takes (negative) coins and XP. Never takes more than the player has.
// Returns the notice with the amounts actually applied.
function adjust(userId, coinsIn, xpIn, reasonIn) {
  const coins = int(coinsIn), xp = int(xpIn);
  if (!coins && !xp) throw new UserError("Enter an amount of coins or XP.");
  if (coins * xp < 0) throw new UserError("Give both or take both. Do a gift and a deduction separately.");
  const reason = String(reasonIn || "").trim().slice(0, 200) || null;
  return transaction(() => {
    const u = one("SELECT coins, total_xp FROM users WHERE id = ?", userId);
    if (!u) throw new UserError("That user no longer exists.");
    const c = coins < 0 ? -Math.min(-coins, u.coins) : coins;
    const x = xp < 0 ? -Math.min(-xp, u.total_xp) : xp;
    if (!c && !x) throw new UserError("They have nothing to take: 0 coins and 0 XP.");
    run("UPDATE users SET coins = coins + ?, total_xp = total_xp + ? WHERE id = ?", c, x, userId);
    const id = run("INSERT INTO notices (user_id, at, coins, xp, reason) VALUES (?, ?, ?, ?, ?)", userId, Date.now(), c, x, reason).lastInsertRowid;
    return { id: Number(id), coins: c, xp: x, reason };
  });
}

// When the admin page last changed each player (memory only). The app's notice poll gets it, so an open app reloads
// the player's numbers even after a change they weren't told about.
const touchedAt = new Map();
const touch = (userId) => touchedAt.set(Number(userId), Date.now());
const touched = (userId) => touchedAt.get(Number(userId)) || 0;

// Tells the player about a change other than coins and XP. text: one sentence ("The administrators ...").
function tell(userId, text, reasonIn) {
  const reason = String(reasonIn || "").trim().slice(0, 200) || null;
  const id = run("INSERT INTO notices (user_id, at, text, reason) VALUES (?, ?, ?, ?)", userId, Date.now(), text, reason).lastInsertRowid;
  return { id: Number(id), text, reason };
}

// The player's notices not seen yet, oldest first.
function unseen(userId) {
  return all(`SELECT n.id, n.at, n.coins, n.xp, n.text, n.reason, n.feedback_id, f.kind AS fb_kind, f.text AS fb_text, f.at AS fb_at
      FROM notices n LEFT JOIN feedback f ON f.id = n.feedback_id
      WHERE n.user_id = ? AND n.seen_at IS NULL ORDER BY n.at, n.id LIMIT 20`, userId)
    .map(({ feedback_id, fb_kind, fb_text, fb_at, ...n }) => ({
      ...n, deduction: n.coins < 0 || n.xp < 0, change: !!n.text,
      reply: feedback_id ? { kind: fb_kind, text: fb_text || "", at: fb_at } : null,
    }));
}
// The admin's reply to a bug report or suggestion: shown once, like the other notices, and can't be reported.
function reply(userId, feedbackId, message) {
  const id = run("INSERT INTO notices (user_id, at, reason, feedback_id) VALUES (?, ?, ?, ?)", userId, Date.now(), message, feedbackId).lastInsertRowid;
  return { id: Number(id) };
}
function markSeen(userId, id) {
  run("UPDATE notices SET seen_at = ? WHERE id = ? AND user_id = ? AND seen_at IS NULL", Date.now(), Number(id), userId);
}
function report(userId, id, textIn) {
  const n = one("SELECT * FROM notices WHERE id = ? AND user_id = ?", Number(id), userId);
  if (!n || !(n.coins < 0 || n.xp < 0 || n.text)) throw new UserError("There's nothing to report here.");
  if (n.report_at) throw new UserError("You already reported this.");
  const text = String(textIn || "").trim().slice(0, 300);
  const now = Date.now();
  run("UPDATE notices SET report_text = ?, report_at = ?, seen_at = COALESCE(seen_at, ?) WHERE id = ?", text, now, now, n.id);
}

// Admin page: reports, open ones first.
function reports() {
  return all(`SELECT n.id, n.user_id, n.at, n.coins, n.xp, n.text, n.reason, n.report_text, n.report_at, n.resolved_at, n.resolution,
        u.name, u.username FROM notices n JOIN users u ON u.id = n.user_id
      WHERE n.report_at IS NOT NULL ORDER BY (n.resolved_at IS NOT NULL), n.report_at DESC LIMIT 200`);
}
function openReports() {
  return one("SELECT COUNT(*) AS n FROM notices WHERE report_at IS NOT NULL AND resolved_at IS NULL").n;
}
// Refund gives back what was taken (as a new gift the player is told about); dismiss only closes the report.
// A reported change (not coins or XP) can only be closed: the admin puts things right by hand if needed.
function resolve(id, refund) {
  const n = one("SELECT * FROM notices WHERE id = ? AND report_at IS NOT NULL", Number(id));
  if (!n) throw new UserError("That report no longer exists.");
  if (n.resolved_at) throw new UserError("That report is already closed.");
  if (refund && n.text) throw new UserError("Only coins and XP can be refunded. Fix the change by hand, then close the report.");
  let gift = null;
  if (refund) gift = adjust(n.user_id, -n.coins, -n.xp, "We checked your report and gave back what was taken. Sorry about that.");
  run("UPDATE notices SET resolved_at = ?, resolution = ? WHERE id = ?", Date.now(), refund ? "refunded" : "dismissed", n.id);
  return { notice: n, gift };
}

module.exports = { adjust, tell, reply, touch, touched, unseen, markSeen, report, reports, openReports, resolve };
