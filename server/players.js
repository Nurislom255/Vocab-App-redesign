// players.js - accounts, coins, libraries, saved-word folders, learning progress, dashboard, leaderboard.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const crypto = require("crypto");
const { one, all, run, transaction } = require("./db");
const W = require("./words");
const stats = require("./stats");

// ---- Settings (starting values; tune after play-testing) ----
const STARTER_PICKS = 2;          // free first-year libraries for a new player
const BASE_PRICE = 100;           // first library you buy
const PRICE_STEP = 50;            // each later library costs this much more
const REVIEW_DAYS = [0, 1, 2, 4, 8, 16];   // spaced repetition: days until a word comes back, per box
const DAY_MS = 24 * 60 * 60 * 1000;
const TZ_OFFSET_MIN = Number(process.env.TZ_OFFSET_MIN || 300);   // Tashkent is UTC+5

class UserError extends Error {}   // a message that is safe to show to the player

// ---------------------------------------------------------------------------
// Dates: "today" and "this week" in the players' time zone
// ---------------------------------------------------------------------------
function localDate(ms = Date.now()) {
  return new Date(ms + TZ_OFFSET_MIN * 60000);
}
function dayKey(ms = Date.now()) {
  return localDate(ms).toISOString().slice(0, 10);
}
function weekKey(ms = Date.now()) {
  const d = localDate(ms);
  const day = (d.getUTCDay() + 6) % 7;                 // Monday = 0
  const thursday = new Date(d.getTime() + (3 - day) * DAY_MS);
  const yearStart = Date.UTC(thursday.getUTCFullYear(), 0, 1);
  const week = 1 + Math.floor((thursday.getTime() - yearStart) / (7 * DAY_MS));
  return thursday.getUTCFullYear() + "-W" + String(week).padStart(2, "0");
}

// ---------------------------------------------------------------------------
// Accounts and sessions
// ---------------------------------------------------------------------------
function hashPassword(password, salt) {
  return crypto.scryptSync(password, salt, 64).toString("hex");
}

// Recovery codes (REDESIGN 3.16a): 12 characters in three groups, from letters and digits that can't be mixed up
// (no 0/O, 1/I/L). About 59 bits, too many to guess, so a fast hash is enough; only the hash is stored.
const CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
function makeRecoveryCode(userId) {
  let code = "";
  for (const b of crypto.randomBytes(12)) code += CODE_CHARS[b % CODE_CHARS.length];
  code = code.match(/.{4}/g).join("-");
  run("UPDATE users SET recovery_hash = ? WHERE id = ?", hashCode(code), userId);
  return code;
}
// Case, spaces and dashes don't matter when typing it back.
function hashCode(code) {
  const clean = String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  return crypto.createHash("sha256").update(clean).digest("hex");
}

function cleanName(name) {
  return String(name || "").replace(/\s+/g, " ").trim().slice(0, 20);
}

function newSession(userId) {
  const token = crypto.randomBytes(24).toString("hex");
  run("INSERT INTO sessions (token, user_id, created_at) VALUES (?, ?, ?)", token, userId, Date.now());
  return token;
}

function createGuest(name) {
  const clean = cleanName(name);
  if (clean.length < 2) throw new UserError("Choose a name with at least 2 characters.");
  const info = run("INSERT INTO users (name, is_guest, created_at) VALUES (?, 1, ?)", clean, Date.now());
  stats.bump("signup_guest");
  const id = Number(info.lastInsertRowid);
  return { token: newSession(id), user: getUser(id) };
}

function setName(user, name) {
  const clean = cleanName(name);
  if (clean.length < 2) throw new UserError("Choose a name with at least 2 characters.");
  run("UPDATE users SET name = ? WHERE id = ?", clean, user.id);
  return getUser(user.id);
}

// Turns the current guest into a real account, keeping all progress.
// Live check while someone types a username: { ok, reason }. Same rules as register.
function checkUsername(username) {
  const uname = String(username || "").trim().toLowerCase();
  if (!/^[a-z0-9_]{3,20}$/.test(uname)) return { ok: false, reason: "Use 3–20 letters, numbers or _." };
  if (one("SELECT id FROM users WHERE username = ?", uname)) return { ok: false, reason: "That username is taken." };
  return { ok: true, reason: "" };
}

// An account picks a new username (Settings). Same rules as register; the old one is free for others from then on.
function setUsername(user, username) {
  if (user.is_guest) throw new UserError("Guests have no username. Create an account first.");
  const uname = String(username || "").trim().toLowerCase().replace(/^@/, "");
  if (uname === user.username) throw new UserError("That's already your username.");
  if (!/^[a-z0-9_]{3,20}$/.test(uname)) throw new UserError("Usernames use 3–20 letters, numbers or _.");
  if (one("SELECT id FROM users WHERE username = ?", uname)) throw new UserError("That username is taken.");
  run("UPDATE users SET username = ? WHERE id = ?", uname, user.id);
  return getUser(user.id);
}

function register(user, username, password, name) {
  const uname = String(username || "").trim().toLowerCase();
  if (!/^[a-z0-9_]{3,20}$/.test(uname)) throw new UserError("Usernames use 3–20 letters, numbers or _.");
  if (String(password || "").length < 6) throw new UserError("Use a password with at least 6 characters.");
  if (!user.is_guest) throw new UserError("You already have an account.");
  if (one("SELECT id FROM users WHERE username = ?", uname)) throw new UserError("That username is taken.");
  const salt = crypto.randomBytes(16).toString("hex");
  const display = cleanName(name) || user.name;
  run("UPDATE users SET username = ?, pass_hash = ?, salt = ?, is_guest = 0, name = ? WHERE id = ?",
    uname, hashPassword(String(password), salt), salt, display, user.id);
  stats.bump("signup_account");
  const recoveryCode = makeRecoveryCode(user.id);
  return { user: getUser(user.id), recoveryCode };
}

function login(username, password) {
  const u = one("SELECT * FROM users WHERE username = ?", String(username || "").trim().toLowerCase());
  if (!u || !u.salt) throw new UserError("Wrong username or password.");
  const given = Buffer.from(hashPassword(String(password || ""), u.salt), "hex");
  if (!crypto.timingSafeEqual(given, Buffer.from(u.pass_hash, "hex"))) throw new UserError("Wrong username or password.");
  if (u.blocked_at) throw new UserError("This account is blocked by the administrators." + (u.blocked_reason ? " Reason: " + u.blocked_reason : ""));
  return { token: newSession(u.id), user: getUser(u.id) };
}

// Forgot password: username + recovery code + a new password. The code is used up: a new one is made and shown
// once, every device is signed out, and this one is signed in. Same answer for an unknown name or a wrong code.
function recover(username, code, password) {
  const u = one("SELECT * FROM users WHERE username = ?", String(username || "").trim().toLowerCase());
  const wrong = "That username and recovery code don't match.";
  if (!u || !u.recovery_hash) throw new UserError(wrong);
  if (!crypto.timingSafeEqual(Buffer.from(hashCode(code), "hex"), Buffer.from(u.recovery_hash, "hex"))) throw new UserError(wrong);
  if (u.blocked_at) throw new UserError("This account is blocked by the administrators." + (u.blocked_reason ? " Reason: " + u.blocked_reason : ""));
  const pw = String(password || "");
  if (pw.length < 6) throw new UserError("Use a new password with at least 6 characters.");
  const salt = crypto.randomBytes(16).toString("hex");
  run("UPDATE users SET pass_hash = ?, salt = ? WHERE id = ?", hashPassword(pw, salt), salt, u.id);
  run("DELETE FROM sessions WHERE user_id = ?", u.id);
  const recoveryCode = makeRecoveryCode(u.id);
  return { token: newSession(u.id), user: getUser(u.id), recoveryCode };
}

// Settings → Make a new recovery code. Asks the password; the old code stops working.
function newRecoveryCode(u, password) {
  if (u.is_guest) throw new UserError("Create an account first. Guests have no password to recover.");
  const given = Buffer.from(hashPassword(String(password || ""), u.salt), "hex");
  if (!crypto.timingSafeEqual(given, Buffer.from(u.pass_hash, "hex"))) throw new UserError("That password isn't right.");
  return makeRecoveryCode(u.id);
}

function logout(token) {
  run("DELETE FROM sessions WHERE token = ?", token);
}

// Clear data and Delete account (Settings → Your data). Accounts confirm with their password; guests, who have
// none, type the action's word (CLEAR or DELETE).
function confirmAction(u, b, word) {
  if (u.is_guest) {
    if (String(b.confirm || "").trim().toUpperCase() !== word) throw new UserError("Type " + word + " to confirm.");
    return;
  }
  const given = Buffer.from(hashPassword(String(b.password || ""), u.salt), "hex");
  if (!crypto.timingSafeEqual(given, Buffer.from(u.pass_hash, "hex"))) throw new UserError("That password isn't right.");
}

// Settings → Change password. Needs the current password; signs out every other device (this one stays signed in).
function changePassword(u, token, current, next) {
  if (u.is_guest) throw new UserError("Create an account first. Guests have no password.");
  const given = Buffer.from(hashPassword(String(current || ""), u.salt), "hex");
  if (!crypto.timingSafeEqual(given, Buffer.from(u.pass_hash, "hex"))) throw new UserError("Your current password isn't right.");
  const pw = String(next || "");
  if (pw.length < 6) throw new UserError("Use a new password with at least 6 characters.");
  if (pw === String(current)) throw new UserError("Choose a password different from the current one.");
  const salt = crypto.randomBytes(16).toString("hex");
  run("UPDATE users SET pass_hash = ?, salt = ? WHERE id = ?", hashPassword(pw, salt), salt, u.id);
  return run("DELETE FROM sessions WHERE user_id = ? AND token != ?", u.id, String(token)).changes;
}

// Back to a new account: progress, XP, rating, coins, unlocked libraries and saved words go. The login, name,
// major and settings stay. With no libraries the app asks for the two free ones again.
function clearData(u, b) {
  confirmAction(u, b, "CLEAR");
  transaction(() => {
    for (const table of ["unlocks", "folders", "word_stats", "weekly_xp", "daily_xp", "lesson_answers", "lesson_tests", "games", "bests"]) {
      run("DELETE FROM " + table + " WHERE user_id = ?", u.id);     // saved_words go with their folders
    }
    run(`UPDATE users SET coins = 0, libraries_bought = 0, rating = 1000, games_played = 0, streak = 0, last_day = NULL,
        today_day = NULL, today_count = 0, total_xp = 0, vocab_json = NULL, vocab_at = 0 WHERE id = ?`, u.id);
  });
  return getUser(u.id);
}

// Removes the player and everything of theirs (the tables cascade), including sessions on other devices.
// The caller first takes them out of any live game (server.js removeFromGames).
function deleteAccount(u, b) {
  confirmAction(u, b, "DELETE");
  deleteUser(u.id);
}
function deleteUser(id) {
  run("DELETE FROM users WHERE id = ?", id);
}

// For the admin page: sign a player out everywhere, and give an account a new password (which also signs it out).
function signOutAll(id) {
  return run("DELETE FROM sessions WHERE user_id = ?", id).changes;
}
function setPassword(id, password) {
  const salt = crypto.randomBytes(16).toString("hex");
  run("UPDATE users SET pass_hash = ?, salt = ? WHERE id = ? AND is_guest = 0", hashPassword(String(password), salt), salt, id);
  signOutAll(id);
}

// sessions.created_at is moved forward at most once a day while the session is used, so it also tells when the
// player was last active. The cleanup below uses it to end unused sessions and remove abandoned guests.
function userFromToken(token) {
  if (!token) return null;
  const row = one(`SELECT s.user_id, s.created_at, u.is_guest, u.session_days FROM sessions s
      JOIN users u ON u.id = s.user_id WHERE s.token = ? AND u.blocked_at IS NULL`, String(token));
  if (!row) return null;
  // An account's session unused for longer than the player's limit has ended (guests are removed after 30 days unused).
  if (!row.is_guest && Date.now() - row.created_at > row.session_days * DAY_MS) {
    run("DELETE FROM sessions WHERE token = ?", String(token));
    return null;
  }
  if (Date.now() - row.created_at > DAY_MS) run("UPDATE sessions SET created_at = ? WHERE token = ?", Date.now(), String(token));
  return getUser(row.user_id);
}

// ---------------------------------------------------------------------------
// Signed-in devices (Settings). Sessions are told apart by their row id; tokens never leave the server.
// ---------------------------------------------------------------------------
// "Chrome on Windows" from a browser's User-Agent. Only this short label is stored, not the full string.
function deviceLabel(ua) {
  ua = String(ua || "");
  const browser = /SamsungBrowser\//.test(ua) ? "Samsung Internet" : /Edg(A|iOS)?\//.test(ua) ? "Edge"
    : /OPR\/|Opera/.test(ua) ? "Opera" : /YaBrowser\//.test(ua) ? "Yandex Browser" : /Firefox\/|FxiOS\//.test(ua) ? "Firefox"
    : /Chrome\/|CriOS\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "";
  const os = /iPhone/.test(ua) ? "iPhone" : /iPad/.test(ua) ? "iPad" : /Android/.test(ua) ? "Android" : /Windows/.test(ua) ? "Windows"
    : /CrOS/.test(ua) ? "ChromeOS" : /Mac OS X|Macintosh/.test(ua) ? "Mac" : /Linux/.test(ua) ? "Linux" : "";
  if (browser && os) return browser + " on " + os;
  return browser || os || "Unknown device";
}
const MOBILE = /iPhone|Android|iPad/;
// Called on every signed-in request; writes at most every 5 minutes per session, or at once if the browser changed.
const noted = new Map();          // token -> { at, device } of the last write
function noteSession(token, ua) {
  if (!token) return;
  const now = Date.now(), device = deviceLabel(ua), last = noted.get(token);
  if (last && last.device === device && now - last.at < 5 * 60 * 1000) return;
  if (noted.size > 5000) noted.clear();
  noted.set(token, { at: now, device });
  run("UPDATE sessions SET used_at = ?, device = ? WHERE token = ?", now, device, String(token));
}
function devices(userId, token) {
  return all("SELECT rowid AS id, token, device, COALESCE(used_at, created_at) AS used FROM sessions WHERE user_id = ?", userId)
    .map((s) => ({ id: s.id, device: s.device || "Unknown device", mobile: MOBILE.test(s.device || ""), lastUsed: s.used,
      current: s.token === String(token) }))
    .sort((a, b) => b.current - a.current || b.lastUsed - a.lastUsed);
}
function signOutDevice(userId, token, id) {
  const s = one("SELECT token FROM sessions WHERE rowid = ? AND user_id = ?", Number(id), userId);
  if (!s) throw new UserError("That device is already signed out.");
  if (s.token === String(token)) throw new UserError("To sign out here, use Sign out on your profile.");
  run("DELETE FROM sessions WHERE rowid = ?", Number(id));
}
function signOutOthers(userId, token) {
  return run("DELETE FROM sessions WHERE user_id = ? AND token != ?", userId, String(token)).changes;
}

function getUser(id) {
  return one("SELECT * FROM users WHERE id = ?", id) || null;
}

// How long an account stays signed in without being used.
const SESSION_DAY_CHOICES = [90, 135, 180];
function setSessionDays(u, days) {
  const d = Number(days);
  if (!SESSION_DAY_CHOICES.includes(d)) throw new UserError("Pick 90, 135 or 180 days.");
  if (u.is_guest) throw new UserError("Create an account first. Guests are removed after 30 days unused.");
  run("UPDATE users SET session_days = ? WHERE id = ?", d, u.id);
  return getUser(u.id);
}

// The player's major (cs | be | ie) decides which Physics lessons they see and their week numbers.
function setMajor(u, major, allowed) {
  const m = String(major || "").toLowerCase();
  if (!allowed.includes(m)) throw new UserError("Pick Computer Science, Biomedical Engineering or Industrial Engineering.");
  run("UPDATE users SET major = ? WHERE id = ?", m, u.id);
  return getUser(u.id);
}

function publicUser(u) {
  return {
    id: u.id, name: u.name, username: u.username, guest: !!u.is_guest, coins: u.coins,
    rating: u.rating, streak: currentStreak(u), todayCount: u.today_day === dayKey() ? u.today_count : 0,
    dailyGoal: u.daily_goal, major: u.major || null, hasRecovery: !!u.recovery_hash, sessionDays: u.session_days, unlocked: unlockedIds(u.id), nextPrice: nextPrice(u),
    gamesPlayed: u.games_played, totalXp: u.total_xp || 0,
    // Level and look (server/looks.js; required here, at call time, because looks.js uses this file).
    level: require("./looks").levelOf(u.total_xp), look: require("./looks").lookOf(u),
  };
}

// ---------------------------------------------------------------------------
// Libraries and coins
// ---------------------------------------------------------------------------
function unlockedIds(userId) {
  return all("SELECT subject_id FROM unlocks WHERE user_id = ?", userId).map((r) => r.subject_id);
}

function nextPrice(user) {
  return BASE_PRICE + PRICE_STEP * user.libraries_bought;
}

function chooseStarter(user, ids) {
  if (unlockedIds(user.id).length) throw new UserError("You already chose your starter libraries.");
  // Free picks come from the first year of the player's major (any major's first year if none is chosen).
  const firstYear = (id) => user.major ? W.placement(id, user.major)?.year === 1 : W.majorsOf(id).some((m) => W.placement(id, m).year === 1);
  const valid = [...new Set(ids || [])].filter((id) => W.SUBJECT_BY_ID.has(id) && firstYear(id));
  if (valid.length < 1 || valid.length > STARTER_PICKS) throw new UserError("Pick 1 or 2 first-year libraries of your major.");
  transaction(() => valid.forEach((id) => run("INSERT INTO unlocks (user_id, subject_id) VALUES (?, ?)", user.id, id)));
  return unlockedIds(user.id);
}

function buyLibrary(user, subjectId) {
  if (!W.SUBJECT_BY_ID.has(subjectId)) throw new UserError("That library doesn't exist.");
  if (unlockedIds(user.id).includes(subjectId)) throw new UserError("You already own that library.");
  const price = nextPrice(user);
  if (user.coins < price) throw new UserError("You need " + (price - user.coins) + " more coins. Play a round to earn them.");
  transaction(() => {
    run("UPDATE users SET coins = coins - ?, libraries_bought = libraries_bought + 1 WHERE id = ?", price, user.id);
    run("INSERT INTO unlocks (user_id, subject_id) VALUES (?, ?)", user.id, subjectId);
  });
  return getUser(user.id);
}

function addCoins(userId, amount) {
  if (amount) run("UPDATE users SET coins = coins + ? WHERE id = ?", amount, userId);
}

function addXP(userId, xp) {
  if (!xp) return;
  run("UPDATE users SET total_xp = total_xp + ? WHERE id = ?", xp, userId);
  run(`INSERT INTO weekly_xp (user_id, week, xp) VALUES (?, ?, ?)
       ON CONFLICT(user_id, week) DO UPDATE SET xp = xp + excluded.xp`, userId, weekKey(), xp);
  run(`INSERT INTO daily_xp (user_id, day, xp) VALUES (?, ?, ?)
       ON CONFLICT(user_id, day) DO UPDATE SET xp = xp + excluded.xp`, userId, dayKey(), xp);
}

function library(user) {
  const owned = new Set(unlockedIds(user.id));
  const mastered = new Map(all(`SELECT subject_id, COUNT(*) AS n FROM word_stats
      WHERE user_id = ? AND mastered = 1 GROUP BY subject_id`, user.id).map((r) => [r.subject_id, r.n]));
  return {
    price: nextPrice(user), coins: user.coins, starterDone: owned.size > 0, starterPicks: STARTER_PICKS,
    // Each course with its year and semester in the player's major (mine = their major takes it),
    // your major's courses first in curriculum order, then the others.
    subjects: W.SUBJECTS.map((s) => {
      const own = W.placement(s.id, user.major), at = own || { year: s.year, semester: s.semester, elective: s.elective };
      return {
        id: s.id, name: s.name, year: at.year, semester: at.semester, elective: at.elective, mine: !!own, majors: W.majorsOf(s.id),
        words: s.words.length, unlocked: owned.has(s.id), mastered: mastered.get(s.id) || 0,
      };
    }).sort((a, b) => (b.mine - a.mine) || (a.year - b.year) || (a.semester - b.semester) || (a.elective - b.elective)),
  };
}

// ---------------------------------------------------------------------------
// Favourites and word cards
// ---------------------------------------------------------------------------
function isLockedFor(userId, uuid) {
  const w = W.WORDS.get(uuid);
  return !!(w && w.subject && !unlockedIds(userId).includes(w.subject));
}

function searchWords(userId, q) {
  const { exact, similar } = W.search(q);
  const owned = new Set(unlockedIds(userId));
  const favs = new Set(all("SELECT s.word_uuid FROM saved_words s JOIN folders f ON f.id = s.folder_id WHERE f.user_id = ?", userId).map((r) => r.word_uuid));
  const toCard = (uuid) => {
    const w = W.WORDS.get(uuid);
    const c = W.card(uuid, { locked: !!(w.subject && !owned.has(w.subject)) });
    c.isSaved = favs.has(uuid);
    c.subjectName = c.subject ? W.SUBJECT_BY_ID.get(c.subject).name : null;
    return c;
  };
  return { query: String(q || "").trim(), exact: exact.map(toCard), similar: similar.map(toCard) };
}

// Folders of saved words ------------------------------------------------------
const MAX_FOLDERS = 50, DEFAULT_FOLDER = "Saved words";

function cleanFolderName(name) {
  const n = String(name || "").replace(/\s+/g, " ").trim().slice(0, 40);
  if (!n) throw new UserError("Give the folder a name.");
  return n;
}

function ownFolder(userId, id) {
  const f = one("SELECT * FROM folders WHERE id = ? AND user_id = ?", Number(id), userId);
  if (!f) throw new UserError("That folder doesn't exist.");
  return f;
}

// The folder the Save button uses: the one picked most recently. Made on first use.
function defaultFolder(userId) {
  const f = one("SELECT * FROM folders WHERE user_id = ? ORDER BY used_at DESC, id DESC LIMIT 1", userId);
  if (f) return f;
  return createFolder(userId, DEFAULT_FOLDER);
}

function createFolder(userId, name) {
  name = cleanFolderName(name);
  if (one("SELECT COUNT(*) AS n FROM folders WHERE user_id = ?", userId).n >= MAX_FOLDERS) throw new UserError("You have the most folders allowed (" + MAX_FOLDERS + ").");
  if (one("SELECT 1 AS x FROM folders WHERE user_id = ? AND lower(name) = lower(?)", userId, name)) throw new UserError("You already have a folder called " + name + ".");
  const t = Date.now();
  const r = run("INSERT INTO folders (user_id, name, created_at, used_at) VALUES (?, ?, ?, ?)", userId, name, t, t);
  return one("SELECT * FROM folders WHERE id = ?", Number(r.lastInsertRowid));
}

function renameFolder(userId, id, name) {
  const f = ownFolder(userId, id);
  name = cleanFolderName(name);
  if (one("SELECT 1 AS x FROM folders WHERE user_id = ? AND lower(name) = lower(?) AND id <> ?", userId, name, f.id)) throw new UserError("You already have a folder called " + name + ".");
  run("UPDATE folders SET name = ? WHERE id = ?", name, f.id);
}

function deleteFolder(userId, id) {
  const f = ownFolder(userId, id);
  run("DELETE FROM saved_words WHERE folder_id = ?", f.id);
  run("DELETE FROM folders WHERE id = ?", f.id);
}

function folders(userId) {
  const list = all(`SELECT f.id, f.name, f.used_at, COUNT(s.word_uuid) AS count FROM folders f
    LEFT JOIN saved_words s ON s.folder_id = f.id WHERE f.user_id = ? GROUP BY f.id ORDER BY f.created_at, f.id`, userId);
  const def = list.reduce((best, f) => (!best || f.used_at > best.used_at || (f.used_at === best.used_at && f.id > best.id) ? f : best), null);
  return { folders: list.map(({ id, name, count }) => ({ id, name, count })), defaultId: def ? def.id : null, defaultName: def ? def.name : DEFAULT_FOLDER };
}

function savedIn(userId, uuid) {
  return all("SELECT f.id FROM saved_words s JOIN folders f ON f.id = s.folder_id WHERE f.user_id = ? AND s.word_uuid = ?", userId, uuid).map((r) => r.id);
}

// Adds a word to a folder (the default one when none is given) or takes it out.
// Picking a folder makes it the default for the next Save.
function saveWord(userId, uuid, folderId, on) {
  if (!W.WORDS.has(uuid)) throw new UserError("That word doesn't exist.");
  if (isLockedFor(userId, uuid)) throw new UserError("Unlock this library to save its words.");
  const f = folderId ? ownFolder(userId, folderId) : defaultFolder(userId);
  if (on) {
    run("INSERT OR IGNORE INTO saved_words (folder_id, word_uuid, added_at) VALUES (?, ?, ?)", f.id, uuid, Date.now());
    run("UPDATE folders SET used_at = ? WHERE id = ?", Date.now(), f.id);
  } else run("DELETE FROM saved_words WHERE folder_id = ? AND word_uuid = ?", f.id, uuid);
  return { folder: f.id, saved: savedIn(userId, uuid), ...folders(userId) };
}

function folderWords(userId, id) {
  const f = ownFolder(userId, id);
  const words = all("SELECT word_uuid FROM saved_words WHERE folder_id = ? ORDER BY added_at DESC", f.id)
    .map((r) => W.card(r.word_uuid)).filter(Boolean);
  return { id: f.id, name: f.name, words };
}

// ---------------------------------------------------------------------------
// Learning progress: every answer in every mode goes through recordAnswer
// ---------------------------------------------------------------------------
function currentStreak(u) {
  if (!u.last_day) return 0;
  const today = dayKey();
  const yesterday = dayKey(Date.now() - DAY_MS);
  return u.last_day === today || u.last_day === yesterday ? u.streak : 0;
}

function recordAnswer(userId, uuid, correct) {
  const w = W.WORDS.get(uuid);
  if (!w) return;
  const now = Date.now();
  const s = one("SELECT * FROM word_stats WHERE user_id = ? AND word_uuid = ?", userId, uuid)
    || { correct: 0, wrong: 0, in_a_row: 0, box: 0, mastered: 0 };
  const inARow = correct ? s.in_a_row + 1 : 0;
  const box = correct ? Math.min(s.box + 1, REVIEW_DAYS.length - 1) : 0;
  const due = correct ? now + REVIEW_DAYS[box] * DAY_MS : now;
  run(`INSERT INTO word_stats (user_id, word_uuid, subject_id, correct, wrong, in_a_row, box, due_at, mastered, last_seen)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(user_id, word_uuid) DO UPDATE SET subject_id = excluded.subject_id, correct = excluded.correct, wrong = excluded.wrong,
         in_a_row = excluded.in_a_row, box = excluded.box, due_at = excluded.due_at,
         mastered = excluded.mastered, last_seen = excluded.last_seen`,
    userId, uuid, w.subject, s.correct + (correct ? 1 : 0), s.wrong + (correct ? 0 : 1),
    inARow, box, due, correct || s.mastered ? 1 : 0, now);   // mastered = answered right at least once

  // Daily goal and streak
  const u = getUser(userId);
  const today = dayKey(now);
  const yesterday = dayKey(now - DAY_MS);
  let streak = u.streak;
  if (u.last_day !== today) streak = u.last_day === yesterday ? u.streak + 1 : 1;
  const todayCount = u.today_day === today ? u.today_count + 1 : 1;
  run("UPDATE users SET streak = ?, last_day = ?, today_day = ?, today_count = ? WHERE id = ?",
    streak, today, today, todayCount, userId);
}

// ---------------------------------------------------------------------------
// Games: results, rating
// ---------------------------------------------------------------------------
function recordGame(userId, g) {
  run(`INSERT INTO games (user_id, mode, opponents, score, place, players, correct, coins, xp, rating_change, played_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    userId, g.mode, g.opponents, g.score, g.place ?? null, g.players ?? null, g.correct || 0,
    g.coins || 0, g.xp || 0, g.ratingChange || 0, Date.now());
  run("UPDATE users SET games_played = games_played + 1 WHERE id = ?", userId);
  stats.bump("game_" + g.mode);
  addCoins(userId, g.coins || 0);
  addXP(userId, g.xp || 0);
  if (g.ratingChange) run("UPDATE users SET rating = MAX(100, rating + ?) WHERE id = ?", g.ratingChange, userId);
}

// Personal best per game and type. Returns true when score beats an earlier best (the first game only sets it).
function personalBest(userId, game, score) {
  const row = one("SELECT best FROM bests WHERE user_id = ? AND game = ?", userId, game);
  if (row && score <= row.best) return false;
  run(`INSERT INTO bests (user_id, game, best) VALUES (?, ?, ?)
       ON CONFLICT(user_id, game) DO UPDATE SET best = excluded.best`, userId, game, score);
  return !!row && score > 0;
}

// Chess-style (Elo) rating between real players, ranked by place. Bots never count.
function ratingChanges(results) {
  const K = 32;
  const out = new Map(results.map((r) => [r.userId, 0]));
  for (const a of results) {
    let change = 0;
    for (const b of results) {
      if (a === b) continue;
      const expected = 1 / (1 + Math.pow(10, (b.rating - a.rating) / 400));
      const actual = a.place < b.place ? 1 : a.place === b.place ? 0.5 : 0;
      change += K * (actual - expected);
    }
    out.set(a.userId, Math.round(change / Math.max(1, results.length - 1)));
  }
  return out;
}

// ---------------------------------------------------------------------------
// Dashboard
// ---------------------------------------------------------------------------
function dashboard(user) {
  const totals = one(`SELECT COALESCE(SUM(correct + wrong > 0), 0) AS seen, COALESCE(SUM(mastered), 0) AS mastered,
      COALESCE(SUM(correct), 0) AS correct, COALESCE(SUM(wrong), 0) AS wrong
      FROM word_stats WHERE user_id = ?`, user.id);
  const subjects = all(`SELECT subject_id, SUM(correct) AS correct, SUM(wrong) AS wrong, SUM(correct + wrong > 0) AS seen,
      SUM(mastered) AS mastered FROM word_stats WHERE user_id = ? AND subject_id IS NOT NULL
      GROUP BY subject_id`, user.id).map((r) => ({
    id: r.subject_id, name: W.SUBJECT_BY_ID.get(r.subject_id)?.name, answered: r.correct + r.wrong,
    accuracy: r.correct + r.wrong ? Math.round((100 * r.correct) / (r.correct + r.wrong)) : 0,
    mastered: r.mastered, seen: r.seen,
  }));
  const weakest = subjects.filter((s) => s.answered >= 5).sort((a, b) => a.accuracy - b.accuracy).slice(0, 3);
  const weakWords = all(`SELECT word_uuid, wrong, correct FROM word_stats WHERE user_id = ? AND wrong > 0
      ORDER BY (wrong - correct) DESC, wrong DESC LIMIT 6`, user.id)
    .map((r) => ({ uuid: r.word_uuid, word: W.WORDS.get(r.word_uuid)?.word, wrong: r.wrong, correct: r.correct }));
  const recent = all(`SELECT mode, opponents, score, place, players, coins, xp, rating_change, played_at
      FROM games WHERE user_id = ? ORDER BY played_at DESC LIMIT 5`, user.id);
  const dueNow = one("SELECT COUNT(*) AS n FROM word_stats WHERE user_id = ? AND due_at <= ? AND mastered = 0 AND correct + wrong > 0",
    user.id, Date.now()).n;
  const week = one("SELECT xp FROM weekly_xp WHERE user_id = ? AND week = ?", user.id, weekKey());
  const rank = user.is_guest ? null : leaderboardRank("weekly", user.id);
  return {
    user: publicUser(user),
    totals: { ...totals, accuracy: totals.correct + totals.wrong ? Math.round((100 * totals.correct) / (totals.correct + totals.wrong)) : null },
    subjects, weakest, weakWords, recent, dueNow, weeklyXP: week ? week.xp : 0, weeklyRank: rank,
    favourites: one("SELECT COUNT(DISTINCT s.word_uuid) AS n FROM saved_words s JOIN folders f ON f.id = s.folder_id WHERE f.user_id = ?", user.id).n,
    libraries: { owned: unlockedIds(user.id).length, total: W.SUBJECTS.length },
  };
}

// ---------------------------------------------------------------------------
// Leaderboard (accounts only; guests don't appear)
// ---------------------------------------------------------------------------
const BOARDS = {
  daily:    { sql: "SELECT u.id, u.name, u.username, COALESCE(x.xp, 0) AS value FROM users u LEFT JOIN daily_xp x ON x.user_id = u.id AND x.day = ? WHERE u.is_guest = 0 AND u.blocked_at IS NULL AND COALESCE(x.xp, 0) > 0 ORDER BY value DESC, u.id", label: "XP today", day: true },
  total:    { sql: "SELECT u.id, u.name, u.username, u.total_xp AS value FROM users u WHERE u.is_guest = 0 AND u.blocked_at IS NULL AND value > 0 ORDER BY value DESC, u.id", label: "Total XP" },
  streak:   { sql: "SELECT u.id, u.name, u.username, u.streak AS value FROM users u WHERE u.is_guest = 0 AND u.blocked_at IS NULL AND u.streak > 0 ORDER BY value DESC, u.id", label: "Day streak" },
  rating:   { sql: "SELECT u.id, u.name, u.username, u.rating AS value FROM users u WHERE u.is_guest = 0 AND u.blocked_at IS NULL AND u.games_played > 0 ORDER BY value DESC, u.id", label: "Rating" },
  weekly:   { sql: "SELECT u.id, u.name, u.username, COALESCE(x.xp, 0) AS value FROM users u LEFT JOIN weekly_xp x ON x.user_id = u.id AND x.week = ? WHERE u.is_guest = 0 AND u.blocked_at IS NULL AND COALESCE(x.xp, 0) > 0 ORDER BY value DESC, u.id", label: "XP this week", week: true },
  mastered: { sql: "SELECT u.id, u.name, u.username, (SELECT COUNT(*) FROM word_stats s WHERE s.user_id = u.id AND s.mastered = 1) AS value FROM users u WHERE u.is_guest = 0 AND u.blocked_at IS NULL AND value > 0 ORDER BY value DESC, u.id", label: "Words mastered" },
  coins:    { sql: "SELECT u.id, u.name, u.username, u.coins AS value FROM users u WHERE u.is_guest = 0 AND u.blocked_at IS NULL AND u.coins > 0 ORDER BY value DESC, u.id", label: "Coins" },
};

function leaderboardRows(tab) {
  const b = BOARDS[tab];
  if (!b) throw new UserError("Unknown leaderboard.");
  return b.week ? all(b.sql, weekKey()) : b.day ? all(b.sql, dayKey()) : all(b.sql);
}

// Weekly rank without loading the whole board: 1 + players with more XP (ties broken by id).
function leaderboardRank(tab, userId) {
  if (tab !== "weekly") {
    const i = leaderboardRows(tab).findIndex((r) => r.id === userId);
    return i === -1 ? null : i + 1;
  }
  const week = weekKey();
  const mine = one("SELECT xp FROM weekly_xp WHERE user_id = ? AND week = ?", userId, week);
  if (!mine || mine.xp <= 0) return null;
  return 1 + one(`SELECT COUNT(*) AS n FROM weekly_xp x JOIN users u ON u.id = x.user_id
      WHERE x.week = ? AND u.is_guest = 0 AND u.blocked_at IS NULL AND (x.xp > ? OR (x.xp = ? AND u.id < ?))`, week, mine.xp, mine.xp, userId).n;
}

function leaderboard(tab, userId, limit = 50) {
  const rows = leaderboardRows(tab);
  const mine = rows.findIndex((r) => r.id === userId);
  const looks = require("./looks").looksFor(rows.slice(0, limit).map((r) => r.id));
  return {
    tab, label: BOARDS[tab].label, week: weekKey(),
    rows: rows.slice(0, limit).map((r, i) => ({ rank: i + 1, name: r.name, username: r.username, value: r.value, me: r.id === userId, look: looks.get(r.id) || null })),
    me: mine === -1 ? null : { rank: mine + 1, value: rows[mine].value },
    total: rows.length,
  };
}

// Words due for review: answered before, never answered right yet, and their review day has come. Oldest first.
function dueWords(userId, limit = 10) {
  return all(`SELECT word_uuid FROM word_stats WHERE user_id = ? AND mastered = 0 AND correct + wrong > 0 AND due_at <= ?
      ORDER BY due_at LIMIT ?`, userId, Date.now(), limit).map((r) => r.word_uuid).filter((u) => W.WORDS.has(u));
}

// The words the player has mastered (app-wide: Learn, review, Quiz and games together).
function masteredSet(userId) {
  return new Set(all("SELECT word_uuid FROM word_stats WHERE user_id = ? AND mastered = 1", userId).map((r) => r.word_uuid));
}

// Words the player met in a game (Card challenge, Matching), newest first, so the next games deal other ones.
function metWords(userId) {
  return all("SELECT word_uuid FROM word_stats WHERE user_id = ? AND met_at > 0 ORDER BY met_at DESC", userId).map((r) => r.word_uuid);
}
// A word only met (not answered yet) gets a row that is never due for review; answering it later fills it in.
const NEVER = 8640000000000000;
function markMet(userIds, uuid) {
  const t = Date.now();
  const subject = W.WORDS.get(uuid)?.subject || null;
  for (const id of userIds) {
    run(`INSERT INTO word_stats (user_id, word_uuid, subject_id, due_at, met_at) VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(user_id, word_uuid) DO UPDATE SET met_at = excluded.met_at`, id, uuid, subject, NEVER, t);
  }
}

// ---------------------------------------------------------------------------
// Cleanup: keep only the data the app reads, so the database doesn't grow forever.
// ---------------------------------------------------------------------------
const GUEST_IDLE_DAYS = 30;     // a guest unused this long is removed with all its data
const GAMES_KEPT = 20;          // games kept per player (Home shows the last 5)
function cleanup(now = Date.now()) {
  return transaction(() => {
    const guests = run(`DELETE FROM users WHERE is_guest = 1 AND created_at < ?1
        AND NOT EXISTS (SELECT 1 FROM sessions s WHERE s.user_id = users.id AND s.created_at >= ?1)`,
      now - GUEST_IDLE_DAYS * DAY_MS).changes;
    // Each account's own limit from Settings (90, 135 or 180 days).
    const sessions = run(`DELETE FROM sessions WHERE created_at <
        ? - (SELECT u.session_days FROM users u WHERE u.id = sessions.user_id) * ?`, now, DAY_MS).changes;
    const games = run(`DELETE FROM games WHERE id IN (SELECT id FROM (SELECT id,
        ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY played_at DESC, id DESC) AS n FROM games) WHERE n > ?)`, GAMES_KEPT).changes;
    // Only today and this week are read; a little margin covers time zones and the turn of the day.
    const days = run("DELETE FROM daily_xp WHERE day < ?", dayKey(now - 2 * DAY_MS)).changes;
    const weeks = run("DELETE FROM weekly_xp WHERE week < ?", weekKey(now - 8 * DAY_MS)).changes;
    return { guests, sessions, games, days, weeks };
  });
}

// How often the player answers right, overall and per level group (A, B, C), over their recent words.
// With too few answers the guess is 0.7.
function accuracy(userId) {
  const rows = all("SELECT word_uuid, correct, wrong FROM word_stats WHERE user_id = ? ORDER BY last_seen DESC LIMIT 300", userId);
  const sum = { all: [0, 0], A: [0, 0], B: [0, 0], C: [0, 0] };
  for (const r of rows) {
    const g = ((W.WORDS.get(r.word_uuid) || {}).level || "B")[0];
    for (const k of ["all", g]) if (sum[k]) { sum[k][0] += r.correct; sum[k][1] += r.correct + r.wrong; }
  }
  const rate = ([right, total]) => (total >= 15 ? right / total : null);
  const overall = rate(sum.all) ?? 0.7;
  return { all: overall, A: rate(sum.A) ?? Math.min(0.95, overall + 0.1), B: rate(sum.B) ?? overall, C: rate(sum.C) ?? Math.max(0.2, overall - 0.1) };
}

module.exports = {
  setUsername,
  UserError, cleanName, createGuest, register, checkUsername, setName, login, recover, newRecoveryCode, logout, changePassword, clearData, deleteAccount, deleteUser, signOutAll, setPassword, userFromToken, noteSession, devices, signOutDevice, signOutOthers, deviceLabel, getUser, publicUser, setMajor,
  unlockedIds, nextPrice, chooseStarter, buyLibrary, addCoins, addXP, library,
  searchWords, folders, createFolder, renameFolder, deleteFolder, saveWord, savedIn, folderWords, recordAnswer,
  recordGame, currentStreak, personalBest, ratingChanges, accuracy, metWords, markMet, cleanup, dueWords, setSessionDays, masteredSet, dashboard, leaderboard, dayKey, weekKey,
};
