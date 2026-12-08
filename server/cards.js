// cards.js - Card challenge, the multiplayer game (REDESIGN 3.4).
//   Classic: 3 rounds. Each round every player gets 4 cards (3 word cards + 1 power card) and throws 3 of them,
//            one per turn, at everyone else; the 4th card is discarded. Answer time 12 s.
//   Blitz:   nobody throws. The server shows the same 4 words to everyone; 10 s each.
// Always 4 seats; bots fill empty ones and play at the humans' level.
// Opponents: random players (skill-based matchmaking), friends (a room code) or bots.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const crypto = require("crypto");
const W = require("./words");
const P = require("./players");
const live = require("./live");
const { UserError } = P;

// ---- Settings (starting values; tune after play-testing) ----
// GAME_SPEED=10 makes every wait 10x shorter (automated tests only).
const SPEED = Math.max(1, Number(process.env.GAME_SPEED) || 1);
const wait = (ms) => Math.round(ms / SPEED);

const SEATS = 4;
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
const DUEL_POINTS = 10, STEAL_POINTS = 10, SAFE_POINTS = 5;   // powers stay small, so knowing words decides games
const PLACE_XP = [40, 30, 20, 10];             // XP = score + this; coins = XP / 10
const QUEUE_WAIT_MS = 10000;                   // then empty seats get bots
const RANGE_START = 100, RANGE_PER_SECOND = 40; // matchmaking skill window, widening while you wait
const BOT_NAMES = ["Byte", "Pixel", "Turing", "Ada", "Kernel", "Lambda", "Nibble", "Vector", "Hopper", "Euler"];

const POWERS = {
  twin: { name: "Twin", text: "Throw this card and one more at once." },
  duel: { name: "Duel", text: "Pick one opponent. Only they answer: a miss gives you +10, a right answer gives them +10." },
  lightning: { name: "Lightning", text: "Half the answer time (6 s)." },
  steal: { name: "Steal", text: "If nobody knows it, you also take 10 from the leader." },
  safe: { name: "Safe throw", text: "You get +5 even if someone knows it." },
};
const MODES = {
  classic: { name: "Classic", text: "Throw word cards at each other. Power cards change the rules for one throw." },
  blitz: { name: "Blitz", text: "Nobody throws. Everyone gets the same 4 words, 10 seconds each. Fastest right answer wins most." },
};

const rooms = new Map();         // code -> room
const roomOf = new Map();        // userId -> room code
const queues = { classic: [], blitz: [] };

const now = () => Date.now();
const roundsOf = (room) => (room.mode === "blitz" ? 1 : ROUNDS);
const rand = (n) => W.randomInt(n);
const between = (a, b) => a + rand(Math.max(1, b - a + 1));
const pickOne = (list) => list[rand(list.length)];
const group = (uuid) => ((W.WORDS.get(uuid) || {}).level || "B")[0];

// ---------------------------------------------------------------------------
// Words
// ---------------------------------------------------------------------------
// Where the words come from (REDESIGN 3.4b): random players always get general words, so matchmaking never
// depends on anyone's courses. Against bots or with friends, the player (the host, with friends) picks general
// topics or their own courses, like the Quiz; nothing ticked means all of them.
const NEED_WORDS = { classic: (HAND_WORDS + HAND_POWERS) * ROUNDS, blitz: BLITZ_WORDS };   // one player's words per game
const GENERAL_SOURCE = { from: "general", ids: [] };
const sourceCache = new Map();
function sourceWords(src) {
  const key = src.from + ":" + src.ids.slice().sort().join(",");
  if (!sourceCache.has(key)) {
    const list = W.quizPool(src.from === "courses" ? { from: "courses", courses: src.ids } : { from: "general", themes: src.ids });
    const seenText = new Set();
    sourceCache.set(key, list.filter((u) => { const t = W.WORDS.get(u).lower; if (seenText.has(t)) return false; seenText.add(t); return true; }));
  }
  return sourceCache.get(key);
}

function cardThemes() {
  return [...W.THEMES.entries()].filter(([, l]) => l.length >= 40).map(([name]) => name).sort();
}

// Checks a picked source: topics must exist, courses must be the player's own.
function checkSource(user, body) {
  const from = body && body.from === "courses" ? "courses" : "general";
  const ids = Array.isArray(body && body.ids) ? [...new Set(body.ids.map(String))] : [];
  if (from === "general") {
    const themes = new Set(cardThemes());
    return { from, ids: ids.filter((t) => themes.has(t)) };
  }
  const owned = P.unlockedIds(user.id);
  if (!owned.length) throw new UserError("You have no courses yet. Pick General words.");
  const picked = ids.filter((id) => owned.includes(id));
  return { from, ids: picked.length ? picked : owned };
}

function sourceLabel(src) {
  if (src.from === "general") return src.ids.length === 1 ? src.ids[0] : src.ids.length ? src.ids.length + " topics" : "General words";
  return src.ids.length === 1 ? W.SUBJECT_BY_ID.get(src.ids[0]).name : src.ids.length + " courses";
}

// The setup screen: topics and the player's courses, each with "mastered / total" (app-wide mastery).
function sources(user) {
  const mastered = P.masteredSet(user.id);
  const count = (list) => list.reduce((n, u) => n + (mastered.has(u) ? 1 : 0), 0);
  const owned = new Set(P.unlockedIds(user.id));
  return {
    // Counted like the Learn page (every word of the topic or course), so the numbers match across screens.
    themes: cardThemes().map((t) => { const l = [...new Set(W.THEMES.get(t))]; return { id: t, name: t, total: l.length, mastered: count(l) }; }),
    courses: W.SUBJECTS.filter((c) => owned.has(c.id)).map((c) => ({ id: c.id, name: c.name, total: c.words.length, mastered: count(c.words) })),
    need: NEED_WORDS,
  };
}

// A player's deck: words they haven't mastered come first, and among those the ones they haven't met at the
// card table yet. Mastered words only fill up the rest.
const POOL_SIZE = 200;
function wordPool(userId, src) {
  const words = sourceWords(src);
  const mastered = P.masteredSet(userId);
  const text = (u) => W.WORDS.get(u).lower;
  const met = new Set(P.cardSeen(userId).map(text));
  const tiers = [[], [], []];
  for (const u of words) tiers[mastered.has(u) ? 2 : met.has(text(u)) ? 1 : 0].push(u);
  const out = [];
  for (const t of tiers) {
    if (out.length >= POOL_SIZE) break;
    out.push(...W.shuffle(t).slice(0, POOL_SIZE - out.length));
  }
  return out;
}

// Too few unmastered words left in the pick for one game: it can still be played, but gives no coins or XP
// (so known words can't be farmed). General words for random players never run out.
function isReplay(userId, src) {
  const mastered = P.masteredSet(userId);
  let fresh = 0;
  for (const u of sourceWords(src)) if (!mastered.has(u) && ++fresh >= NEED_WORDS.classic) break;
  return { classic: fresh < NEED_WORDS.classic, blitz: fresh < NEED_WORDS.blitz };
}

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
// Rooms and players
// ---------------------------------------------------------------------------
function makeCode() {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  let code;
  do { code = Array.from({ length: 4 }, () => letters[rand(letters.length)]).join(""); } while (rooms.has(code));
  return code;
}

function newRoom(kind, mode, hostId) {
  const room = {
    code: makeCode(), kind, mode, hostId, phase: "lobby", seq: 0, players: [], round: 0, turnIdx: -1,
    words: GENERAL_SOURCE, q: null, queue: [], timer: null, botTimers: [], deadline: 0, log: [], results: null, usedText: new Set(),
    usedOptions: new Set(), questionNo: 0, lastActive: now(),
  };
  rooms.set(room.code, room);
  return room;
}

function addHuman(room, user) {
  if (room.players.length >= SEATS) throw new UserError("That room is full (4 players).");
  room.players.push({ id: user.id, name: user.name, bot: false, score: 0, correct: 0, left: false, hand: [], throws: 0 });
  roomOf.set(user.id, room.code);
}

// Bots play at the humans' level (3.4n): per word level, they are right about as often as the humans are
// (the average of the humans, so two players of different levels get bots between them).
function addBots(room) {
  const people = room.players.filter((p) => !p.bot);
  const acc = people.map((p) => P.accuracy(p.id));
  const avg = (k) => acc.reduce((s, a) => s + a[k], 0) / Math.max(1, acc.length);
  const used = new Set(room.players.map((p) => p.name));
  while (room.players.length < SEATS) {
    const name = W.shuffle(BOT_NAMES.slice()).find((n) => !used.has(n)) || "Bot";
    used.add(name);
    const jitter = () => (rand(11) - 5) / 100;
    const clamp = (x) => Math.min(0.95, Math.max(0.2, x));
    room.players.push({
      id: "bot-" + crypto.randomBytes(3).toString("hex"), name, bot: true, score: 0, correct: 0, left: false, hand: [], throws: 0,
      skill: { A: clamp(avg("A") + jitter()), B: clamp(avg("B") + jitter()), C: clamp(avg("C") + jitter()) },
    });
  }
}

const humans = (room) => room.players.filter((p) => !p.bot);
const humanPoolOf = (room) => room.humanPool || [];
const active = (room) => room.players.filter((p) => !p.left);
const byId = (room, id) => room.players.find((p) => p.id === id);
// A bot, or a person who left: the server plays their turns.
const auto = (p) => p.bot || p.left;

function log(room, text) {
  room.log.push(text);
  if (room.log.length > 12) room.log.shift();
}

function clearTimers(room) {
  clearTimeout(room.timer);
  room.botTimers.forEach(clearTimeout);
  room.botTimers = [];
}

function after(room, ms, fn) {
  clearTimeout(room.timer);
  room.deadline = now() + ms;
  room.timerMs = ms;
  room.timer = setTimeout(() => { if (rooms.has(room.code)) fn(); }, ms);
}

function botAfter(room, ms, fn) {
  room.botTimers.push(setTimeout(() => { if (rooms.has(room.code)) fn(); }, ms));
}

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
    words: { from: room.words.from, ids: room.words.ids, label: sourceLabel(room.words) },
    replay: room.kind === "random" ? false : room.phase === "lobby" ? isReplay(viewerId, room.words)[room.mode] : !!(me && me.replay),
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

function broadcast(room) {
  room.seq++;
  room.lastActive = now();
  const sentAt = {};
  for (const p of room.players) {
    if (p.bot) continue;
    const t = live.send(p.id, "cards", view(room, p.id));
    if (t) sentAt[p.id] = t;
  }
  return sentAt;
}

// ---------------------------------------------------------------------------
// Game flow
// ---------------------------------------------------------------------------
function startGame(room) {
  clearTimers(room);
  addBots(room);
  for (const p of room.players) {
    p.score = 0; p.correct = 0; p.hand = []; p.throws = 0;
    if (!p.bot) {
      p.pool = wordPool(p.id, room.words);
      p.replay = room.kind !== "random" && isReplay(p.id, room.words)[room.mode];
    }
  }
  // Bots throw words from the humans' decks, taking turns between them so each human's best words come first.
  const decks = humans(room).map((p) => p.pool);
  const humanPool = [...new Set(Array.from({ length: Math.max(0, ...decks.map((d) => d.length)) }, (_, i) => decks.map((d) => d[i])).flat().filter(Boolean))];
  for (const p of room.players) if (p.bot) p.pool = humanPool;
  room.humanPool = humanPool;
  room.results = null; room.round = 0; room.questionNo = 0; room.log = [];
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
    queue.push({ uuid: c2.uuid, power: c2.power === "twin" ? null : c2.power, twin: 2 });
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
  P.markCardSeen(humans(room).map((x) => x.id), item.uuid);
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
  if (!thrower) {
    right.slice(0, ORDER_POINTS.length).forEach((id, i) => add(id, ORDER_POINTS[i]));
    q.summary = right.length ? byId(room, right[0]).name + " was fastest." : "Nobody knew it.";
  } else if (q.power === "duel") {
    const t = byId(room, q.targetId);
    if (right.includes(t.id)) { add(t.id, DUEL_POINTS); q.summary = t.name + " won the duel."; }
    else { add(thrower.id, DUEL_POINTS); q.summary = thrower.name + " won the duel."; }
  } else if (right.length) {
    right.slice(0, ORDER_POINTS.length).forEach((id, i) => add(id, ORDER_POINTS[i] + RISK_BONUS[g]));
    if (q.power === "safe") add(thrower.id, SAFE_POINTS);
    q.summary = byId(room, right[0]).name + " knew it first.";
  } else {
    add(thrower.id, STUMP_POINTS[g]);
    q.summary = "Nobody knew it.";
    if (q.power === "steal") {
      const others = room.players.filter((x) => x !== thrower);
      const leader = others.sort((a, b) => b.score - a.score)[0];
      const take = leader ? Math.min(STEAL_POINTS, Math.max(0, leader.score)) : 0;
      if (take) {
        add(leader.id, -take);
        add(thrower.id, take);
        q.summary += " " + thrower.name + " steals " + take + " from " + leader.name + ".";
      }
    }
  }
  log(room, q.summary);
  room.phase = "reveal";
  broadcast(room);
  after(room, wait(REVEAL_MS), () => askNext(room, thrower));
}

function endGame(room) {
  clearTimers(room);
  const ranked = [...room.players].sort((a, b) => b.score - a.score);
  ranked.forEach((p, i) => { p.place = i > 0 && ranked[i - 1].score === p.score ? ranked[i - 1].place : i + 1; });
  const people = humans(room).filter((p) => !p.left);
  const rated = room.kind !== "bots" && people.length >= 2;
  const changes = rated ? P.ratingChanges(people.map((p) => ({ userId: p.id, rating: P.getUser(p.id).rating, place: p.place }))) : new Map();
  room.results = ranked.map((p) => {
    const r = { id: p.id, name: p.name, bot: p.bot, left: p.left, score: p.score, place: p.place, correct: p.correct };
    if (!p.bot && !p.left) {
      r.replay = !!p.replay;
      r.xp = p.replay ? 0 : Math.max(0, p.score) + PLACE_XP[p.place - 1];
      r.coins = Math.round(r.xp / 10);
      r.ratingChange = changes.get(p.id) || 0;
      P.recordGame(p.id, { mode: "cards", opponents: people.length >= 2 ? "people" : "bots", score: Math.max(0, p.score),
        place: p.place, players: room.players.length, correct: p.correct, coins: r.coins, xp: r.xp, ratingChange: r.ratingChange });
    }
    return r;
  });
  room.phase = "ended";
  room.q = null;
  log(room, ranked[0].name + " wins!");
  broadcast(room);
  // Players stay linked to the finished room (so a reload still shows the results) until they leave
  // or start another game.
}

// ---------------------------------------------------------------------------
// Starting: bots, random players (matchmaking) or friends (room code)
// ---------------------------------------------------------------------------
function checkMode(mode) {
  if (!MODES[mode]) throw new UserError("Pick Classic or Blitz.");
  return mode;
}

function assertFree(user) {
  const room = rooms.get(roomOf.get(user.id));
  if (room && room.phase !== "ended" && room.players.some((p) => p.id === user.id && !p.left)) {
    throw new UserError("You're already in a game. Leave it first.");
  }
  if (room) leaveRoom(user.id);
  leaveQueue(user.id);
}

function playBots(user, mode, words) {
  checkMode(mode);
  const src = checkSource(user, words);
  assertFree(user);
  const room = newRoom("bots", mode, user.id);
  room.words = src;
  addHuman(room, user);
  startGame(room);
  return view(room, user.id);
}

// ---- Matchmaking (3.4k-m) ----
// Skill = rating, nudged by how often the player answers right. The window starts narrow and widens
// while they wait; after 10 s the game starts with whoever was found, and bots take the empty seats.
function skillOf(user) {
  return user.rating + Math.round(300 * (P.accuracy(user.id).all - 0.7));
}
const windowOf = (e, t) => RANGE_START + RANGE_PER_SECOND * (t - e.joinedAt) / 1000;

function compatible(q, e, t) {
  return q.filter((o) => o === e || Math.abs(o.skill - e.skill) <= Math.min(windowOf(e, t), windowOf(o, t)))
    .sort((a, b) => (a === e ? -1 : b === e ? 1 : Math.abs(a.skill - e.skill) - Math.abs(b.skill - e.skill)))
    .slice(0, SEATS);
}

function joinQueue(user, mode) {
  checkMode(mode);
  assertFree(user);
  queues[mode].push({ id: user.id, name: user.name, skill: skillOf(user), joinedAt: now() });
  matchTick(mode);
  return queueStatus(user.id) || { started: true };
}

function queueStatus(userId) {
  for (const mode of Object.keys(queues)) {
    const q = queues[mode];
    const e = q.find((x) => x.id === userId);
    if (e) {
      const t = now();
      return { mode, found: compatible(q, e, t).length, waitedMs: t - e.joinedAt, startsInMs: Math.max(0, e.joinedAt + wait(QUEUE_WAIT_MS) - t) };
    }
  }
  return null;
}

function startFromQueue(mode, members) {
  const q = queues[mode];
  for (const m of members) q.splice(q.indexOf(m), 1);
  const room = newRoom("random", mode, members[0].id);
  for (const m of members) addHuman(room, P.getUser(m.id));
  startGame(room);
}

function matchTick(mode) {
  const q = queues[mode];
  const t = now();
  for (const e of [...q].sort((a, b) => a.joinedAt - b.joinedAt)) {
    if (!q.includes(e)) continue;
    const found = compatible(q, e, t);
    if (found.length >= SEATS || t - e.joinedAt >= wait(QUEUE_WAIT_MS)) startFromQueue(mode, found);
  }
  for (const e of q) live.send(e.id, "cardsQueue", queueStatus(e.id));
}
setInterval(() => { for (const mode of Object.keys(queues)) if (queues[mode].length) matchTick(mode); }, 500).unref();

// "Skip": start now with whoever was found; with nobody found, against 3 bots.
function skipQueue(user) {
  for (const mode of Object.keys(queues)) {
    const e = queues[mode].find((x) => x.id === user.id);
    if (e) { startFromQueue(mode, compatible(queues[mode], e, now())); return { ok: true }; }
  }
  throw new UserError("You're not waiting for a game.");
}

function leaveQueue(userId) {
  for (const q of Object.values(queues)) {
    const i = q.findIndex((e) => e.id === userId);
    if (i !== -1) q.splice(i, 1);
  }
}

// ---- Friends ----
function createRoom(user, mode, words) {
  checkMode(mode);
  const src = checkSource(user, words);
  assertFree(user);
  const room = newRoom("friends", mode, user.id);
  room.words = src;
  addHuman(room, user);
  log(room, user.name + " opened the room.");
  broadcast(room);
  return view(room, user.id);
}

function joinRoom(user, code) {
  const room = rooms.get(String(code || "").trim().toUpperCase());
  if (!room || room.kind !== "friends") throw new UserError("No room with that code. Check the four letters.");
  if (room.players.some((p) => p.id === user.id && !p.left)) return view(room, user.id);
  if (room.phase !== "lobby") throw new UserError("That game has already started.");
  assertFree(user);
  addHuman(room, user);
  log(room, user.name + " joined.");
  broadcast(room);
  return view(room, user.id);
}

function myRoom(user) {
  const room = rooms.get(roomOf.get(user.id));
  if (!room) throw new UserError("You're not in a game.");
  return room;
}

function setMode(user, mode) {
  const room = myRoom(user);
  if (room.hostId !== user.id || room.phase !== "lobby") throw new UserError("Only the host can change the game before it starts.");
  room.mode = checkMode(mode);
  broadcast(room);
}

function startRoom(user) {
  const room = myRoom(user);
  if (room.hostId !== user.id) throw new UserError("Only the host can start the game.");
  if (room.phase !== "lobby") throw new UserError("The game has already started.");
  startGame(room);
}

// Friends can play again together: back to the room, bots removed.
function again(user) {
  const room = myRoom(user);
  if (room.kind !== "friends" || room.phase !== "ended") throw new UserError("Only a finished friends game can be played again.");
  if (room.hostId !== user.id) throw new UserError("Only the host can start a new game.");
  room.players = room.players.filter((p) => !p.bot && !p.left && live.isOnline(p.id));
  room.players.forEach((p) => { p.score = 0; p.correct = 0; p.hand = []; p.throws = 0; });
  room.phase = "lobby"; room.results = null; room.q = null; room.log = [];
  log(room, "Back in the room.");
  broadcast(room);
}

function leaveRoom(userId) {
  const room = rooms.get(roomOf.get(userId));
  roomOf.delete(userId);
  if (!room) return;
  const p = byId(room, userId);
  if (!p) return;
  if (room.phase === "lobby" || room.phase === "ended") {
    room.players = room.players.filter((x) => x !== p);
    if (room.hostId === userId) room.hostId = (humans(room)[0] || {}).id || null;
  } else {
    p.left = true;
    log(room, p.name + " left the game.");
    if (room.phase === "question" && room.q.answerers.every((id) => room.q.answers.has(id) || byId(room, id).left)) finishQuestion(room);
    if (room.phase === "throw" && room.players[room.turnIdx] === p) after(room, wait(1200), () => autoThrow(room, p));
  }
  if (!humans(room).some((h) => !h.left)) { clearTimers(room); rooms.delete(room.code); return; }
  broadcast(room);
}

function leave(user) {
  leaveQueue(user.id);
  leaveRoom(user.id);
}

// A closed tab in a friends room's lobby frees the seat after a short grace period.
function onDisconnect(userId) {
  leaveQueue(userId);
  const room = rooms.get(roomOf.get(userId));
  if (room && room.phase === "lobby") setTimeout(() => {
    if (!live.isOnline(userId) && roomOf.get(userId) === room.code) leaveRoom(userId);
  }, 8000);
}

// ---------------------------------------------------------------------------
// Player actions
// ---------------------------------------------------------------------------
function throwCard(user, body) {
  const room = myRoom(user);
  if (room.mode !== "classic" || room.phase !== "throw") throw new UserError("It's not time to throw a card.");
  const p = room.players[room.turnIdx];
  if (p.id !== user.id) throw new UserError("It's not your turn.");
  throwCards(room, p, { card: String(body.card || ""), second: String(body.second || ""), target: body.target });
  return { ok: true };
}

function answer(user, choice, deviceMs, fairTime) {
  const room = myRoom(user);
  const q = room.q;
  if (room.phase !== "question" || !q) throw new UserError("There's no question right now.");
  if (!q.answerers.includes(user.id)) throw new UserError(q.throwerId === user.id ? "You threw this card, so you don't answer it." : "Only the duel opponent answers this one.");
  if (q.answers.has(user.id)) throw new UserError("You already answered.");
  if (!q.options.includes(choice)) throw new UserError("Pick one of the answers shown.");
  const t = fairTime(user.id, q.shownAt.get(user.id) || (room.deadline - q.limitMs), deviceMs, q.limitMs);
  record(room, byId(room, user.id), choice, t.ms);
  return { ok: true };
}

function current(user) {
  const room = rooms.get(roomOf.get(user.id));
  return room ? view(room, user.id) : null;
}

// Forget rooms nobody has touched for 15 minutes.
setInterval(() => {
  for (const room of rooms.values()) {
    if (now() - room.lastActive > 15 * 60 * 1000) {
      clearTimers(room);
      room.players.forEach((p) => { if (roomOf.get(p.id) === room.code) roomOf.delete(p.id); });
      rooms.delete(room.code);
    }
  }
}, 60000).unref();

module.exports = {
  MODES, POWERS, sources, playBots, joinQueue, skipQueue, leaveQueue, queueStatus, createRoom, joinRoom, setMode, startRoom,
  again, leave, throwCard, answer, current, onDisconnect,
};
