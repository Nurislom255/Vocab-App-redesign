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

// ---- Dictionary: one object keyed by UUID ----
const RAW = JSON.parse(fs.readFileSync(path.join(DATA, "words.json"), "utf8"));
const WORDS = new Map();          // uuid -> word
const BY_TEXT = new Map();        // lower-case text -> [uuid, ...]

for (const [uuid, w] of Object.entries(RAW)) {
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
  };
  if (!word.definitions.length) continue;
  WORDS.set(uuid, word);
  if (!BY_TEXT.has(word.lower)) BY_TEXT.set(word.lower, []);
  BY_TEXT.get(word.lower).push(uuid);
  if (subject) subject.words.push(uuid);
}
const ALL_TEXTS = [...BY_TEXT.keys()];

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
  for (const text of ALL_TEXTS) {
    if (text === q) continue;
    let rank = -1;
    if (text.startsWith(q)) rank = 1;
    else if (q.length >= 3 && text.includes(q)) rank = 2;
    else if (typos && Math.abs(text.length - q.length) <= typos) {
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
  const seen = new Set([answer.lower]);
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
  SUBJECTS, SUBJECT_BY_ID, WORDS, search, makeQuestion, pickWords, card, shuffle, randomInt,
};
