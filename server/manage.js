// manage.js - the admin page's changes to a player's progress and account: reset parts of their progress, set exact
// values, give or take libraries, rename, block and unblock. Each returns a sentence for the player ("The
// administrators ..."); the admin page decides whether the player is told (notices.tell) and logs the change.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const { one, run, transaction } = require("./db");
const P = require("./players");
const W = require("./words");

const { UserError } = P;
const ADMINS = "The administrators";

function userOr(id) {
  const u = P.getUser(Number(id));
  if (!u) throw new UserError("That user no longer exists.");
  return u;
}
// "a, b and c"
const list = (items) => items.length < 2 ? items.join("") : items.slice(0, -1).join(", ") + " and " + items[items.length - 1];

// ---------------------------------------------------------------------------
// Reset progress, part by part
// ---------------------------------------------------------------------------
const PARTS = {
  words:     { name: "word knowledge", tables: ["word_stats"], set: "vocab_json = NULL, vocab_at = 0" },
  lessons:   { name: "lessons", tables: ["lesson_answers", "lesson_tests"] },
  games:     { name: "rating and game history", tables: ["games", "bests"], set: "rating = 1000, games_played = 0" },
  xp:        { name: "XP and streak", tables: ["weekly_xp", "daily_xp"],
               set: "total_xp = 0, streak = 0, last_day = NULL, today_day = NULL, today_count = 0" },
  coins:     { name: "coins", tables: [], set: "coins = 0" },
  libraries: { name: "libraries", tables: ["unlocks"], set: "libraries_bought = 0" },
  saved:     { name: "saved words", tables: ["folders"] },          // saved_words go with their folders
};

function resetProgress(id, partsIn) {
  const u = userOr(id);
  const parts = [...new Set((Array.isArray(partsIn) ? partsIn : []).map(String))];
  if (!parts.length) throw new UserError("Pick at least one part to reset.");
  for (const p of parts) if (!PARTS[p]) throw new UserError("Unknown part: " + p + ".");
  transaction(() => {
    for (const p of parts) {
      for (const t of PARTS[p].tables) run("DELETE FROM " + t + " WHERE user_id = ?", u.id);
      if (PARTS[p].set) run("UPDATE users SET " + PARTS[p].set + " WHERE id = ?", u.id);
    }
  });
  const all = parts.length === Object.keys(PARTS).length;
  const names = Object.keys(PARTS).filter((p) => parts.includes(p)).map((p) => PARTS[p].name);
  return {
    log: all ? "everything" : names.join(", "),
    text: all ? ADMINS + " reset all your progress." : ADMINS + " reset your " + list(names) + ".",
  };
}

// ---------------------------------------------------------------------------
// Exact values. Only the fields given (and different from now) change.
// ---------------------------------------------------------------------------
const FIELDS = {
  rating: { col: "rating", name: "rating", max: 5000 },
  streak: { col: "streak", name: "day streak", max: 3650 },
  coins:  { col: "coins", name: "coins", max: 10000000 },
  xp:     { col: "total_xp", name: "total XP", max: 10000000 },
};

function setValues(id, values) {
  const u = userOr(id);
  const changes = [];
  for (const [key, f] of Object.entries(FIELDS)) {
    const raw = values ? values[key] : undefined;
    if (raw === undefined || raw === null || raw === "") continue;
    const v = Number(raw);
    if (!Number.isInteger(v) || v < 0 || v > f.max) throw new UserError("The " + f.name + " is a whole number from 0 to " + f.max + ".");
    const now = key === "streak" ? currentStreak(u) : u[f.col];
    if (v !== now) changes.push({ key, f, from: now, to: v });
  }
  if (!changes.length) throw new UserError("Nothing changed: type a new value first.");
  transaction(() => {
    for (const c of changes) {
      if (c.key === "streak") {
        // The streak counts while the player was active yesterday or today. Kept that way, so it goes on growing.
        const today = P.dayKey(), yesterday = P.dayKey(Date.now() - 24 * 60 * 60 * 1000);
        const last = c.to === 0 ? null : u.last_day === today ? today : yesterday;
        run("UPDATE users SET streak = ?, last_day = ? WHERE id = ?", c.to, last, u.id);
      } else {
        run("UPDATE users SET " + c.f.col + " = ? WHERE id = ?", c.to, u.id);
      }
    }
  });
  return {
    changes: changes.map((c) => ({ field: c.key, from: c.from, to: c.to })),
    log: changes.map((c) => c.f.name + " " + c.from + " → " + c.to).join(", "),
    text: ADMINS + " changed your " + list(changes.map((c) => c.f.name + " to " + c.to)) + ".",
  };
}
function currentStreak(u) {
  const today = P.dayKey(), yesterday = P.dayKey(Date.now() - 24 * 60 * 60 * 1000);
  return u.last_day === today || u.last_day === yesterday ? u.streak : 0;
}

// ---------------------------------------------------------------------------
// Libraries: give one for free, or take one away. The price of the next one bought doesn't change.
// ---------------------------------------------------------------------------
function setLibrary(id, subjectId, owned) {
  const u = userOr(id);
  const s = W.SUBJECTS.find((x) => x.id === String(subjectId));
  if (!s) throw new UserError("Unknown library.");
  const has = P.unlockedIds(u.id).includes(s.id);
  if (owned && has) throw new UserError("They already have " + s.name + ".");
  if (!owned && !has) throw new UserError("They don't have " + s.name + ".");
  // A player with no libraries is still to pick their 2 free ones: one given now would take that choice away.
  if (owned && !P.unlockedIds(u.id).length) throw new UserError("They haven't picked their 2 free libraries yet. Give one after they have.");
  if (owned) run("INSERT INTO unlocks (user_id, subject_id) VALUES (?, ?)", u.id, s.id);
  else run("DELETE FROM unlocks WHERE user_id = ? AND subject_id = ?", u.id, s.id);
  return {
    log: (owned ? "gave " : "took ") + s.name,
    text: owned ? ADMINS + " gave you the " + s.name + " library." : ADMINS + " removed the " + s.name + " library from your account.",
  };
}
function libraries(id) {
  const owned = new Set(P.unlockedIds(Number(id)));
  return W.SUBJECTS.map((s) => ({ id: s.id, name: s.name, year: s.year, semester: s.semester, owned: owned.has(s.id) }))
    .sort((a, b) => a.year - b.year || a.semester - b.semester);
}

// ---------------------------------------------------------------------------
// Name and username
// ---------------------------------------------------------------------------
function rename(id, nameIn, usernameIn) {
  const u = userOr(id);
  const parts = [], logs = [];
  const name = P.cleanName(nameIn);
  if (nameIn != null && name !== u.name) {
    if (name.length < 2) throw new UserError("Names have at least 2 characters.");
    parts.push({ sql: "name = ?", v: name });
    logs.push("name " + u.name + " → " + name);
  }
  const uname = String(usernameIn ?? "").trim().toLowerCase().replace(/^@/, "");
  if (usernameIn != null && uname && uname !== u.username) {
    if (u.is_guest) throw new UserError("Guests have no username.");
    if (!/^[a-z0-9_]{3,20}$/.test(uname)) throw new UserError("Usernames use 3–20 letters, numbers or _.");
    if (one("SELECT id FROM users WHERE username = ?", uname)) throw new UserError("@" + uname + " is taken.");
    parts.push({ sql: "username = ?", v: uname });
    logs.push("@" + u.username + " → @" + uname);
  }
  if (!parts.length) throw new UserError("Nothing changed: type a new name or username first.");
  run("UPDATE users SET " + parts.map((p) => p.sql).join(", ") + " WHERE id = ?", ...parts.map((p) => p.v), u.id);
  const said = [];
  if (logs.some((l) => l.startsWith("name"))) said.push("your name to " + name);
  if (logs.some((l) => l.startsWith("@"))) said.push("your username to @" + uname);
  return {
    log: logs.join(", "),
    text: ADMINS + " changed " + list(said) + "." + (said.some((x) => x.includes("username")) ? " Use the new username to sign in." : ""),
  };
}

// ---------------------------------------------------------------------------
// Block: signed out everywhere, can't sign in (told the reason when they try), hidden from the rankings.
// Accounts only: a blocked guest could just start a new guest, so guests are deleted instead.
// ---------------------------------------------------------------------------
function block(id, reasonIn) {
  const u = userOr(id);
  if (u.is_guest) throw new UserError("Guests can't be blocked. Delete the guest instead.");
  if (u.blocked_at) throw new UserError("Already blocked.");
  const reason = String(reasonIn || "").trim().slice(0, 200) || null;
  run("UPDATE users SET blocked_at = ?, blocked_reason = ? WHERE id = ?", Date.now(), reason, u.id);
  const sessions = P.signOutAll(u.id);
  return { log: "@" + u.username + (reason ? " · " + reason : "") + " · " + sessions + " session(s) ended" };
}
function unblock(id) {
  const u = userOr(id);
  if (!u.blocked_at) throw new UserError("Not blocked.");
  run("UPDATE users SET blocked_at = NULL, blocked_reason = NULL WHERE id = ?", u.id);
  return { log: "was blocked" + (u.blocked_reason ? " for: " + u.blocked_reason : ""), text: ADMINS + " unblocked your account. Welcome back." };
}

module.exports = { PARTS, currentStreak, resetProgress, setValues, setLibrary, libraries, rename, block, unblock };
