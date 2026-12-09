// stats.js - numbers for the admin page's charts, and who has the app open right now.
//  - active_days: which players used the app on which day (one row per player per day);
//  - daily_counts: sign-ups and games per day;
//  - online_samples: how many players had the app open, every 5 minutes (kept 30 days).
// A player counts as "online" for 2 minutes after any request; the app asks the server every 45 seconds while it
// is open and visible (GET /api/notices), so closing it drops them off soon after.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const { all, run, one, transaction } = require("./db");

const DAY = 24 * 60 * 60 * 1000;
const TZ_OFFSET_MIN = Number(process.env.TZ_OFFSET_MIN || 300);   // same day boundary as players.js (Tashkent, UTC+5)
const ONLINE_MS = 2 * 60 * 1000;
const SAMPLE_MS = 5 * 60 * 1000;
const dayKey = (ms = Date.now()) => new Date(ms + TZ_OFFSET_MIN * 60000).toISOString().slice(0, 10);

const lastSeen = new Map();          // userId -> last request (ms)
const markedToday = new Set();       // userIds already written to active_days today
let markedDay = "";

function seen(userId) {
  const now = Date.now();
  lastSeen.set(userId, now);
  const day = dayKey(now);
  if (day !== markedDay) { markedToday.clear(); markedDay = day; }
  if (markedToday.has(userId)) return;
  markedToday.add(userId);
  run("INSERT OR IGNORE INTO active_days (day, user_id) VALUES (?, ?)", day, userId);
}
function bump(key, n = 1) {
  run(`INSERT INTO daily_counts (day, key, n) VALUES (?, ?, ?)
       ON CONFLICT(day, key) DO UPDATE SET n = n + excluded.n`, dayKey(), key, n);
}
function isOnline(userId) {
  return (lastSeen.get(userId) || 0) >= Date.now() - ONLINE_MS;
}
function onlineCount(within = ONLINE_MS) {
  const since = Date.now() - within;
  let n = 0;
  for (const at of lastSeen.values()) if (at >= since) n++;
  return n;
}

// Every 5 minutes: how many players were there during those 5 minutes.
setInterval(() => {
  const now = Date.now();
  try {
    run("INSERT OR REPLACE INTO online_samples (at, n) VALUES (?, ?)", now, onlineCount(SAMPLE_MS));
    run("DELETE FROM online_samples WHERE at < ?", now - 30 * DAY);
  } catch (err) { console.error("Online sample failed:", err); }
  for (const [id, at] of lastSeen) if (at < now - SAMPLE_MS) lastSeen.delete(id);
}, SAMPLE_MS).unref();

// The first time these tables exist, fill them from what the database still has (recent sessions, games, sign-ups).
if (!one("SELECT 1 AS x FROM active_days LIMIT 1") && !one("SELECT 1 AS x FROM daily_counts LIMIT 1")) {
  transaction(() => {
    const act = (day, id) => run("INSERT OR IGNORE INTO active_days (day, user_id) VALUES (?, ?)", day, id);
    const add = (day, key) => run(`INSERT INTO daily_counts (day, key, n) VALUES (?, ?, 1)
        ON CONFLICT(day, key) DO UPDATE SET n = n + 1`, day, key);
    for (const r of all("SELECT user_id, day FROM daily_xp")) act(r.day, r.user_id);
    for (const r of all("SELECT user_id, created_at FROM sessions")) act(dayKey(r.created_at), r.user_id);
    for (const r of all("SELECT user_id, mode, played_at FROM games")) { act(dayKey(r.played_at), r.user_id); add(dayKey(r.played_at), "game_" + r.mode); }
    for (const r of all("SELECT created_at, is_guest FROM users")) add(dayKey(r.created_at), r.is_guest ? "signup_guest" : "signup_account");
  });
}

function charts() {
  const now = Date.now();
  const days = Array.from({ length: 30 }, (_, i) => dayKey(now - (29 - i) * DAY));
  const from = days[0];
  const active = Object.fromEntries(all("SELECT day, COUNT(*) AS n FROM active_days WHERE day >= ? GROUP BY day", from).map((r) => [r.day, r.n]));
  const counts = {};
  for (const r of all("SELECT day, key, n FROM daily_counts WHERE day >= ?", from)) (counts[r.day] ||= {})[r.key] = r.n;
  const months = all(`SELECT substr(day, 1, 7) AS month, COUNT(DISTINCT user_id) AS n FROM active_days
      GROUP BY month ORDER BY month DESC LIMIT 12`).reverse();
  return {
    days: days.map((day) => {
      const c = counts[day] || {};
      return { day, active: active[day] || 0, guests: c.signup_guest || 0, accounts: c.signup_account || 0,
        quiz: c.game_quiz || 0, cards: c.game_cards || 0, matching: c.game_matching || 0, mnemonics: c.game_mnemonics || 0 };
    }),
    months,
    online: all("SELECT at, n FROM online_samples WHERE at >= ? ORDER BY at", now - 7 * DAY),
    onlineNow: onlineCount(),
  };
}

module.exports = { seen, bump, isOnline, onlineCount, charts, dayKey };
