// matching.js - Matching (REDESIGN 3.5-3.5e): match 10 words to their meanings in 90 seconds.
//   Alone or with up to 3 others (random players, friends or bots). With others, everyone gets the same
//   10 pairs on their own board at the same time and sees the others' progress live.
//   Each pair scores 10 / 20 / 30 by level (A / B / C; no level counts as B). A wrong try costs nothing but locks
//   that word for the player (only the word: the meaning they picked stays on the board). Finishing early adds
//   1 point per second left, but only with at least 7 of the 10 pairs matched. Most points wins; on a tie,
//   the faster finish wins.
// Rooms, seats, bots, matchmaking, friends rooms and rewards: rooms.js. Words: wordsource.js.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const crypto = require("crypto");
const W = require("./words");
const P = require("./players");
const R = require("./rooms");
const V = require("./vocab");
const { UserError } = P;
const { wait, between, rand, group, now } = R;

const PAIRS = 10;
const LIMIT_MS = 90000;
const READY_MS = 3000;                         // "Get ready" before the board opens
const PAIR_POINTS = { A: 10, B: 20, C: 30 };
const BONUS_MIN_MATCHED = 7;                   // the time bonus needs at least 7 of 10 pairs
const MODES = { standard: { name: "Matching" } };

const hub = R.createHub({
  id: "matching", name: "Matching", event: "matching", queueEvent: "matchingQueue", modes: MODES,
  need: { standard: PAIRS },
  newPlayer: () => ({ matched: new Set(), locked: new Set(), wrong: 0, doneMs: null, bonus: 0 }),
  roomFields: () => ({ board: null, startedAt: 0, shownAt: new Map() }),
  reset: (room) => { room.board = null; },
  startGame: (room) => startGame(room),
  view: (room, viewerId) => view(room, viewerId),
  onLeave: (room, p) => { if (room.phase === "play" && p.doneMs === null) { p.doneMs = LIMIT_MS; checkAllDone(room); } },
});
const { humans, byId, log, after, botAfter, broadcast } = hub;

// ---------------------------------------------------------------------------
// The board: the same 10 pairs for everyone. Meanings get their own ids, so an id never gives the word away.
// ---------------------------------------------------------------------------
function makeBoard(pool) {
  const picked = [], texts = new Set(), defs = new Set();
  for (const u of pool) {
    if (picked.length >= PAIRS) break;
    const w = W.WORDS.get(u), d = W.fairDefinition(u);
    if (!d || texts.has(w.lower) || defs.has(d)) continue;
    texts.add(w.lower); defs.add(d);
    picked.push(u);
  }
  const meanings = W.shuffle(picked.map((u) => ({ id: crypto.randomBytes(4).toString("hex"), uuid: u, text: W.fairDefinition(u) })));
  return { words: W.shuffle(picked.slice()), meanings, byMeaning: new Map(meanings.map((m) => [m.id, m.uuid])) };
}

function startGame(room) {
  const pool = room.humanPool.length >= PAIRS ? room.humanPool : room.humanPool.concat(W.pickWords([], 200));
  room.board = makeBoard(pool);
  for (const u of room.board.words) P.markMet(humans(room).map((p) => p.id), u);
  for (const p of room.players) Object.assign(p, { matched: new Set(), locked: new Set(), wrong: 0, doneMs: null, bonus: 0, correct: 0, score: 0 });
  room.phase = "ready";
  log(room, room.kind === "solo" ? "Match 10 words in 90 seconds." : "Same 10 words for everyone. 90 seconds.");
  broadcast(room);
  after(room, wait(READY_MS), () => openBoard(room));
}

function openBoard(room) {
  room.phase = "play";
  room.startedAt = now();
  after(room, wait(LIMIT_MS), () => endGame(room));
  const sentAt = broadcast(room);
  for (const [id, t] of Object.entries(sentAt)) room.shownAt.set(Number(id), t);
  for (const b of room.players.filter((p) => p.bot)) botStep(room, b);
}

const resolved = (p) => p.matched.size + p.locked.size;

// One try: a word and a meaning. Right → the pair's points; wrong → no points lost, but the word is locked.
function attempt(room, p, uuid, meaningId, ms) {
  const right = room.board.byMeaning.get(meaningId) === uuid;
  if (right) {
    p.matched.add(uuid);
    p.correct++;
    p.score += V.scaledPoints(room, p, uuid, PAIR_POINTS[group(uuid)]);
  } else {
    p.locked.add(uuid);
    p.wrong++;
  }
  if (!p.bot) P.recordAnswer(p.id, uuid, right);
  if (resolved(p) >= PAIRS) finishPlayer(room, p, ms);
  else broadcast(room);
  return right;
}

// A player who has tried every word is done; the time bonus counts from here.
function finishPlayer(room, p, ms) {
  p.doneMs = Math.min(LIMIT_MS, ms);
  if (p.matched.size >= BONUS_MIN_MATCHED) {
    p.bonus = Math.max(0, Math.floor((LIMIT_MS - p.doneMs) / 1000));
    p.score += p.bonus;
  }
  log(room, p.name + (p.matched.size === PAIRS ? " matched all 10" : " finished") + (p.bonus ? " (+" + p.bonus + " time bonus)." : "."));
  checkAllDone(room);
}

function checkAllDone(room) {
  if (room.phase !== "play") return;
  if (room.players.every((p) => p.doneMs !== null || p.left)) endGame(room);
  else broadcast(room);
}

// Bots try a word every few seconds and are right about as often as the humans are on that level.
function botStep(room, b) {
  botAfter(room, wait(between(3500, 8500)), () => {
    if (room.phase !== "play" || b.doneMs !== null) return;
    const open = room.board.words.filter((u) => !b.matched.has(u) && !b.locked.has(u));
    if (!open.length) return;
    const u = open[rand(open.length)];
    const right = Math.random() < b.skill[group(u)];
    const wrong = room.board.meanings.filter((m) => m.uuid !== u && !b.matched.has(m.uuid));
    const meaning = right || !wrong.length ? room.board.meanings.find((m) => m.uuid === u) : wrong[rand(wrong.length)];
    attempt(room, b, u, meaning.id, (now() - room.startedAt) * R.SPEED);
    if (b.doneMs === null) botStep(room, b);
  });
}

function endGame(room) {
  if (room.phase !== "play") return;
  for (const p of room.players) if (p.doneMs === null) p.doneMs = LIMIT_MS;
  hub.finish(room, {
    tie: (p) => p.doneMs,
    extra: (p) => ({ matched: p.matched.size, wrong: p.wrong, bonus: p.bonus, timeMs: p.doneMs }),
  });
}

// ---------------------------------------------------------------------------
// What each player sees: their own board, and everyone's progress.
// ---------------------------------------------------------------------------
function view(room, viewerId) {
  const me = byId(room, viewerId);
  const b = room.board;
  const v = {
    code: room.code, kind: room.kind, mode: room.mode, modeName: MODES[room.mode].name, phase: room.phase,
    seq: room.seq, hostId: room.hostId, me: viewerId, pairs: PAIRS, limitMs: LIMIT_MS,
    timeLeftMs: Math.max(0, room.deadline - now()), timerMs: room.timerMs || 0,
    players: room.players.map((p) => ({
      id: p.id, name: p.name, bot: p.bot, score: p.score, left: p.left,
      matched: p.matched.size, wrong: p.wrong, done: p.doneMs !== null, bonus: p.bonus,
    })),
    log: room.log.slice(-5), results: room.results,
  };
  if (b && me && (room.phase === "play" || room.phase === "ended")) {
    const word = (u) => W.WORDS.get(u);
    v.board = {
      words: b.words.map((u) => ({ id: u, word: word(u).word, level: word(u).level || null, pos: word(u).pos,
        state: me.matched.has(u) ? "matched" : me.locked.has(u) ? "locked" : "open" })),
      meanings: b.meanings.map((m) => ({ id: m.id, text: m.text, matched: me.matched.has(m.uuid) })),
    };
    // After the game: every pair, so players see what they missed.
    if (room.phase === "ended") v.review = b.words.map((u) => ({ word: word(u).word, meaning: W.fairDefinition(u),
      result: me.matched.has(u) ? "matched" : me.locked.has(u) ? "wrong" : "missed" }));
  }
  return v;
}

// ---------------------------------------------------------------------------
// Player action: one try. ms = the device's time since the board opened (checked by fairTime).
// ---------------------------------------------------------------------------
function tryPair(user, body, fairTime) {
  const room = hub.myRoom(user);
  if (room.phase !== "play") throw new UserError("The board isn't open.");
  const p = byId(room, user.id);
  if (!p || p.left || p.doneMs !== null) throw new UserError("You've already finished.");
  const uuid = String(body.word || ""), meaningId = String(body.meaning || "");
  if (!room.board.words.includes(uuid) || !room.board.byMeaning.has(meaningId)) throw new UserError("Pick a word and a meaning.");
  if (p.matched.has(uuid) || p.locked.has(uuid)) throw new UserError("You've already tried that word.");
  if (p.matched.has(room.board.byMeaning.get(meaningId))) throw new UserError("That meaning is already matched.");
  const t = fairTime(user.id, room.shownAt.get(user.id) || room.startedAt, body.ms, LIMIT_MS);
  const right = attempt(room, p, uuid, meaningId, t.ms);
  return { right };
}

module.exports = {
  MODES, sources: hub.sources, playSolo: hub.playSolo, playBots: hub.playBots, joinQueue: hub.joinQueue,
  skipQueue: hub.skipQueue, leaveQueue: hub.leaveQueue, queueStatus: hub.queueStatus, createRoom: hub.createRoom, setRoom: hub.setRoom, kick: hub.kick,
  joinRoom: hub.joinRoom, startRoom: hub.startRoom, again: hub.again, leave: hub.leave, current: hub.current, tryPair,
};
