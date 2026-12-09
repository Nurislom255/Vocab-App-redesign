// check-libraries.js - checks the course word libraries in data/libraries/*.tsv (REDESIGN 5.9).
//   Run: corepack pnpm check:libraries          Exits with 1 if any library has a problem.
//   Checks: the course exists (subjects.txt) and some major takes it (curricula.txt); 50-65 words; no word twice;
//   a known part of speech; the definition never gives the word away (the Quiz would drop it, 3.10h); the example
//   uses the word; sentences end with a full stop.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const fs = require("fs");
const path = require("path");
const L = require("../server/libraries");

const DATA = path.join(__dirname, "..", "data");
const subjects = new Set(fs.readFileSync(path.join(DATA, "subjects.txt"), "utf8").split("\n").filter((l) => l.trim()).map((l) => l.split("\t")[0]));
const taught = new Set(fs.readFileSync(path.join(DATA, "curricula.txt"), "utf8").split("\n")
  .filter((l) => l.trim() && !l.startsWith("#")).map((l) => l.split("\t")[1]));

// The part of a word that its other forms share ("ventricle" -> "ventric", "stress" -> "stres").
const stem = (w) => { const t = w.toLowerCase(); return t.length <= 4 ? t : t.slice(0, Math.max(4, t.length - 3)); };
const words = (text) => text.toLowerCase().match(/[a-z0-9]+/g) || [];

let failed = 0, total = 0;
const files = fs.existsSync(L.DIR) ? fs.readdirSync(L.DIR).filter((f) => f.endsWith(".tsv")).sort() : [];
for (const f of files) {
  const id = f.slice(0, -4), { entries, problems } = L.read(path.join(L.DIR, f));
  if (!subjects.has(id)) problems.push(`"${id}" is not in subjects.txt`);
  if (!taught.has(id)) problems.push(`no major takes "${id}" in curricula.txt`);
  if (entries.length < 50 || entries.length > 65) problems.push(`${entries.length} words (want 50-65)`);
  const seen = new Map();
  for (const e of entries) {
    const at = `line ${e.line} "${e.word}"`, key = e.word.toLowerCase();
    if (seen.has(key)) problems.push(`${at}: also on line ${seen.get(key)}`);
    seen.set(key, e.line);
    if (!L.POS.includes(e.pos)) problems.push(`${at}: part of speech "${e.pos}" (use ${L.POS.join(", ")})`);
    // Every part of the headword (each word of a phrase, 3+ letters) must stay out of the definition.
    for (const part of words(e.word).filter((p) => p.length >= 3)) {
      const s = stem(part);
      if (words(e.definition).some((d) => d.startsWith(s))) problems.push(`${at}: the definition gives it away ("${part}")`);
    }
    const first = words(e.word)[0];
    if (!e.example.toLowerCase().includes(stem(first))) problems.push(`${at}: the example doesn't use the word`);
    for (const [name, text] of [["definition", e.definition], ["example", e.example]])
      if (!/[.!?]$/.test(text)) problems.push(`${at}: the ${name} should end with a full stop`);
    if (e.definition.length > 160) problems.push(`${at}: the definition is long (${e.definition.length} characters; keep under 160)`);
  }
  // The server's own test (words.js): the Quiz must be able to use this definition.
  const W = require("../server/words");
  for (const e of entries) {
    const uuid = L.stableId(id, e.word);
    if (W.WORDS.has(uuid) && !W.fairDefinition(uuid)) problems.push(`line ${e.line} "${e.word}": the Quiz treats the definition as giving the word away`);
  }
  total += entries.length;
  if (problems.length) { failed++; console.log(`✗ ${id}`); problems.forEach((p) => console.log("    " + p)); }
  else console.log(`✓ ${id}: ${entries.length} words`);
}
console.log(`\n${files.length} libraries, ${total} words, ${failed} with problems.`);
process.exit(failed ? 1 : 0);
