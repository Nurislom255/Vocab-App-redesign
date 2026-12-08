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

  -- Words a player has met at the card table, so the next games deal other ones.
  CREATE TABLE IF NOT EXISTS card_seen (
    user_id   INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    word_uuid TEXT    NOT NULL,
    seen_at   INTEGER NOT NULL,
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
`);

// Columns added after the first release: add them to an existing database.
const userCols = db.prepare("PRAGMA table_info(users)").all().map((c) => c.name);
if (!userCols.includes("major")) db.exec("ALTER TABLE users ADD COLUMN major TEXT");   // 'cs' | 'be' | 'ie' | NULL (not chosen yet)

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
