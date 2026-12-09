// libraries.js - the course word libraries written as files (REDESIGN 5.9): data/libraries/<course id>.tsv.
//   One word per line: word <TAB> part of speech <TAB> definition <TAB> example. Lines starting with # are notes.
//   The course id must be in subjects.txt. (The first 15 libraries live in words.json, from the original app.)
//   Each word gets a fixed id made from its course and text, so saved words and progress survive edits elsewhere.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const DIR = path.join(__dirname, "..", "data", "libraries");
const POS = ["noun", "verb", "adjective", "adverb"];

// A UUID-shaped id from a hash of the course and the word (stable across restarts and edits).
function stableId(course, word) {
  const h = crypto.createHash("sha1").update("library:" + course + ":" + word.toLowerCase()).digest("hex");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-5${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`;
}

// Reads one library file: { entries: [{ line, word, pos, definition, example }], problems: [text] }.
function read(file) {
  const entries = [], problems = [];
  fs.readFileSync(file, "utf8").split("\n").forEach((raw, i) => {
    const line = raw.replace(/\r$/, "");
    if (!line.trim() || line.startsWith("#")) return;
    const cols = line.split("\t").map((c) => c.trim());
    if (cols.length !== 4 || cols.some((c) => !c)) { problems.push(`line ${i + 1}: needs 4 tab-separated columns`); return; }
    const [word, pos, definition, example] = cols;
    entries.push({ line: i + 1, word, pos, definition, example });
  });
  return { entries, problems };
}

// Every library file whose course exists, as words.json-shaped entries keyed by id.
function loadAll(subjectById) {
  const out = {};
  if (!fs.existsSync(DIR)) return out;
  for (const f of fs.readdirSync(DIR).filter((f) => f.endsWith(".tsv"))) {
    const id = f.slice(0, -4), subject = subjectById.get(id);
    if (!subject) continue;
    for (const e of read(path.join(DIR, f)).entries)
      out[stableId(id, e.word)] = { word: e.word, pos: e.pos, level: null, topic: subject.name, definitions: [e.definition], examples: [e.example] };
  }
  return out;
}

module.exports = { DIR, POS, read, loadAll, stableId };
