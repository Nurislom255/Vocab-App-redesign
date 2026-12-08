// import-oewn.js - builds data/oewn-extra.json: the Open English WordNet words that words.json doesn't have.
//   node scripts/import-oewn.js <folder>   (the unzipped OEWN JSON release, e.g. english-wordnet-2025-json.zip)
// Only plain one-word, lower-case lemmas (no phrases, names or abbreviations), one entry per word and part of
// speech that words.json is missing. Definitions and examples come from the word's synsets, in sense order.
// The words have no level: they're in search and word pages, not in games (server/words.js).
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const dir = process.argv[2];
if (!dir || !fs.existsSync(path.join(dir, "entries-a.json"))) {
  console.error("Usage: node scripts/import-oewn.js <folder with the unzipped OEWN JSON files>");
  process.exit(1);
}
const DATA = path.join(__dirname, "..", "data");
const SOURCE = "Open English WordNet 2025";
const POS = { n: "noun", v: "verb", a: "adjective", s: "adjective", r: "adverb" };
const MAX_DEFS = 4, MAX_EXAMPLES = 2;

// Stable ids: a UUID v5 of "oewn:<word>:<pos>", so re-running the import keeps every word's id (and saved words).
const NAMESPACE = Buffer.from("8f0d6c1e5a2b4c7d9e3f1a2b3c4d5e6f", "hex");
function uuid5(name) {
  const h = crypto.createHash("sha1").update(Buffer.concat([NAMESPACE, Buffer.from(name)])).digest();
  h[6] = (h[6] & 0x0f) | 0x50; h[8] = (h[8] & 0x3f) | 0x80;
  const x = h.subarray(0, 16).toString("hex");
  return `${x.slice(0, 8)}-${x.slice(8, 12)}-${x.slice(12, 16)}-${x.slice(16, 20)}-${x.slice(20)}`;
}

const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json"));
const read = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));

const synsets = new Map();
for (const f of files.filter((f) => /^(noun|verb|adj|adv)\./.test(f))) for (const [id, s] of Object.entries(read(f))) synsets.set(id, s);

const have = new Set(Object.values(JSON.parse(fs.readFileSync(path.join(DATA, "words.json"), "utf8")))
  .map((w) => w.word.toLowerCase() + "|" + w.pos));

const out = {};
let count = 0;
for (const f of files.filter((f) => f.startsWith("entries-")).sort()) {
  for (const [lemma, byPos] of Object.entries(read(f))) {
    if (!/^[a-z]{2,}$/.test(lemma)) continue;
    const merged = new Map();   // our part of speech -> senses ("a" and "s" are both adjectives)
    for (const [k, e] of Object.entries(byPos)) {
      const pos = POS[k];
      if (!pos || have.has(lemma + "|" + pos)) continue;
      if (!merged.has(pos)) merged.set(pos, []);
      merged.get(pos).push(...(e.sense || []));
    }
    for (const [pos, senses] of merged) {
      const definitions = [], examples = [];
      for (const s of senses) {
        const syn = synsets.get(s.synset);
        if (!syn) continue;
        for (const d of syn.definition || []) if (!definitions.includes(d)) definitions.push(d);
        for (const x of syn.example || []) {
          const text = typeof x === "string" ? x : x.text;
          if (text && new RegExp("\\b" + lemma.slice(0, Math.max(3, lemma.length - 2)), "i").test(text) && !examples.includes(text)) examples.push(text);
        }
      }
      if (!definitions.length) continue;
      const id = uuid5(`oewn:${lemma}:${pos}`);
      out[id] = { UUID: id, word: lemma, pos, level: null, topic: null,
        definitions: definitions.slice(0, MAX_DEFS), examples: examples.slice(0, MAX_EXAMPLES), level_source: SOURCE };
      count++;
    }
  }
}
fs.writeFileSync(path.join(DATA, "oewn-extra.json"), JSON.stringify(out));
console.log(`Wrote ${count} words to data/oewn-extra.json`);
