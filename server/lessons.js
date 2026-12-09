// lessons.js - loads the lessons in content/lessons/<course>/<name>.md, checks them, and records answers.
//
// A lesson file is Markdown with a small header and free sections (the template is flexible):
//
//   ---
//   title: The derivative
//   word: derivative            (the word this lesson teaches; one word ≈ one lesson)
//   week: 4                     (syllabus week)
//   topic: The derivative       (that week's syllabus topic)
//   tier: full                  (short | full | hard: full ≈ 2× a short lesson, hard ≈ 3×)
//   minutes: 3
//   majors: be, ie              (optional: only these majors see it; absent = every major)
//   weeks: cs=2, be=3           (optional: a different week number for some majors)
//   ---
//   ## Core idea ...            (required)
//   ## Key terms / Notation / In code / Worked example ...   (only the sections this word needs)
//   ## Example ...              (required: a heading with "example", "in code" or "try it")
//   ## Recap ...                (required)
//   ## Check yourself           (required: 1–3 questions, written like this)
//   ### Question text
//   - [ ] wrong option
//   - [x] right option
//   - [ ] wrong option
//   Why: one or two sentences.
//   ## Final test               (required. Passing it finishes the lesson. Two kinds of questions:
//                                - problems with a "Given:" line get new numbers every attempt (server/template.js);
//                                  every problem is in every attempt (4–8 of them);
//                                - theory questions (no "Given:") form a pool; each attempt draws enough to make 10,
//                                  and the pool must hold at least twice that many. None repeats "Check yourself".
//                                Every question must be answerable from this lesson (and earlier ones in the course).)
//
// Math is LaTeX between $...$ (inline) or $$...$$ (display). The app renders Markdown and math.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const fs = require("fs");
const path = require("path");
// The database is loaded only when needed, so "pnpm check:lessons" can run without it.
const db = () => require("./db");
const T = require("./template");

const ROOT = path.join(__dirname, "..", "content", "lessons");
const TIERS = { short: 200, full: 420, hard: 620 };     // most prose words allowed (code and math not counted)
const XP_PER_CORRECT = 10, COINS_PER_CORRECT = 2;
const TEST_SIZE = 10, TEST_PASS = 8;                     // final test: 10 questions, pass with 8 right
const MIN_PROBLEMS = 4, MAX_PROBLEMS = 8;                // problems (new numbers each time) per test
const TEST_XP = 50, TEST_COINS = 10;                     // given once, the first time a test is passed

// ---------------------------------------------------------------------------
// Parsing and checks
// ---------------------------------------------------------------------------
function parse(text, id) {
  const m = text.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) return { id, problems: ["missing the --- header ---"] };
  const meta = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) meta[kv[1]] = kv[2].trim();
  }
  const [main, testPart = ""] = m[2].split(/^## Final test\s*$/m);
  const [body, quiz = ""] = main.split(/^## Check yourself\s*$/m);
  return {
    id, course: id.split("/")[0], title: meta.title || "", word: meta.word || "",
    week: Number(meta.week) || 0, topic: meta.topic || "", tier: meta.tier || "short",
    minutes: Number(meta.minutes) || 2, majors: listMajors(meta.majors), weeks: weekMap(meta.weeks), body: body.trim(), questions: parseQuestions(quiz), test: parseQuestions(testPart), problems: [],
  };
}

const MAJORS = ["cs", "be", "ie"];
function listMajors(text) {
  return text ? text.split(",").map((x) => x.trim().toLowerCase()).filter(Boolean) : null;
}
function weekMap(text) {
  const w = {};
  for (const part of (text || "").split(",")) {
    const kv = part.match(/^\s*(\w+)\s*=\s*(\d+)\s*$/);
    if (kv) w[kv[1].toLowerCase()] = Number(kv[2]);
  }
  return w;
}

function parseQuestions(text) {
  const questions = [];
  for (const block of text.split(/^### /m).slice(1)) {
    const lines = block.split("\n");
    const q = { text: lines[0].trim(), options: [], answer: -1, marked: 0, why: "", given: null, require: [] };
    for (const l of lines.slice(1)) {
      const opt = l.match(/^- \[( |x)\] (.+)$/);
      if (opt) { if (opt[1] === "x") { q.answer = q.options.length; q.marked++; } q.options.push(opt[2].trim()); }
      else if (/^Given:/.test(l)) q.given = l.replace(/^Given:\s*/, "").trim();
      else if (/^Require:/.test(l)) q.require.push(l.replace(/^Require:\s*/, "").trim());
      else if (/^Why:/.test(l)) q.why = l.replace(/^Why:\s*/, "").trim();
      else if (q.why && l.trim()) q.why += " " + l.trim();
    }
    questions.push(q);
  }
  return questions;
}

const proseWords = (md) => md
  .replace(/```[\s\S]*?```/g, " ").replace(/\$\$[\s\S]*?\$\$/g, " ").replace(/\$[^$\n]+\$/g, " x ")
  .split(/\s+/).filter((w) => /[A-Za-z]/.test(w)).length;

// The automatic checks every lesson must pass (also run by "pnpm check:lessons").
function check(lesson) {
  const p = lesson.problems;
  if (p.length) return p;
  if (!lesson.title) p.push("no title");
  if (!lesson.word) p.push("no word");
  if (!lesson.week) p.push("no week");
  for (const m of [...(lesson.majors || []), ...Object.keys(lesson.weeks || {})])
    if (!MAJORS.includes(m)) p.push(`unknown major "${m}" (use ${MAJORS.join(", ")})`);
  if (!TIERS[lesson.tier]) p.push("tier must be short, full or hard");
  const heads = [...lesson.body.matchAll(/^## (.+)$/gm)].map((h) => h[1].toLowerCase());
  if (!heads.includes("core idea")) p.push('missing "## Core idea"');
  if (!heads.some((h) => /example|in code|try it/.test(h))) p.push("missing an example section");
  if (!heads.includes("recap")) p.push('missing "## Recap"');
  for (const h of heads) {
    const section = lesson.body.split(new RegExp("^## " + h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$", "mi"))[1] || "";
    if (!section.split(/^## /m)[0].trim()) p.push(`section "${h}" is empty`);
  }
  const words = proseWords(lesson.body);
  if (TIERS[lesson.tier] && words > TIERS[lesson.tier]) p.push(`too long for a ${lesson.tier} lesson: ${words} words (max ${TIERS[lesson.tier]})`);
  if (lesson.questions.length < 1 || lesson.questions.length > 3) p.push("needs 1–3 questions under ## Check yourself");
  const problems = lesson.test.filter((q) => q.given), theory = lesson.test.filter((q) => !q.given);
  const slots = TEST_SIZE - problems.length;
  if (problems.length < MIN_PROBLEMS || problems.length > MAX_PROBLEMS)
    p.push(`## Final test needs ${MIN_PROBLEMS}–${MAX_PROBLEMS} problems with a "Given:" line (has ${problems.length})`);
  else if (theory.length < 2 * slots)
    p.push(`## Final test draws ${slots} theory questions, so it needs at least ${2 * slots} in the pool (has ${theory.length})`);
  if (lesson.questions.some((q) => q.given)) p.push('"Check yourself" questions can\'t use "Given:" (only the final test can)');
  problems.forEach((q, i) => {
    try { T.parseGiven(q.given); T.instance(q); }
    catch (e) { p.push(`problem "${q.text.slice(0, 40)}…": ${e.message}`); }
  });
  const checkTexts = new Set(lesson.questions.map((q) => q.text));
  for (const [name, list] of [["question", lesson.questions], ["test question", lesson.test]]) {
    list.forEach((q, i) => {
      if (q.options.length < 3 || q.options.length > 4) p.push(`${name} ${i + 1}: needs 3–4 options`);
      if (q.marked !== 1) p.push(`${name} ${i + 1}: mark exactly one option with [x]`);
      if (!q.why) p.push(`${name} ${i + 1}: add a "Why:" line`);
      if (new Set(q.options).size !== q.options.length) p.push(`${name} ${i + 1}: two options are the same`);
    });
  }
  lesson.test.forEach((q, i) => { if (checkTexts.has(q.text)) p.push(`test question ${i + 1} repeats a "Check yourself" question`); });
  lesson.words = words;
  return p;
}

function loadAll() {
  const lessons = [];
  if (!fs.existsSync(ROOT)) return lessons;
  for (const course of fs.readdirSync(ROOT).sort()) {
    const dir = path.join(ROOT, course);
    if (!fs.statSync(dir).isDirectory()) continue;
    for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort()) {
      const lesson = parse(fs.readFileSync(path.join(dir, f), "utf8"), course + "/" + f.slice(0, -3));
      check(lesson);
      lessons.push(lesson);
    }
  }
  return lessons;
}

const LESSONS = loadAll();
const BY_ID = new Map(LESSONS.map((l) => [l.id, l]));
for (const l of LESSONS) if (l.problems.length) console.warn(`Lesson ${l.id}: ${l.problems.join("; ")}`);

// ---------------------------------------------------------------------------
// What the app asks for
// ---------------------------------------------------------------------------
function progressOf(userId, lessonId) {
  return db().all("SELECT q, choice, correct FROM lesson_answers WHERE user_id = ? AND lesson_id = ? ORDER BY q", userId, lessonId);
}

// Which lessons a major sees, and under which week. A course "needs a major" when some of its lessons are
// for certain majors only; until the player picks one, they see just the lessons every major shares.
const shownTo = (l, major) => !l.majors || (major && l.majors.includes(major));
const weekFor = (l, major) => (major && l.weeks[major]) || l.week;
function courseList(courseId, major) {
  return LESSONS.filter((l) => l.course === courseId && shownTo(l, major))
    .map((l) => ({ l, week: weekFor(l, major) }))
    .sort((a, b) => a.week - b.week || a.l.week - b.l.week || a.l.id.localeCompare(b.l.id));
}
const needsMajor = (courseId) => LESSONS.some((l) => l.course === courseId && (l.majors || Object.keys(l.weeks).length));

// Lessons of one course, grouped by syllabus week, with the player's progress.
function courseLessons(userId, courseId, major) {
  const rows = db().all("SELECT lesson_id, COUNT(*) AS n, SUM(correct) AS right FROM lesson_answers WHERE user_id = ? AND lesson_id LIKE ? GROUP BY lesson_id",
    userId, courseId + "/%");
  const done = new Map(rows.map((r) => [r.lesson_id, r]));
  const tests = new Map(db().all("SELECT lesson_id, best, passed_at FROM lesson_tests WHERE user_id = ? AND lesson_id LIKE ?", userId, courseId + "/%")
    .map((r) => [r.lesson_id, r]));
  const weeks = new Map();
  for (const { l, week } of courseList(courseId, major)) {
    if (!weeks.has(week)) weeks.set(week, { week, topic: l.topic, lessons: [] });
    const d = done.get(l.id), t = tests.get(l.id);
    weeks.get(week).lessons.push({
      id: l.id, title: l.title, word: l.word, tier: l.tier, minutes: l.minutes,
      started: !!d, best: t ? t.best : null, passed: !!(t && t.passed_at), testSize: TEST_SIZE,
    });
  }
  return [...weeks.values()];
}

function countByCourse(major) {
  const n = {};
  for (const l of LESSONS) if (shownTo(l, major)) n[l.course] = (n[l.course] || 0) + 1;
  return n;
}

// Lessons finished (final test passed) per course, for one player (only lessons their major sees).
function passedByCourse(userId, major) {
  const n = {};
  for (const r of db().all("SELECT lesson_id FROM lesson_tests WHERE user_id = ? AND passed_at IS NOT NULL", userId)) {
    const l = BY_ID.get(r.lesson_id);
    if (l && shownTo(l, major)) n[l.course] = (n[l.course] || 0) + 1;
  }
  return n;
}

// The lesson after this one in the player's own course list.
function nextOf(l, major) {
  const list = courseList(l.course, major).map((x) => x.l);
  const next = list[list.indexOf(l) + 1];
  return next && list.includes(l) ? { id: next.id, title: next.title } : null;
}

// A lesson for the screen. Right answers are not sent until the player answers.
function lesson(userId, id, major) {
  const l = BY_ID.get(String(id));
  if (!l) return null;
  const answered = progressOf(userId, l.id).map((a) => ({ ...a, correct: !!a.correct, answer: l.questions[a.q]?.answer, why: l.questions[a.q]?.why }));
  return {
    id: l.id, course: l.course, title: l.title, word: l.word, week: weekFor(l, major), topic: l.topic, tier: l.tier, minutes: l.minutes,
    body: l.body, questions: l.questions.map((q) => ({ text: q.text, options: q.options })), answered,
    reward: { xp: XP_PER_CORRECT, coins: COINS_PER_CORRECT },
    test: testStatus(userId, l),
    next: nextOf(l, major),
  };
}

// The first answer to each question counts; a right first answer earns XP and coins.
function answer(userId, id, q, choice, P) {
  const l = BY_ID.get(String(id));
  if (!l) throw new P.UserError("That lesson doesn't exist.");
  const question = l.questions[Number(q)];
  if (!question) throw new P.UserError("That question doesn't exist.");
  choice = Number(choice);
  if (!(choice >= 0 && choice < question.options.length)) throw new P.UserError("Pick one of the options.");
  const correct = choice === question.answer;
  const { one, run } = db();
  const before = one("SELECT correct FROM lesson_answers WHERE user_id = ? AND lesson_id = ? AND q = ?", userId, l.id, Number(q));
  let reward = null;
  if (!before) {
    run("INSERT INTO lesson_answers (user_id, lesson_id, q, choice, correct, at) VALUES (?, ?, ?, ?, ?, ?)",
      userId, l.id, Number(q), choice, correct ? 1 : 0, Date.now());
    if (correct) {
      P.addXP(userId, XP_PER_CORRECT);
      P.addCoins(userId, COINS_PER_CORRECT);
      reward = { xp: XP_PER_CORRECT, coins: COINS_PER_CORRECT };
    }
  }
  const n = one("SELECT COUNT(*) AS n FROM lesson_answers WHERE user_id = ? AND lesson_id = ?", userId, l.id).n;
  return { correct, answer: question.answer, why: question.why, reward, counted: !before, done: n >= l.questions.length };
}

// ---------------------------------------------------------------------------
// Final test: 10 questions in a shuffled order with shuffled options. The right answers stay on the server
// until the test is handed in. Passing (8 of 10) finishes the lesson; it can be retaken any time.
// ---------------------------------------------------------------------------
const openTests = new Map();      // userId -> { lessonId, items: [{ qi, order }] }

function testStatus(userId, l) {
  const t = db().one("SELECT best, attempts, passed_at FROM lesson_tests WHERE user_id = ? AND lesson_id = ?", userId, l.id);
  return { size: TEST_SIZE, pass: TEST_PASS, best: t ? t.best : null, attempts: t ? t.attempts : 0,
    passed: !!(t && t.passed_at), reward: { xp: TEST_XP, coins: TEST_COINS } };
}

const shuffled = (n) => {
  const a = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

// One attempt: every problem with fresh numbers, plus theory questions drawn from the pool, options shuffled.
function assembleTest(l) {
  const problems = l.test.filter((q) => q.given), theory = l.test.filter((q) => !q.given);
  const picked = [...problems.map((q) => T.instance(q)), ...shuffled(theory.length).slice(0, TEST_SIZE - problems.length).map((i) => theory[i])];
  return picked.map((q) => {
    const order = shuffled(q.options.length);
    return { text: q.text, options: order.map((o) => q.options[o]), answer: order.indexOf(q.answer), why: q.why };
  });
}

function startTest(userId, id, P) {
  const l = BY_ID.get(String(id));
  if (!l || !l.test.length) throw new P.UserError("That lesson has no test.");
  const assembled = assembleTest(l);
  const items = shuffled(assembled.length).map((i) => assembled[i]);
  openTests.set(userId, { lessonId: l.id, items });
  return {
    id: l.id, course: l.course, title: l.title, status: testStatus(userId, l),
    questions: items.map((q) => ({ text: q.text, options: q.options })),
  };
}

// choices: the picked option for each question, in the order they were shown (-1 or null = skipped).
function submitTest(userId, id, choices, P, major) {
  const open = openTests.get(userId);
  if (!open || open.lessonId !== String(id)) throw new P.UserError("This test has expired. Start it again.");
  if (!Array.isArray(choices) || choices.length !== open.items.length) throw new P.UserError("Answer every question first.");
  openTests.delete(userId);
  const l = BY_ID.get(open.lessonId);
  const review = open.items.map((q, i) => {
    const choice = Number.isInteger(choices[i]) ? choices[i] : -1;
    return { text: q.text, options: q.options, choice, answer: q.answer, correct: choice === q.answer, why: q.why };
  });
  const score = review.filter((r) => r.correct).length, passed = score >= TEST_PASS;
  const { one, run } = db();
  const before = one("SELECT best, passed_at FROM lesson_tests WHERE user_id = ? AND lesson_id = ?", userId, l.id);
  const now = Date.now();
  if (!before) run("INSERT INTO lesson_tests (user_id, lesson_id, best, attempts, passed_at, at) VALUES (?, ?, ?, 1, ?, ?)",
    userId, l.id, score, passed ? now : null, now);
  else run("UPDATE lesson_tests SET best = MAX(best, ?), attempts = attempts + 1, passed_at = COALESCE(passed_at, ?), at = ? WHERE user_id = ? AND lesson_id = ?",
    score, passed ? now : null, now, userId, l.id);
  let reward = null;
  if (passed && !(before && before.passed_at)) {
    P.addXP(userId, TEST_XP);
    P.addCoins(userId, TEST_COINS);
    reward = { xp: TEST_XP, coins: TEST_COINS };
  }
  const next = nextOf(l, major);
  return { score, size: review.length, pass: TEST_PASS, passed, firstPass: !!reward, reward, review,
    status: testStatus(userId, l), next };
}

module.exports = { MAJORS, needsMajor, assembleTest, TEST_SIZE, LESSONS, parse, check, loadAll, courseLessons, countByCourse, passedByCourse, lesson, answer, startTest, submitTest, TIERS };
