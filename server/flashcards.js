// flashcards.js - Flashcards (REDESIGN 5.4): flip through 10 words of a course or a Saved folder.
// Front: the word. Back: part of speech, meaning, an example, and the word's lesson when it has one.
// Each round deals up to 10 words, ones the player hasn't mastered first, skipping words already shown this
// session (the app sends them back), so "Next 10" brings new words until the course or folder runs out.
// Small XP: the first flip of a dealt word gives FLIP_XP, once per word per day, at most DAILY_CAP a day.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const W = require("./words");
const P = require("./players");
const L = require("./lessons");
const { one, run } = require("./db");
const { UserError } = P;

const DECK = 10, FLIP_XP = 5, DAILY_CAP = 50, MAX_SKIP = 300;
const decks = new Map();     // userId -> Set of the uuids dealt in the latest round (only those give XP)

// The lesson that teaches a word, for the player's major (course id + the word, case ignored).
function lessonFor(uuid, major) {
  const w = W.WORDS.get(uuid);
  if (!w || !w.subject) return null;
  const l = L.LESSONS.find((l) => l.course === w.subject && l.word && l.word.toLowerCase() === w.lower
    && (!l.majors || (major && l.majors.includes(major))));
  return l ? { id: l.id, title: l.title } : null;
}

function face(uuid, major) {
  const w = W.WORDS.get(uuid);
  return {
    uuid, word: w.word, pos: w.pos, level: w.level || null,
    definition: W.fairDefinition(uuid) || w.definitions[0], example: w.examples[0] || null, lesson: lessonFor(uuid, major),
  };
}

// source: { course } (an unlocked course) or { folder } (a Saved folder). skip: uuids already shown this session.
function deal(user, source, skipIn) {
  let pool, title;
  if (source.course) {
    const s = W.SUBJECT_BY_ID.get(String(source.course));
    if (!s) throw new UserError("That course doesn't exist.");
    if (!P.unlockedIds(user.id).includes(s.id)) throw new UserError("Unlock this course to use its flashcards.");
    pool = s.words; title = s.name;
  } else if (source.folder) {
    const f = P.folderWords(user.id, source.folder);
    pool = f.words.map((c) => c.uuid); title = f.name;
  } else throw new UserError("Choose a course or a Saved folder.");

  // One card per spelling, and only words with a definition to show.
  const seen = new Set();
  pool = pool.filter((u) => {
    const w = W.WORDS.get(u);
    if (!w || !w.definitions.length || seen.has(w.lower)) return false;
    seen.add(w.lower);
    return true;
  });
  if (!pool.length) throw new UserError(source.folder ? "This folder has no words yet." : "This course has no words yet.");

  const skip = new Set(Array.isArray(skipIn) ? skipIn.slice(0, MAX_SKIP).map(String) : []);
  let fresh = pool.filter((u) => !skip.has(u));
  const restarted = !fresh.length;
  if (restarted) fresh = pool;     // went through them all: start over
  const mastered = P.masteredSet(user.id);
  const cards = [...W.shuffle(fresh.filter((u) => !mastered.has(u))), ...W.shuffle(fresh.filter((u) => mastered.has(u)))].slice(0, DECK);

  decks.set(user.id, new Set(cards));
  return {
    title, total: pool.length, left: fresh.length - cards.length, restarted,
    cards: cards.map((u) => face(u, user.major)),
  };
}

// The back of a dealt card was shown: a little XP, once per word a day, up to the daily cap.
function flip(user, uuidIn) {
  const uuid = String(uuidIn || "");
  if (!decks.get(user.id)?.has(uuid)) return { xp: 0 };
  const day = P.dayKey();
  run("DELETE FROM flashcard_xp WHERE user_id = ? AND day < ?", user.id, day);
  const today = one("SELECT COUNT(*) AS n FROM flashcard_xp WHERE user_id = ? AND day = ?", user.id, day).n;
  if (today * FLIP_XP >= DAILY_CAP) return { xp: 0, capped: true };
  const r = run("INSERT OR IGNORE INTO flashcard_xp (user_id, word_uuid, day) VALUES (?, ?, ?)", user.id, uuid, day);
  if (!r.changes) return { xp: 0 };
  P.addXP(user.id, FLIP_XP);
  return { xp: FLIP_XP, capped: (today + 1) * FLIP_XP >= DAILY_CAP };
}

module.exports = { deal, flip, DECK, FLIP_XP, DAILY_CAP };
