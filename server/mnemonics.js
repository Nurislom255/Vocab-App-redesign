// mnemonics.js - Mnemonics (REDESIGN 3.6-3.6b): study a set of words against the clock, then recall them.
//   Two modes, and matchmaking keeps them apart:
//     Standard: 10 words, 45 s to study, mostly A2-C1 (A1 and C2 rare), 4 choices per question.
//     Advanced: 13 words, 60 s to study, mostly B1-C1 (C2 uncommon, A2 rare), 5 choices per question.
//   Study: everyone sees the same words (word, level, part of speech, meaning; examples on request) and can move
//   between them freely. A player who is ready starts recalling early; when the study time runs out, everyone does.
//   Recall: each player on their own, not in lockstep. A meaning is shown and the player picks its word from the
//   studied words, 12 s per question (no answer = wrong). A right answer scores 10 / 20 / 30 by level (A / B / C)
//   plus a speed bonus (+10 under 4 s, +5 under 8 s).
//   The winner has the most right answers; on a tie, the lower total answer time wins.
// Rooms, seats, bots, matchmaking, friends rooms and rewards: rooms.js. Words: wordsource.js.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const crypto = require("crypto");
const W = require("./words");
const P = require("./players");
const R = require("./rooms");
const S = require("./wordsource");
const V = require("./vocab");
const { UserError } = P;
const { wait, between, rand, group, now } = R;

const READY_MS = 3000;
const QUESTION_MS = 12000;
const FEEDBACK_MS = 900;                       // right / wrong shows this long before the next question
const LEVEL_POINTS = { A: 10, B: 20, C: 30 };
const MODES = {
  standard: { name: "Standard", words: 10, studyMs: 45000, options: 4,
    weights: { A1: 0.03, A2: 0.24, B1: 0.24, B2: 0.24, C1: 0.22, C2: 0.03 } },
  advanced: { name: "Advanced", words: 13, studyMs: 60000, options: 5,
    weights: { A2: 0.04, B1: 0.28, B2: 0.30, C1: 0.28, C2: 0.10 } },
};
const speedBonus = (ms) => (ms < 4000 ? 10 : ms < 8000 ? 5 : 0);

const fresh = () => ({ stage: "study", order: [], q: 0, question: null, qSeq: 0, qShownAt: 0, last: null, answers: [], totalMs: 0, doneMs: null });

const hub = R.createHub({
  id: "mnemonics", name: "Mnemonics", event: "mnemonics", queueEvent: "mnemonicsQueue", modes: MODES,
  need: Object.fromEntries(Object.entries(MODES).map(([k, m]) => [k, m.words])),
  newPlayer: fresh,
  roomFields: () => ({ set: null, startedAt: 0, studyEndsAt: 0 }),
  reset: (room) => { room.set = null; },
  startGame: (room) => startGame(room),
  view: (room, viewerId) => view(room, viewerId),
  onLeave: (room, p) => { if (room.phase === "play" && p.stage !== "done") { p.stage = "done"; checkAllDone(room); } },
});
const { humans, byId, log, after, botAfter, broadcast } = hub;

// ---------------------------------------------------------------------------
// The words: the same set for everyone, levels drawn by the mode's weights.
// General words: ones no player here has mastered come first. Course words: the players' decks in turns
// (course words may have no level, so the weights can't apply), topped up with general words if a pick runs short.
// ---------------------------------------------------------------------------
function pickSet(room) {
  const m = MODES[room.mode];
  const ids = humans(room).map((p) => p.id);
  const mastered = ids.map((id) => P.masteredSet(id));
  const known = (u) => mastered.some((s) => s.has(u));
  const out = [], texts = new Set();
  const add = (list) => {
    for (const u of list) {
      if (out.length >= m.words) return;
      const w = W.WORDS.get(u);
      if (texts.has(w.lower) || !W.fairDefinition(u)) continue;
      texts.add(w.lower); out.push(u);
    }
  };
  if (room.words.from === "courses") add(room.humanPool);
  const general = S.sourceWords(room.words.from === "general" ? room.words : S.GENERAL_SOURCE);
  const weights = room.mix || m.weights;          // players of different levels: the room's shared mix (rooms.js)
  add(V.pickByLevel(general.filter((u) => !known(u)), weights, m.words * 2));
  add(V.pickByLevel(general, weights, m.words * 2));
  return out;
}

function startGame(room) {
  room.set = pickSet(room);
  for (const u of room.set) P.markMet(humans(room).map((p) => p.id), u);
  for (const p of room.players) Object.assign(p, fresh(), { correct: 0, score: 0 });
  room.phase = "ready";
  const m = MODES[room.mode];
  log(room, m.words + " words, " + m.studyMs / 1000 + " seconds to study them.");
  broadcast(room);
  after(room, wait(READY_MS), () => openStudy(room));
}

function openStudy(room) {
  const m = MODES[room.mode];
  room.phase = "play";
  room.startedAt = now();
  room.studyEndsAt = now() + wait(m.studyMs);
  after(room, wait(m.studyMs), () => endStudy(room));
  broadcast(room);
  for (const b of room.players.filter((p) => p.bot)) {
    botAfter(room, wait(m.studyMs * between(55, 100) / 100), () => { if (b.stage === "study") startRecall(room, b); });
  }
}

// Study time is up: whoever is still studying starts recalling. The main timer then only guards the end.
function endStudy(room) {
  if (room.phase !== "play") return;
  for (const p of room.players) if (p.stage === "study" && !p.left) startRecall(room, p, true);
  after(room, wait(room.set.length * QUESTION_MS + 5000), () => endGame(room));
  broadcast(room);
}

// ---------------------------------------------------------------------------
// Recall, each player on their own.
// ---------------------------------------------------------------------------
function startRecall(room, p, quiet = false) {
  p.stage = "recall";
  p.order = W.shuffle(room.set.slice());
  p.q = 0;
  if (!quiet) log(room, p.name + " started recalling.");
  nextQuestion(room, p, quiet);
}

// Choices: the right word and others from the studied set (same part of speech first), so elimination by
// "I never saw that word" doesn't work.
function makeQuestion(room, uuid) {
  const n = MODES[room.mode].options;
  const pos = W.WORDS.get(uuid).pos;
  const others = W.shuffle(room.set.filter((u) => u !== uuid));
  others.sort((a, b) => (W.WORDS.get(b).pos === pos) - (W.WORDS.get(a).pos === pos));
  const options = W.shuffle([uuid, ...others.slice(0, n - 1)]).map((u) => ({ id: crypto.randomBytes(4).toString("hex"), uuid: u }));
  return { uuid, definition: W.fairDefinition(uuid), options };
}

// delay: the question appears this much later (after the last answer's right / wrong), and its time starts then.
function nextQuestion(room, p, quiet = false, delay = 0) {
  if (p.q >= p.order.length) return finishPlayer(room, p);
  p.question = makeQuestion(room, p.order[p.q]);
  const seq = ++p.qSeq;
  p.qShownAt = now() + delay;
  if (!quiet) {
    const sentAt = broadcast(room);
    if (sentAt[p.id]) p.qShownAt = sentAt[p.id] + delay;
  }
  // No answer in time counts as wrong.
  botAfter(room, wait(QUESTION_MS + delay + (p.bot ? 0 : 600)), () => {
    if (room.phase === "play" && p.stage === "recall" && p.qSeq === seq) answer(room, p, null, QUESTION_MS);
  });
  if (p.bot) {
    const ms = between(1800, 9500);
    botAfter(room, wait(ms), () => {
      if (room.phase !== "play" || p.qSeq !== seq) return;
      const q = p.question;
      const right = Math.random() < p.skill[group(q.uuid)] * 0.9;
      const wrong = q.options.filter((o) => o.uuid !== q.uuid);
      const pick = right || !wrong.length ? q.options.find((o) => o.uuid === q.uuid) : wrong[rand(wrong.length)];
      answer(room, p, pick.id, ms);
    });
  }
}

function answer(room, p, optionId, ms) {
  const q = p.question;
  const opt = q.options.find((o) => o.id === optionId);
  const right = !!opt && opt.uuid === q.uuid;
  const rightId = q.options.find((o) => o.uuid === q.uuid).id;
  ms = Math.min(QUESTION_MS, Math.round(ms));
  let points = 0;
  if (right) {
    points = V.scaledPoints(room, p, q.uuid, LEVEL_POINTS[group(q.uuid)]) + speedBonus(ms);
    p.correct++;
    p.score += points;
  }
  p.totalMs += ms;
  p.answers.push({ uuid: q.uuid, picked: opt ? opt.uuid : null, right, ms, points });
  if (!p.bot) P.recordAnswer(p.id, q.uuid, right);
  p.last = { seq: p.qSeq, picked: opt ? opt.id : null, rightId, right, points };
  p.q++;
  nextQuestion(room, p, false, p.bot ? 0 : FEEDBACK_MS);
  return { right, rightId, points };
}

function finishPlayer(room, p) {
  p.stage = "done";
  p.question = null;
  p.doneMs = now() - room.startedAt;
  log(room, p.name + " finished: " + p.correct + " of " + room.set.length + ".");
  checkAllDone(room);
}

function checkAllDone(room) {
  if (room.phase !== "play") return;
  if (room.players.every((p) => p.stage === "done" || p.left)) endGame(room);
  else broadcast(room);
}

function endGame(room) {
  if (room.phase !== "play") return;
  for (const p of room.players) {
    // Questions never reached count as wrong, at full time.
    const missed = room.set.length - p.answers.length;
    if (missed > 0) p.totalMs += missed * QUESTION_MS;
    p.stage = "done";
    p.question = null;
  }
  hub.finish(room, {
    // Most right answers wins; with players of different levels, most points (which depend on each one's level).
    rank: (p) => (room.scaled ? p.score : p.correct),
    tie: (p) => p.totalMs,
    extra: (p) => ({ total: room.set.length, timeMs: p.totalMs }),
  });
}

// ---------------------------------------------------------------------------
// What each player sees.
// ---------------------------------------------------------------------------
function view(room, viewerId) {
  const me = byId(room, viewerId);
  const m = MODES[room.mode];
  const word = (u) => W.WORDS.get(u);
  const v = {
    code: room.code, kind: room.kind, mode: room.mode, modeName: m.name, phase: room.phase,
    seq: room.seq, hostId: room.hostId, me: viewerId, total: m.words, studyMs: m.studyMs, questionMs: QUESTION_MS,
    options: m.options, timeLeftMs: Math.max(0, room.deadline - now()), timerMs: room.timerMs || 0,
    studyLeftMs: room.phase === "play" ? Math.max(0, room.studyEndsAt - now()) : 0,
    players: room.players.map((p) => ({
      id: p.id, name: p.name, bot: p.bot, left: p.left, stage: p.stage,
      score: p.score, correct: p.correct, answered: p.answers.length,
    })),
    log: room.log.slice(-5), results: room.results,
  };
  if (!room.set || !me) return v;
  // The words to study, only while this player is studying.
  if (room.phase === "play" && me.stage === "study") {
    v.study = room.set.map((u) => ({ id: u, word: word(u).word, level: word(u).level, pos: word(u).pos,
      definition: W.fairDefinition(u), examples: word(u).examples.slice(0, 2) }));
  }
  if (room.phase === "play" && me.stage === "recall" && me.question) {
    const q = me.question;
    v.question = { n: me.q + 1, seq: me.qSeq, definition: q.definition,
      startsInMs: Math.max(0, me.qShownAt - now()), leftMs: Math.max(0, Math.min(QUESTION_MS, me.qShownAt + QUESTION_MS - now())),
      options: q.options.map((o) => ({ id: o.id, word: word(o.uuid).word })) };
  }
  if (room.phase === "play") v.last = me.last;
  if (room.phase === "ended") {
    const got = new Map(me.answers.map((a) => [a.uuid, a]));
    v.review = room.set.map((u) => {
      const a = got.get(u);
      return { word: word(u).word, level: word(u).level, meaning: W.fairDefinition(u),
        picked: a && a.picked && !a.right ? word(a.picked).word : null,
        result: !a ? "missed" : a.right ? "right" : a.picked ? "wrong" : "timeout", points: a ? a.points : 0 };
    });
  }
  return v;
}

// ---------------------------------------------------------------------------
// Player actions.
// ---------------------------------------------------------------------------
function playing(user) {
  const room = hub.myRoom(user);
  if (room.phase !== "play") throw new UserError("The game isn't running.");
  const p = byId(room, user.id);
  if (!p || p.left) throw new UserError("You're not in this game.");
  return { room, p };
}

// "I'm ready": start recalling before the study time runs out.
function ready(user) {
  const { room, p } = playing(user);
  if (p.stage !== "study") throw new UserError("You've already started recalling.");
  startRecall(room, p);
  return { ok: true };
}

// One answer. ms = the device's time since the question appeared (checked by fairTime).
function answerQuestion(user, body, fairTime) {
  const { room, p } = playing(user);
  if (p.stage !== "recall" || !p.question) throw new UserError("There's no question to answer.");
  if (Number(body.seq) !== p.qSeq) throw new UserError("That question has already gone.");
  const id = String(body.option || "");
  if (!p.question.options.some((o) => o.id === id)) throw new UserError("Pick one of the words.");
  const t = fairTime(user.id, p.qShownAt, body.ms, QUESTION_MS);
  return answer(room, p, id, t.ms);
}

module.exports = {
  MODES, sources: hub.sources, playSolo: hub.playSolo, playBots: hub.playBots, joinQueue: hub.joinQueue,
  skipQueue: hub.skipQueue, leaveQueue: hub.leaveQueue, queueStatus: hub.queueStatus, createRoom: hub.createRoom, setRoom: hub.setRoom, kick: hub.kick,
  joinRoom: hub.joinRoom, startRoom: hub.startRoom, again: hub.again, leave: hub.leave, current: hub.current,
  ready, answerQuestion,
};
