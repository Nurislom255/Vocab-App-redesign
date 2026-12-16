// quiz.js - the single-player Quiz (and Review), and fair timing for every game's answers.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const W = require("./words");
const P = require("./players");
const live = require("./live");
const V = require("./vocab");
const { UserError } = P;

const MIN_HUMAN_MS = 250;              // nobody reads a definition and answers faster than this
const TIMING_MARGIN_MS = 500;          // allowed difference on top of the measured connection delay
const now = () => Date.now();

// ---------------------------------------------------------------------------
// Fair timing: trust the device's time if it agrees with what the server saw
// ---------------------------------------------------------------------------
// shownAt  = when the server sent the question to this player
// deviceMs = what the browser measured from showing the question to the answer
// The server's own measurement includes the trip there and back, so the two should differ
// by about one round trip (rtt). If they agree, use the device time; if not, use the server's.
function fairTime(userId, shownAt, deviceMs, limitMs) {
  const serverMs = now() - shownAt;
  const rtt = Math.min(live.rtt(userId), 2000);
  const device = Number(deviceMs);
  const agrees = Number.isFinite(device) && device >= MIN_HUMAN_MS && device <= serverMs + 50
    && device >= serverMs - rtt - TIMING_MARGIN_MS;
  const used = agrees ? device : Math.max(MIN_HUMAN_MS, serverMs - rtt);
  return { ms: Math.min(Math.round(used), limitMs), trusted: agrees, serverMs, rtt };
}

// ---------------------------------------------------------------------------
// Quiz (single player): 10 questions, no hard time limit.
// Each question goes one of two ways, chosen by the server (half each): show a word and pick its meaning,
// or show a meaning and pick the word.
// A right answer earns the word's level points, plus a bonus within 12 s. A wrong answer earns nothing.
// The only hint removes one wrong option and costs 10 points at once, whether or not the answer is then right.
// ---------------------------------------------------------------------------
const QUIZ_COUNT = 10;
const QUIZ_BONUS_MS = 12000, QUIZ_BONUS = 5, QUIZ_HINT_COST = 10, QUIZ_MAX_HINTS = 2;
const LEVEL_POINTS = { A1: 10, A2: 10, B1: 20, B2: 20, C1: 30, C2: 30 };
const quizzes = new Map();   // userId -> quiz
// A quiz left unfinished for 3 hours is forgotten (the player can start a new one any time).
setInterval(() => {
  for (const [id, quiz] of quizzes) if (now() - quiz.at > 3 * 60 * 60 * 1000) quizzes.delete(id);
}, 30 * 60 * 1000).unref();

function levelPoints(uuid) {
  return LEVEL_POINTS[W.WORDS.get(uuid).level] || 20;
}

// Review: the words due for review (answered wrong and not yet right), up to 10, with general words as wrong options.
function reviewStart(user) {
  const words = W.shuffle(P.dueWords(user.id, QUIZ_COUNT));
  if (!words.length) throw new UserError("No words are due for review right now.");
  const pool = W.quizPool({ from: "general", themes: [], courses: [], difficulty: null, pos: [] });
  const dirs = W.shuffle(words.map((_, i) => (i % 2 ? "word" : "meaning")));
  quizzes.set(user.id, { words, dirs, pool, used: new Set(), n: 0, score: 0, correct: 0, q: null, at: now() });
  return { total: words.length, title: "Review" };
}

function quizStart(user, body) {
  if (body.from === "review") return reviewStart(user);
  const from = body.from === "courses" ? "courses" : "general";
  const owned = P.unlockedIds(user.id);
  const list = (v) => (Array.isArray(v) ? v.map(String).slice(0, 100) : []);
  let courses = [], themes = [];
  if (from === "courses") {
    courses = list(body.courses).filter((id) => owned.includes(id));
    if (!courses.length) courses = owned;
    if (!courses.length) throw new UserError("Unlock a course first.");
  } else themes = list(body.themes).filter((t) => W.THEMES.has(t));
  const difficulty = W.DIFFICULTY[body.difficulty] ? body.difficulty : null;
  const pos = list(body.pos).filter((p) => W.POS.includes(p));
  const pool = W.quizPool({ from, themes, courses, difficulty, pos });
  // General words without a difficulty: mostly at the player's level (vocab.js), or an even A/B/C mix
  // for new players (most dictionary words are C2, so a plain random pick would be almost all very hard).
  // Course words without a difficulty: A, B and C words evenly.
  const words = from === "general" && !difficulty
    ? V.pickByLevel(pool, V.levelWeights(user.id) || V.EVEN, QUIZ_COUNT)
    : evenMix(pool, difficulty);
  W.shuffle(words);
  if (words.length < QUIZ_COUNT) throw new UserError("Not enough words match these filters. Try a wider choice.");
  // Half the questions go each way, in random order.
  const dirs = W.shuffle(words.map((_, i) => (i % 2 ? "word" : "meaning")));
  quizzes.set(user.id, { words, dirs, pool, used: new Set(), n: 0, score: 0, correct: 0, q: null, at: now() });
  const names = from === "courses" ? courses.map((id) => W.SUBJECT_BY_ID.get(id).name) : themes;
  const title = names.length === 1 ? names[0]
    : from === "courses" ? (courses.length === owned.length ? "All your courses" : names.length + " courses")
    : names.length ? names.length + " topics" : "General words";
  return { total: words.length, title };
}

function evenMix(pool, difficulty) {
  const buckets = new Map();
  for (const u of pool) {
    const key = difficulty ? "all" : (W.WORDS.get(u).level || "?")[0];
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(u);
  }
  const lists = [...buckets.values()].map((l) => W.shuffle(l.slice()));
  const seen = new Set();
  const words = [];
  for (let i = 0; words.length < QUIZ_COUNT && lists.some((l) => i < l.length); i++) {
    for (const l of W.shuffle(lists.slice())) {
      if (i >= l.length || words.length >= QUIZ_COUNT) continue;
      const t = W.WORDS.get(l[i]).lower;
      if (seen.has(t)) continue;
      seen.add(t); words.push(l[i]);
    }
  }
  return words;
}

// dir "word": the prompt is a word and the options are meanings.
// dir "meaning": the prompt is a meaning and the options are words.
function quizView(quiz) {
  const q = quiz.q;
  const w = W.WORDS.get(q.answer);
  const asWord = q.dir === "word";
  return {
    number: quiz.n, total: quiz.words.length, id: q.id, dir: q.dir,
    prompt: asWord ? w.word : q.definition, level: w.level, pos: w.pos,
    options: q.options.map((u) => {
      const o = W.WORDS.get(u);
      return { id: u, text: asWord ? (u === q.answer ? q.definition : W.fairDefinition(u) || o.definitions[0]) : o.word, removed: q.removed.includes(u) };
    }),
    hints: q.removed.length, maxHints: QUIZ_MAX_HINTS, hintCost: QUIZ_HINT_COST,
    points: levelPoints(q.answer), bonus: QUIZ_BONUS, bonusMs: QUIZ_BONUS_MS, score: quiz.score,
  };
}

function quizNext(user) {
  const quiz = quizzes.get(user.id);
  if (!quiz) throw new UserError("Start a quiz first.");
  if (quiz.q && !quiz.q.done) return quizView(quiz);
  if (quiz.n >= quiz.words.length) throw new UserError("The quiz is over.");
  quiz.at = now();
  const q = W.questionFrom(quiz.words[quiz.n], quiz.pool, 4, quiz.used);
  q.options.forEach((o) => { if (o !== q.answer) quiz.used.add(o); });
  quiz.q = { ...q, dir: quiz.dirs[quiz.n], shownAt: now(), removed: [], done: false };
  quiz.n++;
  return quizView(quiz);
}

// Removes one wrong option. The cost comes off the score straight away.
function quizHint(user) {
  const quiz = quizzes.get(user.id);
  if (!quiz || !quiz.q || quiz.q.done) throw new UserError("There's no question to give a hint for.");
  const q = quiz.q;
  if (q.removed.length >= QUIZ_MAX_HINTS) throw new UserError("You can remove at most " + QUIZ_MAX_HINTS + " options.");
  const left = q.options.filter((o) => o !== q.answer && !q.removed.includes(o));
  q.removed.push(left[W.randomInt(left.length)]);
  quiz.score -= QUIZ_HINT_COST;
  return quizView(quiz);
}

function quizAnswer(user, choice, deviceMs) {
  const quiz = quizzes.get(user.id);
  if (!quiz || !quiz.q || quiz.q.done) throw new UserError("There's no question to answer.");
  const q = quiz.q;
  if (!q.options.includes(choice) || q.removed.includes(choice)) throw new UserError("Pick one of the answers shown.");
  q.done = true;
  const t = fairTime(user.id, q.shownAt, deviceMs, 10 * 60000);
  const correct = choice === q.answer;
  let points = 0, bonus = 0;
  if (correct) {
    quiz.correct++;
    points = levelPoints(q.answer);
    if (t.ms <= QUIZ_BONUS_MS) bonus = QUIZ_BONUS;
  }
  quiz.score += points + bonus;
  P.recordAnswer(user.id, q.answer, correct);
  const result = {
    correct, answer: q.answer, points, bonus, hintCost: q.removed.length * QUIZ_HINT_COST, score: quiz.score,
    seconds: Math.round(t.ms / 100) / 10, card: W.card(q.answer), meaning: q.definition, saved: P.savedIn(user.id, q.answer),
  };
  if (quiz.n >= quiz.words.length) {
    const final = Math.max(0, quiz.score);      // hints can push the running score below zero; rewards can't go negative
    const coins = Math.round(final / 10);
    P.recordGame(user.id, { mode: "quiz", opponents: "solo", score: final, correct: quiz.correct,
      coins, xp: final, players: 1, place: 1 });
    result.summary = { correct: quiz.correct, total: quiz.words.length, score: final, raw: quiz.score, coins, xp: final };
    quizzes.delete(user.id);
  }
  return result;
}

function quizOptions(user) {
  const owned = new Set(P.unlockedIds(user.id));
  return {
    courses: W.SUBJECTS.filter((s) => owned.has(s.id)).map((s) => ({ id: s.id, name: s.name })),
    themes: [...W.THEMES.entries()].filter(([, l]) => l.length >= 40).map(([name]) => name).sort(),
    difficulties: Object.keys(W.DIFFICULTY), pos: W.POS,
  };
}

module.exports = { fairTime, quizStart, quizNext, quizHint, quizAnswer, quizOptions };
