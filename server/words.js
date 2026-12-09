// words.js - loads the dictionary and the 15 course libraries, and answers searches.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const DATA = path.join(__dirname, "..", "data");

// ---- Course libraries (subjects.txt: id, name, year, semester, elective) ----
const SUBJECTS = fs.readFileSync(path.join(DATA, "subjects.txt"), "utf8")
  .split("\n").filter((l) => l.trim())
  .map((line, index) => {
    const [id, name, year, semester, elective] = line.split("\t");
    return { id, name, year: +year, semester: +semester, elective: elective.trim() === "1", index, words: [] };
  });
const SUBJECT_BY_ID = new Map(SUBJECTS.map((s) => [s.id, s]));
const SUBJECT_BY_NAME = new Map(SUBJECTS.map((s) => [s.name, s]));

// ---- Curricula (curricula.txt: major, course id, year, semester, elective) ----
// Which major takes which course and when. Courses not in subjects.txt yet (no word library) are skipped.
const CURRICULA = new Map();      // major -> Map(course id -> { year, semester, elective })
for (const line of fs.readFileSync(path.join(DATA, "curricula.txt"), "utf8").split("\n")) {
  if (!line.trim() || line.startsWith("#")) continue;
  const [major, id, year, semester, elective] = line.split("\t");
  if (!SUBJECT_BY_ID.has(id)) continue;
  if (!CURRICULA.has(major)) CURRICULA.set(major, new Map());
  CURRICULA.get(major).set(id, { year: +year, semester: +semester, elective: elective.trim() === "1" });
}
// Where a course sits for a major: its own year and semester, or null if the major doesn't take it.
const placement = (id, major) => (major && CURRICULA.get(major)?.get(id)) || null;
// The majors that take a course.
const majorsOf = (id) => [...CURRICULA].filter(([, m]) => m.has(id)).map(([major]) => major);

// ---- Dictionary: one object keyed by UUID ----
// words.json: the word list with Oxford levels, used by games. oewn-extra.json: the rest of Open English WordNet
// (scripts/import-oewn.js), with no level: in search and word pages, never dealt in games.
const RAW = JSON.parse(fs.readFileSync(path.join(DATA, "words.json"), "utf8"));
const EXTRA_FILE = path.join(DATA, "oewn-extra.json");
const EXTRA = fs.existsSync(EXTRA_FILE) ? JSON.parse(fs.readFileSync(EXTRA_FILE, "utf8")) : {};
const WORDS = new Map();          // uuid -> word
const BY_TEXT = new Map();        // lower-case text -> [uuid, ...]

// The newer course libraries are written as files, one per course (server/libraries.js).
const LIBRARIES = require("./libraries").loadAll(SUBJECT_BY_ID);
for (const [uuid, w] of [...Object.entries(RAW), ...Object.entries(LIBRARIES), ...Object.entries(EXTRA).map(([u, w]) => [u, { ...w, extra: true }])]) {
  const subject = w.topic ? SUBJECT_BY_NAME.get(w.topic) : null;
  const word = {
    uuid,
    word: w.word,
    lower: w.word.toLowerCase(),
    pos: w.pos,
    level: w.level || null,
    topic: w.topic || null,
    subject: subject ? subject.id : null,
    definitions: w.definitions || [],
    examples: w.examples || [],
    extra: !!w.extra,               // from OEWN only: dictionary, not games
  };
  if (!word.definitions.length) continue;
  WORDS.set(uuid, word);
  if (!BY_TEXT.has(word.lower)) BY_TEXT.set(word.lower, []);
  BY_TEXT.get(word.lower).push(uuid);
  if (subject) subject.words.push(uuid);
}
const ALL_TEXTS = [...BY_TEXT.keys()];
// Which letters a text has, one bit each: a quick way to skip texts too different for a typo match.
const letterMask = (t) => { let m = 0; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i) - 97; if (c >= 0 && c < 26) m |= 1 << c; } return m; };
const MASKS = Uint32Array.from(ALL_TEXTS, letterMask);
const popcount = (x) => { x -= (x >>> 1) & 0x55555555; x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24; };

// ---- General words (not tied to a course), grouped by theme and level ----
const GENERAL = [];               // uuids
const THEMES = new Map();         // theme name -> [uuid, ...]
for (const w of WORDS.values()) {
  if (w.subject || w.extra) continue;
  GENERAL.push(w.uuid);
  if (w.topic) {
    if (!THEMES.has(w.topic)) THEMES.set(w.topic, []);
    THEMES.get(w.topic).push(w.uuid);
  }
}
const DIFFICULTY = { easy: ["A1", "A2", "B1"], medium: ["B1", "B2", "C1"], hard: ["B2", "C1", "C2"] };
const POS = ["noun", "verb", "adjective", "adverb"];

// ---- Quiz helpers ----
// A definition "gives the answer away" when it contains the word itself or a close form of it,
// like "of or relating to rhetoric" for "rhetorical", or "peppercorns" in the meaning of "pepper".
const tokens = (text) => text.toLowerCase().match(/[a-z]+/g) || [];
function sharesStem(a, b) {
  if (a.length < 4 || b.length < 4) return a === b;
  let n = 0;
  while (n < a.length && n < b.length && a[n] === b[n]) n++;
  const m = Math.min(a.length, b.length);
  return (n >= 4 && n >= m - 2) || (n >= 6 && n >= m - 3);
}
function givesAway(word, text) {
  const parts = tokens(word).filter((t) => t.length >= 3);
  return tokens(text).some((t) => parts.some((p) => sharesStem(p, t)));
}
// The first definition that doesn't contain the word, or null when every one does.
const fairDefs = new Map();
function fairDefinition(uuid) {
  if (!fairDefs.has(uuid)) {
    const w = WORDS.get(uuid);
    fairDefs.set(uuid, w ? w.definitions.find((d) => !givesAway(w.word, d)) || null : null);
  }
  return fairDefs.get(uuid);
}

// Words matching the Quiz filters.
//   from: "general" (themes = general-word topics) or "courses" (courses = course ids; the caller checks ownership)
//   An empty themes/courses list means all of them. pos: a list of parts of speech; empty means all.
// Words whose every definition gives the word away are left out.
function quizPool({ from, themes = [], courses = [], difficulty, pos = [] }) {
  let pool;
  if (from === "courses") pool = courses.flatMap((id) => (SUBJECT_BY_ID.get(id) || { words: [] }).words);
  else pool = themes.length ? themes.flatMap((t) => THEMES.get(t) || []) : GENERAL;
  const levels = DIFFICULTY[difficulty];
  const seen = new Set();
  return pool.filter((u) => {
    if (seen.has(u)) return false;
    seen.add(u);
    const w = WORDS.get(u);
    if (levels && w.level && !levels.includes(w.level)) return false;
    if (levels && !w.level && from !== "courses") return false;
    if (pos.length && !pos.includes(w.pos)) return false;
    return !!fairDefinition(u);
  });
}

const LEVEL_RANK = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 };
const SAME_POS_MIN = 15;   // fewer same-kind words than this in the pool: allow other parts of speech

// A question in the style of SAT vocabulary items. Wrong options come only from the quiz pool (the chosen
// topics). They are the same part of speech as the answer when the pool has enough such words; in a small
// pool, any part of speech is allowed, so the same few words don't come back in every question.
// They are close to the answer in level (and, for meanings, in length), never another form of the
// answer word, and words already used as wrong options in this quiz are picked last.
function questionFrom(uuid, pool, optionCount = 4, used = new Set()) {
  const answer = WORDS.get(uuid);
  const definition = fairDefinition(uuid) || answer.definitions[0];
  const rank = LEVEL_RANK[answer.level] || 4;
  const seen = new Set([answer.lower, definition.toLowerCase()]);
  const options = [uuid];
  const samePos = pool.reduce((n, u) => n + (u !== uuid && WORDS.get(u).pos === answer.pos ? 1 : 0), 0);
  const strict = samePos >= SAME_POS_MIN;
  const picks = [];
  for (const other of shuffle(pool.slice())) {
    if (picks.length >= 80) break;
    const w = WORDS.get(other);
    if (other === uuid || seen.has(w.lower) || (strict && w.pos !== answer.pos)) continue;
    const def = fairDefinition(other);
    if (!def || seen.has(def.toLowerCase())) continue;
    if (sharesStem(w.lower, answer.lower) || givesAway(w.word, definition) || givesAway(answer.word, def)) continue;
    const levelGap = Math.abs((LEVEL_RANK[w.level] || 4) - rank);
    const lengthGap = Math.abs(Math.log((def.length + 10) / (definition.length + 10)));
    const posGap = w.pos === answer.pos ? 0 : 1.5;
    const reuse = used.has(other) ? 4 : 0;
    picks.push({ other, w, def, score: levelGap + 3 * lengthGap + posGap + reuse + Math.random() * 0.8 });
  }
  picks.sort((x, y) => x.score - y.score);
  for (const p of picks) {
    if (options.length >= optionCount) break;
    if (seen.has(p.w.lower) || seen.has(p.def.toLowerCase())) continue;
    seen.add(p.w.lower); seen.add(p.def.toLowerCase());
    options.push(p.other);
  }
  return {
    id: crypto.randomBytes(6).toString("hex"),
    answer: uuid, definition, options: shuffle(options),
  };
}

function randomInt(n) {
  return crypto.randomInt(n);
}

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

// Edit distance with an early stop: returns max + 1 as soon as the distance is too big.
function editDistance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (cur[j] < rowMin) rowMin = cur[j];
    }
    if (rowMin > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

// Spotlight search. Exact = same text. Similar = starts with, contains, or a small typo.
function search(query, limit = 30) {
  const q = String(query || "").trim().toLowerCase().slice(0, 40);
  if (!q) return { exact: [], similar: [] };
  const exact = (BY_TEXT.get(q) || []).slice();
  const scored = [];
  const typos = q.length >= 4 ? (q.length >= 7 ? 2 : 1) : 0;
  const qMask = letterMask(q);
  for (let i = 0; i < ALL_TEXTS.length; i++) {
    const text = ALL_TEXTS[i];
    if (text === q) continue;
    let rank = -1;
    if (text.startsWith(q)) rank = 1;
    else if (q.length >= 3 && text.includes(q)) rank = 2;
    // One edit adds or removes at most 2 letters from the letter set.
    else if (typos && Math.abs(text.length - q.length) <= typos && popcount(MASKS[i] ^ qMask) <= 2 * typos) {
      const d = editDistance(q, text, typos);
      if (d <= typos) rank = 2 + d;       // 1 typo ranks above 2 typos
    }
    if (rank > 0) scored.push([rank, text.length, text]);
  }
  scored.sort((a, b) => a[0] - b[0] || a[1] - b[1] || (a[2] < b[2] ? -1 : 1));
  const similar = [];
  for (const [, , text] of scored) {
    for (const uuid of BY_TEXT.get(text)) {
      if (similar.length >= limit) break;
      similar.push(uuid);
    }
    if (similar.length >= limit) break;
  }
  return { exact, similar };
}

// A multiple-choice question: the word plus wrong options from the same library.
function makeQuestion(uuid, optionCount = 4) {
  const answer = WORDS.get(uuid);
  const pool = answer.subject ? SUBJECT_BY_ID.get(answer.subject).words : [];
  const seen = new Set([answer.lower, (answer.definitions[0] || "").toLowerCase()]);
  const options = [uuid];
  for (const other of shuffle(pool.slice())) {
    if (options.length >= optionCount) break;
    const w = WORDS.get(other);
    if (!seen.has(w.lower)) { seen.add(w.lower); options.push(other); }
  }
  return {
    id: crypto.randomBytes(6).toString("hex"),
    answer: uuid,
    definition: answer.definitions[0],
    subject: answer.subject,
    options: shuffle(options),
  };
}

// Words from the chosen libraries, shuffled, without repeating a word text.
function pickWords(subjectIds, count) {
  const ids = subjectIds && subjectIds.length ? subjectIds : SUBJECTS.map((s) => s.id);
  const pool = shuffle(ids.flatMap((id) => (SUBJECT_BY_ID.get(id) || { words: [] }).words));
  const seen = new Set();
  const out = [];
  for (const uuid of pool) {
    const w = WORDS.get(uuid);
    if (seen.has(w.lower)) continue;
    seen.add(w.lower);
    out.push(uuid);
    if (out.length >= count) break;
  }
  return out;
}

function card(uuid, opts = {}) {
  const w = WORDS.get(uuid);
  if (!w) return null;
  const base = { uuid, word: w.word, pos: w.pos, level: w.level, topic: w.topic, subject: w.subject };
  if (opts.locked) return { ...base, locked: true };
  return { ...base, definitions: w.definitions.slice(0, 3), examples: w.examples.slice(0, 2) };
}

module.exports = {
  CURRICULA, placement, majorsOf,
  SUBJECTS, SUBJECT_BY_ID, WORDS, THEMES, DIFFICULTY, POS, search, makeQuestion, pickWords, card, shuffle, randomInt,
  quizPool, questionFrom, fairDefinition,
};
