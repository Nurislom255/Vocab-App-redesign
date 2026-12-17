// db.js - the SQLite database (one file: data/vocabapp.db). Uses Node's built-in node:sqlite.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const path = require("path");
const { DatabaseSync } = require("node:sqlite");

const file = process.env.DB_FILE || path.join(__dirname, "..", "data", "vocabapp.db");
const db = new DatabaseSync(file);

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS users (
    id              INTEGER PRIMARY KEY,
    name            TEXT    NOT NULL,
    username        TEXT    UNIQUE,          -- NULL for guests
    pass_hash       TEXT,
    salt            TEXT,
    is_guest        INTEGER NOT NULL DEFAULT 1,
    created_at      INTEGER NOT NULL,
    coins           INTEGER NOT NULL DEFAULT 0,
    libraries_bought INTEGER NOT NULL DEFAULT 0,
    rating          INTEGER NOT NULL DEFAULT 1000,
    games_played    INTEGER NOT NULL DEFAULT 0,
    streak          INTEGER NOT NULL DEFAULT 0,
    last_day        TEXT,                    -- last day the player answered something (YYYY-MM-DD)
    today_day       TEXT,
    today_count     INTEGER NOT NULL DEFAULT 0,
    daily_goal      INTEGER NOT NULL DEFAULT 20,
    major           TEXT                     -- 'cs' | 'be' | 'ie', NULL until chosen
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token      TEXT PRIMARY KEY,
    user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS unlocks (
    user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    subject_id TEXT    NOT NULL,
    PRIMARY KEY (user_id, subject_id)
  );

  -- Saved words live in folders. The folder used most recently is where the Save button puts words.
  CREATE TABLE IF NOT EXISTS folders (
    id         INTEGER PRIMARY KEY,
    user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name       TEXT    NOT NULL,
    created_at INTEGER NOT NULL,
    used_at    INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_folders_user ON folders(user_id, used_at DESC);

  CREATE TABLE IF NOT EXISTS saved_words (
    folder_id INTEGER NOT NULL REFERENCES folders(id) ON DELETE CASCADE,
    word_uuid TEXT    NOT NULL,
    added_at  INTEGER NOT NULL,
    PRIMARY KEY (folder_id, word_uuid)
  );

  -- One row per player per word: answers, spaced-repetition box, mastery.
  CREATE TABLE IF NOT EXISTS word_stats (
    user_id   INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    word_uuid TEXT    NOT NULL,
    subject_id TEXT,
    correct   INTEGER NOT NULL DEFAULT 0,
    wrong     INTEGER NOT NULL DEFAULT 0,
    in_a_row  INTEGER NOT NULL DEFAULT 0,
    box       INTEGER NOT NULL DEFAULT 0,
    due_at    INTEGER NOT NULL DEFAULT 0,
    mastered  INTEGER NOT NULL DEFAULT 0,
    last_seen INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, word_uuid)
  );


  CREATE TABLE IF NOT EXISTS weekly_xp (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    week    TEXT    NOT NULL,                -- e.g. 2026-W49
    xp      INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, week)
  );

  CREATE TABLE IF NOT EXISTS daily_xp (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    day     TEXT    NOT NULL,                -- YYYY-MM-DD in the players' time zone
    xp      INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, day)
  );

  -- One row per lesson question a player answered. The first answer counts (and earns the reward).
  CREATE TABLE IF NOT EXISTS lesson_answers (
    user_id   INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    lesson_id TEXT    NOT NULL,
    q         INTEGER NOT NULL,
    choice    INTEGER NOT NULL,
    correct   INTEGER NOT NULL,
    at        INTEGER NOT NULL,
    PRIMARY KEY (user_id, lesson_id, q)
  );

  -- A lesson's final test: best score and whether it was ever passed (which is what course progress counts).
  CREATE TABLE IF NOT EXISTS lesson_tests (
    user_id   INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    lesson_id TEXT    NOT NULL,
    best      INTEGER NOT NULL,
    attempts  INTEGER NOT NULL,
    passed_at INTEGER,
    at        INTEGER NOT NULL,
    PRIMARY KEY (user_id, lesson_id)
  );

  CREATE TABLE IF NOT EXISTS games (
    id            INTEGER PRIMARY KEY,
    user_id       INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    mode          TEXT    NOT NULL,          -- quiz | cards | matching | solo
    opponents     TEXT    NOT NULL,          -- people | bots | solo
    score         INTEGER NOT NULL,
    place         INTEGER,
    players       INTEGER,
    correct       INTEGER NOT NULL DEFAULT 0,
    coins         INTEGER NOT NULL DEFAULT 0,
    xp            INTEGER NOT NULL DEFAULT 0,
    rating_change INTEGER NOT NULL DEFAULT 0,
    played_at     INTEGER NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_games_user ON games(user_id, played_at DESC);
  CREATE INDEX IF NOT EXISTS idx_stats_due ON word_stats(user_id, due_at);
  CREATE INDEX IF NOT EXISTS idx_weekly ON weekly_xp(week, xp DESC);
  CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
  -- What was done on the admin page (server/admin.js). user_id is not a foreign key: entries outlive deleted users.
  CREATE TABLE IF NOT EXISTS admin_log (
    id      INTEGER PRIMARY KEY,
    at      INTEGER NOT NULL,
    action  TEXT    NOT NULL,
    user_id INTEGER,
    detail  TEXT
  );

  -- Gifts and deductions from the admin page. The player sees each one once, on a menu page (seen_at), and can
  -- report a deduction as a mistake (report_*); the admin then refunds or dismisses it (resolved_*).
  CREATE TABLE IF NOT EXISTS notices (
    id          INTEGER PRIMARY KEY,
    user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    at          INTEGER NOT NULL,
    coins       INTEGER NOT NULL DEFAULT 0,  -- applied amounts: positive = gift, negative = deduction
    xp          INTEGER NOT NULL DEFAULT 0,
    reason      TEXT,
    seen_at     INTEGER,
    report_text TEXT,
    report_at   INTEGER,
    resolved_at INTEGER,
    resolution  TEXT                         -- 'refunded' | 'dismissed'
  );
  CREATE INDEX IF NOT EXISTS idx_notices_user ON notices(user_id, seen_at);

  -- Statistics for the admin page's charts. Unlike games and daily_xp these are never cleaned up, and they hold no
  -- personal data beyond which user was active on which day.
  CREATE TABLE IF NOT EXISTS active_days (
    day     TEXT    NOT NULL,                -- YYYY-MM-DD in the players' time zone
    user_id INTEGER NOT NULL,                -- not a foreign key: the day still counts after the user is deleted
    PRIMARY KEY (day, user_id)
  );
  CREATE TABLE IF NOT EXISTS daily_counts (
    day TEXT NOT NULL,
    key TEXT NOT NULL,                       -- signup_guest | signup_account | game_quiz | game_cards | ...
    n   INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (day, key)
  );
  -- Each player's best score per game and type (cards:classic, matching:standard, ...), for "New personal best".
  CREATE TABLE IF NOT EXISTS bests (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    game    TEXT    NOT NULL,
    best    INTEGER NOT NULL,
    PRIMARY KEY (user_id, game)
  );
  -- Bug reports and suggestions from the app (server/feedback.js). The sender's name is copied, so a report stays
  -- readable after the player is deleted (user_id becomes NULL then).
  -- Store (REDESIGN 3.16e): items a player bought, and badges they earned or bought (server/looks.js).
  -- paid: coins paid (0 when the admin page gave it). taken_at: a badge the admin page took away; it stays taken
  -- (milestones don't come back by themselves) until given back.
  CREATE TABLE IF NOT EXISTS owned_items (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    item_id TEXT    NOT NULL,
    at      INTEGER NOT NULL,
    paid    INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, item_id)
  );
  CREATE TABLE IF NOT EXISTS badges (
    user_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    badge_id TEXT    NOT NULL,
    at       INTEGER NOT NULL,
    paid     INTEGER NOT NULL DEFAULT 0,
    taken_at INTEGER,
    PRIMARY KEY (user_id, badge_id)
  );

  -- Flashcards: which words already gave their small XP today (flashcards.js); older days are cleared.
  CREATE TABLE IF NOT EXISTS flashcard_xp (
    user_id   INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    word_uuid TEXT    NOT NULL,
    day       TEXT    NOT NULL,
    PRIMARY KEY (user_id, word_uuid, day)
  );

  CREATE TABLE IF NOT EXISTS feedback (
    id       INTEGER PRIMARY KEY,
    user_id  INTEGER REFERENCES users(id) ON DELETE SET NULL,
    name     TEXT    NOT NULL,
    username TEXT,                           -- NULL for guests
    kind     TEXT    NOT NULL,               -- 'bug' | 'idea'
    text     TEXT    NOT NULL,
    context  TEXT,                           -- JSON: where it was sent from (page, game, question, device)
    at       INTEGER NOT NULL,
    done_at  INTEGER,
    reply    TEXT,                           -- the admin's reply, sent to the player as a notice
    reply_at INTEGER
  );
  CREATE INDEX IF NOT EXISTS idx_feedback_open ON feedback(done_at, at DESC);
  -- Players with the app open, sampled every 5 minutes (kept 30 days).
  CREATE TABLE IF NOT EXISTS online_samples (
    at INTEGER PRIMARY KEY,
    n  INTEGER NOT NULL
  );
`);

// Columns added after the first release: add them to an existing database.
const userCols = db.prepare("PRAGMA table_info(users)").all().map((c) => c.name);
if (!userCols.includes("major")) db.exec("ALTER TABLE users ADD COLUMN major TEXT");   // 'cs' | 'be' | 'ie' | NULL (not chosen yet)
if (!userCols.includes("session_days")) {
  // How long an account stays signed in without being used: 90, 135 or 180 days (Settings).
  db.exec("ALTER TABLE users ADD COLUMN session_days INTEGER NOT NULL DEFAULT 90");
}
if (!userCols.includes("vocab_json")) {
  // The saved vocabulary-size estimate (JSON) and when it was worked out; refreshed at most once a day.
  db.exec("ALTER TABLE users ADD COLUMN vocab_json TEXT");
  db.exec("ALTER TABLE users ADD COLUMN vocab_at INTEGER NOT NULL DEFAULT 0");
}
if (!userCols.includes("total_xp")) {
  // All-time XP lives on the user, so old weekly rows can be deleted without changing "Total XP".
  db.exec("ALTER TABLE users ADD COLUMN total_xp INTEGER NOT NULL DEFAULT 0");
  db.exec("UPDATE users SET total_xp = (SELECT COALESCE(SUM(xp), 0) FROM weekly_xp w WHERE w.user_id = users.id)");
}
if (!userCols.includes("blocked_at")) {
  // Blocked from the admin page: no sign-in, hidden from the rankings. The reason is shown when they try to sign in.
  db.exec("ALTER TABLE users ADD COLUMN blocked_at INTEGER");
  db.exec("ALTER TABLE users ADD COLUMN blocked_reason TEXT");
}
if (!userCols.includes("recovery_hash")) {
  // Recovery code (REDESIGN 3.16a): resets a forgotten password without email. Only its SHA-256 is stored; the
  // code is shown once. NULL = no code yet (accounts made before codes existed, and guests).
  db.exec("ALTER TABLE users ADD COLUMN recovery_hash TEXT");
}
if (!userCols.includes("look")) {
  // What the player chose in the Store (REDESIGN 3.16c-e), as JSON: { color, icon, frame, name, effect, badges }.
  db.exec("ALTER TABLE users ADD COLUMN look TEXT");
}
// Store tables made before the admin page could give and take items (a development build only).
if (!db.prepare("PRAGMA table_info(owned_items)").all().some((c) => c.name === "paid")) db.exec("ALTER TABLE owned_items ADD COLUMN paid INTEGER NOT NULL DEFAULT 0");
const badgeCols = db.prepare("PRAGMA table_info(badges)").all().map((c) => c.name);
if (!badgeCols.includes("paid")) db.exec("ALTER TABLE badges ADD COLUMN paid INTEGER NOT NULL DEFAULT 0");
if (!badgeCols.includes("taken_at")) db.exec("ALTER TABLE badges ADD COLUMN taken_at INTEGER");
const noticeCols = db.prepare("PRAGMA table_info(notices)").all().map((c) => c.name);
// A change from the admin page other than coins and XP (progress reset, new rating, library, name), as one sentence.
if (!noticeCols.includes("text")) db.exec("ALTER TABLE notices ADD COLUMN text TEXT");
// A reply to the player's bug report or suggestion (server/feedback.js); the reply itself is in reason.
if (!noticeCols.includes("feedback_id")) db.exec("ALTER TABLE notices ADD COLUMN feedback_id INTEGER");
const sessionCols = db.prepare("PRAGMA table_info(sessions)").all().map((c) => c.name);
if (!sessionCols.includes("device")) {
  // Settings → Signed-in devices: which browser a sign-in is ("Chrome on Windows") and when it was last used.
  db.exec("ALTER TABLE sessions ADD COLUMN device TEXT");
  db.exec("ALTER TABLE sessions ADD COLUMN used_at INTEGER");
}
const statCols = db.prepare("PRAGMA table_info(word_stats)").all().map((c) => c.name);
if (!statCols.includes("met_at")) {
  // met_at: when the player last met the word in a game (it replaces the old card_seen table).
  // A row with no answers yet is a word only met: it is never due for review.
  db.exec("ALTER TABLE word_stats ADD COLUMN met_at INTEGER NOT NULL DEFAULT 0");
  const hasSeen = db.prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'card_seen'").get();
  if (hasSeen) db.exec(`INSERT INTO word_stats (user_id, word_uuid, due_at, met_at)
             SELECT user_id, word_uuid, 8640000000000000, seen_at FROM card_seen WHERE 1
           ON CONFLICT(user_id, word_uuid) DO UPDATE SET met_at = excluded.met_at`);
  // Mastered now means "answered right at least once".
  db.exec("UPDATE word_stats SET mastered = 1 WHERE correct > 0");
}
db.exec("DROP TABLE IF EXISTS card_seen");

// Small helpers so the other files read like plain English.
const cache = new Map();
function stmt(sql) {
  if (!cache.has(sql)) cache.set(sql, db.prepare(sql));
  return cache.get(sql);
}
const one = (sql, ...args) => stmt(sql).get(...args);
const all = (sql, ...args) => stmt(sql).all(...args);
const run = (sql, ...args) => stmt(sql).run(...args);

function transaction(fn) {
  db.exec("BEGIN");
  try {
    const result = fn();
    db.exec("COMMIT");
    return result;
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
}

module.exports = { db, one, all, run, transaction };
