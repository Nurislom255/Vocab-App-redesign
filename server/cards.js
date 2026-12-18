// cards.js - Card challenge, the multiplayer game (REDESIGN 3.4).
//   Classic: 3 rounds. Each round every player gets 4 cards (3 word cards + 1 power card) and throws 3 of them,
//            one per turn, at everyone else; the 4th card is discarded. Answer time 12 s.
//   Blitz:   nobody throws. The server shows the same 4 words to everyone; 10 s each.
// Always 4 seats; bots fill empty ones and play at the humans' level.
// Opponents: random players (skill-based matchmaking), friends (a room code) or bots: see rooms.js.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const crypto = require("crypto");
const W = require("./words");
const P = require("./players");
const R = require("./rooms");
const V = require("./vocab");
const { UserError } = P;

// ---- Settings (starting values; tune after play-testing) ----
// GAME_SPEED=10 makes every wait 10x shorter (automated tests only).
const { wait, between, rand, group, now } = R;

const ROUNDS = 3;                              // Classic; Blitz is one round
const HAND_WORDS = 3, HAND_POWERS = 1;        // dealt per player per round
const THROWS = 3;                              // throws per player per round; the card left over is discarded
const ANSWER_MS = 12000, LIGHTNING_MS = 6000;  // Classic
const BLITZ_MS = 10000, BLITZ_WORDS = 4;       // Blitz: 4 words in the whole game
const THROW_MS = 15000;                        // time to pick a card before one is thrown for you
const REVEAL_MS = 2800;
const ROUND_PAUSE_MS = 2600;
const ORDER_POINTS = [30, 20, 10];             // first, second and third right answer
const RISK_BONUS = { A: 5, B: 10, C: 15 };     // a harder card gives the people who know it more...
const STUMP_POINTS = { A: 10, B: 20, C: 30 };  // ...and the thrower more when nobody knows it
const DUEL_POINTS = 10, SAFE_POINTS = 5;      // small powers, so knowing words decides games
const STEAL_POINTS = 20;                       // Steal: from each player who misses the word (wrong or no answer)
const TWIN_POINTS = 10;                        // Twin: to the thrower for each player who misses either word

const POWERS = {
  twin: { name: "Twin", text: "Throw this card and one more. Only players who get both right score; each who misses either gives you +10." },
  duel: { name: "Duel", text: "Pick one opponent. Only they answer: a miss gives you +10, a right answer gives them +10." },
  lightning: { name: "Lightning", text: "Half the answer time (6 s)." },
  steal: { name: "Steal", text: "Take 20 from each player who misses it." },
  safe: { name: "Safe throw", text: "You get +5 even if someone knows it." },
};
const MODES = {
  classic: { name: "Classic", text: "Throw word cards at each other. Power cards change the rules for one throw." },
  blitz: { name: "Blitz", text: "Nobody throws. Everyone gets the same 4 words, 10 seconds each. Fastest right answer wins most." },
};

const roundsOf = (room) => (room.mode === "blitz" ? 1 : ROUNDS);
const pickOne = (list) => list[rand(list.length)];
// Words one player needs per game; a pick with fewer unmastered words is a replay (no coins or XP, 3.4p).
const NEED_WORDS = { classic: (HAND_WORDS + HAND_POWERS) * ROUNDS, blitz: BLITZ_WORDS };

// ---------------------------------------------------------------------------
// Words
// ---------------------------------------------------------------------------
// Wrong options come from the same course (or the same general topic) as the answer.
let generalPool = null;
function optionPool(uuid) {
  const w = W.WORDS.get(uuid);
  if (w.subject) return W.SUBJECT_BY_ID.get(w.subject).words;
  const theme = w.topic && W.THEMES.get(w.topic);
  if (theme && theme.length >= 40) return theme;
  return generalPool || (generalPool = W.quizPool({ from: "general" }));
}

// Takes up to n words from the pool, in its order (best words first), that nobody has had yet this game
// (by text, so "set" the noun and the verb don't both appear).
function draw(room, pool, n) {
  const out = [];
  for (const u of pool) {
    if (out.length >= n) break;
    const t = W.WORDS.get(u).lower;
    if (room.usedText.has(t)) continue;
    room.usedText.add(t);
    out.push(u);
  }
  return out;
}

function card(uuid, power = null) {
  const w = W.WORDS.get(uuid);
  return { id: crypto.randomBytes(5).toString("hex"), uuid, word: w.word, level: w.level || null, pos: w.pos, power };
}

function topicName(uuid) {
  const w = W.WORDS.get(uuid);
  return w.subject ? W.SUBJECT_BY_ID.get(w.subject).name : w.topic || "General words";
}

// ---------------------------------------------------------------------------
// Rooms, seats, bots, matchmaking and friends rooms: shared with the other games (rooms.js)
// ---------------------------------------------------------------------------
const hub = R.createHub({
  id: "cards", name: "Card challenge", event: "cards", queueEvent: "cardsQueue", modes: MODES, need: NEED_WORDS,
  newPlayer: () => ({ hand: [], throws: 0 }),
  roomFields: () => ({ round: 0, turnIdx: -1, q: null, queue: [], usedText: new Set(), usedOptions: new Set(), questionNo: 0 }),
  reset: (room) => { room.q = null; },
  startGame: (room) => startGame(room),
  view: (room, viewerId) => view(room, viewerId),
  onLeave: (room, p) => {
    if (room.phase === "question" && room.q.answerers.every((id) => room.q.answers.has(id) || byId(room, id).left)) finishQuestion(room);
    if (room.phase === "throw" && room.players[room.turnIdx] === p) after(room, wait(1200), () => autoThrow(room, p));
  },
});
const { humans, active, byId, log, clearTimers, after, botAfter, broadcast } = hub;
const humanPoolOf = (room) => room.humanPool || [];
// A bot, or a person who left: the server plays their turns.
const auto = (p) => p.bot || p.left;

// ---------------------------------------------------------------------------
// What each player sees. Other players' cards stay face down; answers stay secret until the reveal.
// ---------------------------------------------------------------------------
function view(room, viewerId) {
  const q = room.q;
  const reveal = room.phase === "reveal";
  const thrower = room.phase === "throw" ? room.players[room.turnIdx] : null;
  const me = byId(room, viewerId);
  const v = {
    code: room.code, kind: room.kind, mode: room.mode, modeName: MODES[room.mode].name, phase: room.phase,
    seq: room.seq, hostId: room.hostId, me: viewerId, round: room.round, rounds: roundsOf(room),
    questionNo: room.questionNo, timeLeftMs: Math.max(0, room.deadline - now()), timerMs: room.timerMs || 0,
    turnId: thrower ? thrower.id : q ? q.throwerId : null,
    players: room.players.map((p) => ({
      id: p.id, name: p.name, bot: p.bot, score: p.score, left: p.left, cards: p.hand.length, throws: p.throws,
      answered: q ? q.answers.has(p.id) : false,
      answering: q ? q.answerers.includes(p.id) : false,
    })),
    log: room.log.slice(-5), results: room.results, powers: POWERS,
  };
  if (me) v.hand = me.hand.map((c) => ({ ...c, power: c.power ? { id: c.power, ...POWERS[c.power] } : null }));
  if (q) {
    const iThrew = q.throwerId === viewerId;
    const w = W.WORDS.get(q.uuid);
    v.question = {
      id: q.id, prompt: q.definition, level: w.level || null, topic: topicName(q.uuid),
      options: q.options.map((u) => ({ id: u, text: W.WORDS.get(u).word })),
      limitMs: q.limitMs, throwerId: q.throwerId, power: q.power ? { id: q.power, ...POWERS[q.power] } : null,
      targetId: q.targetId, twin: q.twin, iThrew, iAnswer: q.answerers.includes(viewerId),
      myAnswer: q.answers.has(viewerId) ? q.answers.get(viewerId).choice : null,
      answer: reveal || iThrew ? q.uuid : null,
      word: reveal || iThrew ? w.word : null,
      results: reveal ? [...q.answers.entries()].map(([id, a]) => ({ id, choice: a.choice, correct: a.correct })) : null,
      points: reveal ? q.points : null, summary: reveal ? q.summary : null,
    };
  }
  return v;
}

// ---------------------------------------------------------------------------
// Game flow
// ---------------------------------------------------------------------------
// rooms.js has already seated the bots and built each human's deck (p.pool); bots throw from the humans' decks.
function startGame(room) {
  for (const p of room.players) { p.hand = []; p.throws = 0; }
  room.round = 0; room.questionNo = 0; room.q = null;
  room.usedText = new Set(); room.usedOptions = new Set();
  log(room, MODES[room.mode].name + " started.");
  startRound(room);
}

function startRound(room) {
  room.round++;
  room.q = null;
  if (room.mode === "blitz") {
    room.queue = draw(room, humanPoolOf(room), BLITZ_WORDS).map((u) => ({ uuid: u }));
    log(room, "4 words, 10 seconds each.");
    room.phase = "deal";
    broadcast(room);
    return after(room, wait(1600), () => nextBlitz(room));
  }
  // Classic: deal 3 word cards and 1 power card to everyone.
  for (const p of room.players) {
    const words = draw(room, p.pool, HAND_WORDS + HAND_POWERS);
    const powers = Object.keys(POWERS);
    p.hand = words.map((u, i) => card(u, i < HAND_POWERS ? pickOne(powers) : null));
    W.shuffle(p.hand);
    p.throws = Math.min(THROWS, p.hand.length);
  }
  room.turnIdx = (room.round - 1 + room.players.length - 1) % room.players.length;   // first thrower moves each round
  log(room, "Round " + room.round + " of " + ROUNDS + ": new cards dealt.");
  room.phase = "deal";
  broadcast(room);
  after(room, wait(1800), () => nextTurn(room));
}

function nextTurn(room) {
  const n = room.players.length;
  for (let step = 1; step <= n; step++) {
    const i = (room.turnIdx + step) % n;
    if (room.players[i].throws > 0) { room.turnIdx = i; return beginThrow(room); }
  }
  endRound(room);
}

function endRound(room) {
  const leftover = room.players.reduce((s, p) => s + p.hand.length, 0);
  for (const p of room.players) { p.hand = []; p.throws = 0; }
  if (room.round >= ROUNDS) return endGame(room);
  if (leftover) log(room, "Cards left in hand are discarded.");
  room.phase = "roundEnd";
  room.q = null;
  broadcast(room);
  after(room, wait(ROUND_PAUSE_MS), () => startRound(room));
}

function beginThrow(room) {
  const p = room.players[room.turnIdx];
  room.phase = "throw";
  room.q = null;
  // Everyone gets the same window to pick a card. A bot (or a player who left) throws after a human-like pause.
  after(room, wait(THROW_MS), () => autoThrow(room, p));
  if (auto(p)) botAfter(room, wait(between(2000, 6000)), () => autoThrow(room, p));
  broadcast(room);
}

// The server throws for bots, for people who left, and for anyone whose time ran out.
// A bot keeps its power card for the last throw; a power card is used with a random choice.
function autoThrow(room, p) {
  if (room.phase !== "throw" || room.players[room.turnIdx] !== p) return;
  const plain = p.hand.filter((c) => !c.power);
  const lastThrow = p.throws === 1;
  const c = !lastThrow && plain.length ? pickOne(plain) : pickOne(p.hand);
  const choice = { card: c.id };
  if (c.power === "twin" && p.hand.length > 1) choice.second = pickOne(p.hand.filter((x) => x !== c)).id;
  if (c.power === "duel") choice.target = (pickOne(active(room).filter((x) => x !== p)) || {}).id;
  throwCards(room, p, choice);
}

function throwCards(room, p, { card: cardId, second, target }) {
  const c = p.hand.find((x) => x.id === cardId);
  if (!c) throw new UserError("That card isn't in your hand.");
  const queue = [{ uuid: c.uuid, power: c.power }];
  let used = [c];
  const twin = c.power === "twin" && p.hand.length > 1;   // a Twin card with nothing to pair is a plain throw
  if (twin) {
    const c2 = p.hand.find((x) => x.id === second && x !== c);
    if (!c2) throw new UserError("Pick a second card to throw with Twin.");
    queue[0].twin = 1;
    // The second card keeps its power, except Twin and Duel (a Duel needs a target the pair doesn't have).
    queue.push({ uuid: c2.uuid, power: c2.power === "twin" || c2.power === "duel" ? null : c2.power, twin: 2 });
    used.push(c2);
  }
  if (c.power === "duel") {
    const t = byId(room, target);
    if (!t || t === p || t.left) throw new UserError("Pick an opponent for the duel.");
    queue[0].target = t.id;
  }
  clearTimers(room);
  p.hand = p.hand.filter((x) => !used.includes(x));
  p.throws--;
  room.queue = queue;
  const what = c.power ? POWERS[c.power].name + " card" : "a card";
  log(room, p.name + " throws " + what + (c.power === "duel" ? " at " + byId(room, target).name : "") + ".");
  askNext(room, p);
}

function askNext(room, thrower) {
  const next = room.queue.shift();
  if (!next) return thrower ? nextTurn(room) : nextBlitz(room);
  askQuestion(room, next, thrower);
}

function nextBlitz(room) {
  if (!room.queue.length) {
    if (room.round >= roundsOf(room)) return endGame(room);
    room.phase = "roundEnd";
    room.q = null;
    broadcast(room);
    return after(room, wait(ROUND_PAUSE_MS), () => startRound(room));
  }
  askQuestion(room, room.queue.shift(), null);
}

function askQuestion(room, item, thrower) {
  const qb = W.questionFrom(item.uuid, optionPool(item.uuid), 4, room.usedOptions);
  qb.options.forEach((o) => { if (o !== item.uuid) room.usedOptions.add(o); });
  const limitMs = room.mode === "blitz" ? BLITZ_MS : item.power === "lightning" ? LIGHTNING_MS : ANSWER_MS;
  const answerers = item.target ? [item.target]
    : active(room).filter((x) => !thrower || x.id !== thrower.id).map((x) => x.id);
  room.questionNo++;
  P.markMet(humans(room).map((x) => x.id), item.uuid);
  room.q = {
    id: qb.id, uuid: item.uuid, definition: qb.definition, options: qb.options, limitMs,
    throwerId: thrower ? thrower.id : null, power: item.power || null, targetId: item.target || null, twin: item.twin || null,
    answerers, answers: new Map(), shownAt: new Map(), points: {}, summary: "",
  };
  room.phase = "question";
  room.deadline = now() + limitMs;
  const sentAt = broadcast(room);
  for (const [id, t] of Object.entries(sentAt)) room.q.shownAt.set(Number(id), t);
  clearTimeout(room.timer);
  room.timer = setTimeout(() => finishQuestion(room), limitMs + 400);
  if (!answerers.length) return finishQuestion(room);
  // Bots answer after "thinking"; how often they're right depends on the word's level.
  const q = room.q;
  for (const id of answerers) {
    const b = byId(room, id);
    if (!b.bot) continue;
    const delay = wait(Math.round(limitMs * between(15, 70) / 100));
    botAfter(room, delay, () => {
      if (room.q !== q || room.phase !== "question" || q.answers.has(b.id)) return;
      const right = Math.random() < b.skill[group(q.uuid)];
      const wrong = q.options.filter((o) => o !== q.uuid);
      record(room, b, right ? q.uuid : pickOne(wrong), delay);
    });
  }
}

function record(room, p, choice, ms) {
  const q = room.q;
  const correct = choice === q.uuid;
  q.answers.set(p.id, { choice, correct, ms });
  if (correct) p.correct++;
  if (!p.bot) P.recordAnswer(p.id, q.uuid, correct);
  if (q.answerers.every((id) => q.answers.has(id) || byId(room, id).left)) finishQuestion(room);
  else broadcast(room);
}

function finishQuestion(room) {
  if (room.phase !== "question") return;
  clearTimers(room);
  const q = room.q;
  const g = group(q.uuid);
  const add = (id, pts) => {
    if (!pts) return;
    q.points[id] = (q.points[id] || 0) + pts;
    byId(room, id).score += pts;
  };
  const right = [...q.answers.entries()].filter(([, a]) => a.correct).sort((x, y) => x[1].ms - y[1].ms).map(([id]) => id);
  const thrower = q.throwerId ? byId(room, q.throwerId) : null;
  // Twin: nobody scores on the first word; on the second, only players right on both do (points for the second
  // word), and the thrower gets +10 for each player who missed either one.
  const stillIn = (id) => !byId(room, id).left;
  if (thrower && q.twin === 1) {
    room.twinRight = new Set(right);
    q.summary = (right.length ? byId(room, right[0]).name + " knew it first." : "Nobody knew it.") + " Twin: points come after the second word.";
  } else if (thrower && q.twin === 2) {
    const both = right.filter((id) => room.twinRight && room.twinRight.has(id));
    both.slice(0, ORDER_POINTS.length).forEach((id, i) => add(id, V.scaledPoints(room, byId(room, id), q.uuid, ORDER_POINTS[i] + RISK_BONUS[g])));
    if (both.length && q.power === "safe") add(thrower.id, SAFE_POINTS);
    const missed = q.answerers.filter((id) => stillIn(id) && !both.includes(id));
    missed.forEach(() => add(thrower.id, TWIN_POINTS));
    q.summary = both.length ? byId(room, both[0]).name + " knew both first." : "Nobody knew both.";
    if (missed.length) q.summary += " " + thrower.name + " gets +" + TWIN_POINTS * missed.length + ".";
    room.twinRight = null;
  } else if (!thrower) {
    right.slice(0, ORDER_POINTS.length).forEach((id, i) => add(id, V.scaledPoints(room, byId(room, id), q.uuid, ORDER_POINTS[i])));
    q.summary = right.length ? byId(room, right[0]).name + " was fastest." : "Nobody knew it.";
  } else if (q.power === "duel") {
    const t = byId(room, q.targetId);
    if (right.includes(t.id)) { add(t.id, DUEL_POINTS); q.summary = t.name + " won the duel."; }
    else { add(thrower.id, DUEL_POINTS); q.summary = thrower.name + " won the duel."; }
  } else if (right.length) {
    right.slice(0, ORDER_POINTS.length).forEach((id, i) => add(id, V.scaledPoints(room, byId(room, id), q.uuid, ORDER_POINTS[i] + RISK_BONUS[g])));
    if (q.power === "safe") add(thrower.id, SAFE_POINTS);
    q.summary = byId(room, right[0]).name + " knew it first.";
  } else {
    add(thrower.id, STUMP_POINTS[g]);
    q.summary = "Nobody knew it.";
  }
  // Steal: the thrower gets 20 for each player who missed (a wrong answer or none), on top of the usual points.
  // The player who missed loses 20, but never goes below 0. Players who left the game don't count.
  if (thrower && q.power === "steal") {
    const missed = q.answerers.map((id) => byId(room, id)).filter((x) => !x.left && !right.includes(x.id));
    for (const x of missed) {
      add(x.id, -Math.min(STEAL_POINTS, Math.max(0, x.score)));
      add(thrower.id, STEAL_POINTS);
    }
    if (missed.length) q.summary += " " + thrower.name + " steals " + STEAL_POINTS + " from " + (missed.length === 1 ? missed[0].name : missed.length === 2 ? missed[0].name + " and " + missed[1].name : "everyone") + ".";
  }
  log(room, q.summary);
  room.phase = "reveal";
  broadcast(room);
  after(room, wait(REVEAL_MS), () => askNext(room, thrower));
}

function endGame(room) {
  room.q = null;
  hub.finish(room);
}

// ---------------------------------------------------------------------------
// Player actions
// ---------------------------------------------------------------------------
function throwCard(user, body) {
  const room = hub.myRoom(user);
  if (room.mode !== "classic" || room.phase !== "throw") throw new UserError("It's not time to throw a card.");
  const p = room.players[room.turnIdx];
  if (p.id !== user.id) throw new UserError("It's not your turn.");
  throwCards(room, p, { card: String(body.card || ""), second: String(body.second || ""), target: body.target });
  return { ok: true };
}

function answer(user, choice, deviceMs, fairTime) {
  const room = hub.myRoom(user);
  const q = room.q;
  if (room.phase !== "question" || !q) throw new UserError("There's no question right now.");
  if (!q.answerers.includes(user.id)) throw new UserError(q.throwerId === user.id ? "You threw this card, so you don't answer it." : "Only the duel opponent answers this one.");
  if (q.answers.has(user.id)) throw new UserError("You already answered.");
  if (!q.options.includes(choice)) throw new UserError("Pick one of the answers shown.");
  const t = fairTime(user.id, q.shownAt.get(user.id) || (room.deadline - q.limitMs), deviceMs, q.limitMs);
  record(room, byId(room, user.id), choice, t.ms);
  return { ok: true };
}

module.exports = {
  MODES, POWERS, sources: hub.sources, playBots: hub.playBots, joinQueue: hub.joinQueue, skipQueue: hub.skipQueue,
  leaveQueue: hub.leaveQueue, queueStatus: hub.queueStatus, createRoom: hub.createRoom, joinRoom: hub.joinRoom,
  setRoom: hub.setRoom, kick: hub.kick, startRoom: hub.startRoom, again: hub.again, leave: hub.leave, current: hub.current, throwCard, answer,
};
