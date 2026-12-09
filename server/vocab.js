// vocab.js - how well a player knows each word level (A1–C2), from their own game answers.
//   Used for two things:
//   1. "How many words do I know?" on Profile: known share of each level × that level's size in the dictionary,
//      summed, with a range. Saved on the user with its date; a fresh one at most once a day.
//   2. Word picking for general words in Quiz, Card challenge and Matching: mostly words at the player's level,
//      some easier, some one step harder. New players get an even A/B/C mix until there's enough data.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const W = require("./words");
const { one, all, run } = require("./db");
const { UserError } = require("./players");

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
const PRIOR = { A1: 0.9, A2: 0.8, B1: 0.65, B2: 0.5, C1: 0.3, C2: 0.1 };   // a typical learner, before any answers
const PRIOR_WEIGHT = 2;          // the prior counts as 2 answered words per level
const READY_WORDS = 50;          // answered words (with a level) before the estimate is shown
const ADAPT_WORDS = 20;          // answered words before game words adapt
const UPDATE_EVERY = 24 * 3600 * 1000;
const COMFORT = 0.7;             // "your level" = the hardest level you know at least 70% of

// Dictionary words per level (fixed for the life of the server).
const SIZES = Object.fromEntries(LEVELS.map((l) => [l, 0]));
for (const w of W.WORDS.values()) if (SIZES[w.level] !== undefined) SIZES[w.level]++;
// The rest of Open English WordNet (no level, never in games): guessed as known at half the player's C2 rate,
// since most of them are rarer than the C2 words they've answered.
const RARE_SIZE = [...W.WORDS.values()].filter((w) => w.extra).length;
const RARE_FACTOR = 0.5;

// Per level: words answered, words known (more right than wrong answers) and the known share.
// Shares never rise with level (knowing more C2 than C1 words is almost always too few answers).
function levelSkill(userId) {
  const rows = all("SELECT word_uuid, correct, wrong FROM word_stats WHERE user_id = ? AND correct + wrong > 0", userId);
  const by = Object.fromEntries(LEVELS.map((l) => [l, { answered: 0, known: 0, share: 0 }]));
  let answered = 0;
  for (const r of rows) {
    const l = W.WORDS.get(r.word_uuid)?.level;
    if (!by[l]) continue;
    by[l].answered++; answered++;
    if (r.correct > r.wrong) by[l].known++;
  }
  let cap = 1;
  for (const l of LEVELS) {
    const b = by[l];
    b.share = Math.min(cap, (b.known + PRIOR[l] * PRIOR_WEIGHT) / (b.answered + PRIOR_WEIGHT));
    cap = b.share;
  }
  return { answered, by };
}

// The estimate: about how many dictionary words the player knows, with a 90% range.
function compute(userId) {
  const { answered, by } = levelSkill(userId);
  if (answered < READY_WORDS) return { ready: false, answered, need: READY_WORDS };
  let words = 0, variance = 0;
  const levels = LEVELS.map((l) => {
    const b = by[l], n = SIZES[l];
    words += b.share * n;
    variance += (n * n * b.share * (1 - b.share)) / (b.answered + PRIOR_WEIGHT);
    return { level: l, share: Math.round(b.share * 100) / 100, known: Math.round(b.share * n), size: n, answered: b.answered };
  });
  if (RARE_SIZE) {
    const c2 = by.C2, share = c2.share * RARE_FACTOR, n = RARE_SIZE;
    words += share * n;
    variance += (n * n * share * (1 - share)) / (c2.answered + PRIOR_WEIGHT);
    levels.push({ level: "Rare", share: Math.round(share * 100) / 100, known: Math.round(share * n), size: n, answered: 0 });
  }
  const spread = 1.64 * Math.sqrt(variance);
  const round = (x) => Math.max(0, Math.round(x / 50) * 50);
  return { ready: true, answered, words: round(words), low: round(words - spread), high: round(words + spread),
    total: LEVELS.reduce((s, l) => s + SIZES[l], 0) + RARE_SIZE, levels };
}

function saved(user) {
  const u = one("SELECT vocab_json, vocab_at FROM users WHERE id = ?", user.id);
  const estimate = u && u.vocab_json ? JSON.parse(u.vocab_json) : null;
  return { estimate, at: estimate ? u.vocab_at : 0, nextAt: estimate && estimate.ready ? u.vocab_at + UPDATE_EVERY : 0 };
}

// A fresh estimate, at most once a day (always allowed while it isn't ready yet).
function update(user, now = Date.now()) {
  const cur = saved(user);
  if (cur.nextAt > now) {
    const h = Math.ceil((cur.nextAt - now) / 3600000);
    throw new UserError(`You can update this again in ${h} hour${h === 1 ? "" : "s"}.`);
  }
  const estimate = compute(user.id);
  run("UPDATE users SET vocab_json = ?, vocab_at = ? WHERE id = ?", JSON.stringify(estimate), now, user.id);
  return saved(user);
}

// No data yet: a third A, a third B, a third C (as Quiz always did).
const EVEN = Object.fromEntries(LEVELS.map((l) => [l, 1]));

// How often each level should come up in this player's general words, or null for the even A/B/C mix.
// 60% at their level, 20% one easier, 20% one harder (shifted inward at A1 and C2).
function levelWeights(userId) {
  const { answered, by } = levelSkill(userId);
  if (answered < ADAPT_WORDS) return null;
  let i = 0;
  LEVELS.forEach((l, k) => { if (by[l].share >= COMFORT) i = k; });
  i = Math.min(Math.max(i, 1), LEVELS.length - 2);   // always one level either side
  const w = Object.fromEntries(LEVELS.map((l) => [l, 0]));
  w[LEVELS[i - 1]] = 0.2; w[LEVELS[i]] = 0.6; w[LEVELS[i + 1]] = 0.2;
  return w;
}

// Up to n words from list, levels drawn by weight (a level with no words left gives its share to the others).
// Words without a level are left out. One word per spelling.
function pickByLevel(list, weights, n) {
  const groups = new Map();
  for (const u of list) {
    const l = W.WORDS.get(u).level;
    if (!weights[l]) continue;
    if (!groups.has(l)) groups.set(l, []);
    groups.get(l).push(u);
  }
  for (const g of groups.values()) W.shuffle(g);
  const out = [], seen = new Set();
  while (out.length < n && groups.size) {
    let total = 0;
    for (const l of groups.keys()) total += weights[l];
    let r = Math.random() * total, level;
    for (const l of groups.keys()) { level = l; if ((r -= weights[l]) <= 0) break; }
    const g = groups.get(level), u = g.pop();
    if (!g.length) groups.delete(level);
    const t = W.WORDS.get(u).lower;
    if (seen.has(t)) continue;
    seen.add(t); out.push(u);
  }
  return out;
}

module.exports = { LEVELS, levelSkill, compute, saved, update, levelWeights, pickByLevel, EVEN };
