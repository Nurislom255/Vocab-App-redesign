// games.js - multiplayer rooms (quiz race, card challenge, matching), matchmaking, bots,
// fair timing, rewards, and the single-player quiz used by Learn Subjects.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const crypto = require("crypto");
const W = require("./words");
const P = require("./players");
const V = require("./vocab");
const live = require("./live");
const { UserError } = P;

// ---- Settings (starting values; tune after play-testing) ----
const SEATS = 4;                       // random and bot games fill up to 4 players
const QUEUE_WAIT_MS = 10000;           // wait this long for real players, then add bots
const QUIZ_QUESTIONS = 10;
const ANSWER_MS = 15000;
const REVEAL_MS = 3000 / (Number(process.env.GAME_SPEED) || 1);
const CARD_TURNS_EACH = 2;             // card challenge: each player challenges twice
const CHOOSE_MS = 25000;
const HAND_SIZE = 5;
const CARD_POINTS = [3, 2, 1];         // first, second, third correct answer
const CARD_STUMP_POINTS = 3;           // nobody correct: the challenger gets this
const MATCH_PAIRS = 10;
const MATCH_MS = 60000;
const MATCH_RIGHT = 10, MATCH_WRONG = -3;
const PLACE_COINS = [40, 25, 15, 10];  // games against people
const PLACE_XP = [30, 20, 10, 0];
const BOT_REWARD_SHARE = 0.5;          // games against bots give half the coins and XP, and no rating
const MIN_HUMAN_MS = 250;              // nobody reads a definition and answers faster than this
const TIMING_MARGIN_MS = 500;          // allowed difference on top of the measured connection delay
// GAME_SPEED=10 makes bots and pauses 10x faster (for automated tests only).
const SPEED = Math.max(1, Number(process.env.GAME_SPEED) || 1);
const BOT_NAMES = ["Byte", "Pixel", "Turing", "Ada", "Kernel", "Lambda", "Nibble", "Vector"];

const rooms = new Map();               // code -> room
const roomOf = new Map();              // userId -> room code
const queues = { quiz: [], cards: [], matching: [] };
const MODES = { quiz: "Quiz race", cards: "Card challenge", matching: "Matching" };

const now = () => Date.now();
const rand = (n) => W.randomInt(n);
const between = (a, b) => a + rand(b - a + 1);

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
// Rooms
// ---------------------------------------------------------------------------
function makeCode() {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  let code;
  do { code = Array.from({ length: 4 }, () => letters[rand(letters.length)]).join(""); } while (rooms.has(code));
  return code;
}

function newRoom(kind, mode, topics, hostId) {
  const room = {
    code: makeCode(), kind, mode, topics, hostId, players: [], phase: "lobby",
    seq: 0, timer: null, botTimers: [], deadline: 0, log: [], results: null, lastActive: now(),
    q: null, turn: 0, turns: 0, challengerIdx: 0, hands: new Map(), match: null, questionNo: 0,
  };
  rooms.set(room.code, room);
  return room;
}

function addHuman(room, user) {
  if (room.players.length >= SEATS) throw new UserError("That room is full (4 players).");
  room.players.push({ id: user.id, name: user.name, bot: false, rating: user.rating, score: 0, correct: 0, left: false });
  roomOf.set(user.id, room.code);
}

function addBot(room) {
  if (room.players.length >= SEATS) throw new UserError("The room is full.");
  const used = new Set(room.players.map((p) => p.name));
  const name = BOT_NAMES.find((n) => !used.has(n + " (bot)")) || "Bot";
  room.players.push({ id: "bot-" + crypto.randomBytes(3).toString("hex"), name: name + " (bot)", bot: true,
    skill: 0.55 + rand(30) / 100, score: 0, correct: 0, left: false });
}

function humans(room) {
  return room.players.filter((p) => !p.bot);
}

function log(room, text) {
  room.log.push(text);
  if (room.log.length > 20) room.log.shift();
}

function clearTimers(room) {
  clearTimeout(room.timer);
  room.botTimers.forEach(clearTimeout);
  room.botTimers = [];
}

function later(room, ms, fn) {
  clearTimeout(room.timer);
  room.deadline = now() + ms;
  room.timer = setTimeout(() => { fn(); broadcast(room); }, ms);
}

function botLater(room, ms, fn) {
  room.botTimers.push(setTimeout(() => { if (rooms.has(room.code)) { fn(); broadcast(room); } }, ms));
}

// What one player is allowed to see (answers stay secret until the reveal)
function view(room, viewerId) {
  const q = room.q;
  const revealed = room.phase === "reveal";
  const me = room.players.find((p) => p.id === viewerId);
  const v = {
    code: room.code, kind: room.kind, mode: room.mode, modeName: MODES[room.mode], phase: room.phase,
    seq: room.seq, hostId: room.hostId, me: viewerId,
    topics: room.topics.map((id) => ({ id, name: W.SUBJECT_BY_ID.get(id).name })),
    timeLeftMs: Math.max(0, room.deadline - now()),
    players: room.players.map((p) => ({
      id: p.id, name: p.name, bot: p.bot, score: p.score, left: p.left,
      answered: q ? q.answers.has(p.id) : false,
      progress: room.match ? (room.match.state.get(p.id)?.matched.size || 0) : null,
    })),
    log: room.log.slice(-6), results: room.results,
    questionNo: room.questionNo, totalQuestions: room.mode === "quiz" ? QUIZ_QUESTIONS : room.turns,
  };
  if (q) {
    const isChallenger = room.mode === "cards" && q.challengerId === viewerId;
    v.question = {
      id: q.id, definition: W.WORDS.get(q.answer).definitions[0], subject: W.WORDS.get(q.answer).topic,
      options: q.options.map((u) => ({ id: u, text: W.WORDS.get(u).word })),
      limitMs: q.limitMs, challengerId: q.challengerId || null, iAmChallenger: isChallenger,
      myAnswer: q.answers.get(viewerId) || null,
      answer: revealed || isChallenger ? q.answer : null,
      results: revealed ? [...q.answers.entries()].map(([id, a]) => ({ id, ...a })) : null,
      points: revealed ? q.points : null,
    };
  }
  if (room.mode === "cards" && room.phase === "choosing") {
    v.challengerId = room.players[room.challengerIdx].id;
    if (v.challengerId === viewerId) v.hand = (room.hands.get(viewerId) || []).map((u) => W.card(u));
  }
  if (room.match && me) {
    const st = room.match.state.get(viewerId);
    v.match = {
      words: room.match.words.map((u) => ({ id: u, text: W.WORDS.get(u).word })),
      definitions: room.match.defs.map((u) => ({ id: u, text: W.WORDS.get(u).definitions[0] })),
      matched: st ? [...st.matched] : [], wrong: st ? st.wrong : 0, finished: st ? st.finishedMs !== null : false,
      limitMs: MATCH_MS,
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
    const t = live.send(p.id, "room", view(room, p.id));
    if (t) sentAt[p.id] = t;
  }
  return sentAt;
}

// Sends a new question and remembers, per player, when the server sent it.
function sendQuestion(room) {
  const sentAt = broadcast(room);
  for (const [id, t] of Object.entries(sentAt)) room.q.shownAt.set(Number(id), t);
}

// ---------------------------------------------------------------------------
// Starting games: random queue, against bots, or a lobby with friends
// ---------------------------------------------------------------------------
function checkTopics(user, topics) {
  const owned = P.unlockedIds(user.id);
  const chosen = (Array.isArray(topics) ? topics : []).filter((t) => owned.includes(t));
  if (!chosen.length) {
    if (!owned.length) throw new UserError("Choose your starter libraries first.");
    return owned;
  }
  return chosen;
}

function assertFree(user) {
  const code = roomOf.get(user.id);
  if (code && rooms.has(code) && rooms.get(code).phase !== "ended") throw new UserError("You're already in a game. Leave it first.");
  leaveQueue(user.id);
}

function playBots(user, mode, topics) {
  if (!MODES[mode]) throw new UserError("Unknown game mode.");
  assertFree(user);
  const room = newRoom("bots", mode, checkTopics(user, topics), user.id);
  addHuman(room, user);
  while (room.players.length < SEATS) addBot(room);
  startGame(room);
  return room.code;
}

function joinQueue(user, mode, topics) {
  if (!MODES[mode]) throw new UserError("Unknown game mode.");
  assertFree(user);
  const q = queues[mode];
  q.push({ user, topics: checkTopics(user, topics), joinedAt: now() });
  if (q.length >= SEATS) startFromQueue(mode);
  else if (q.length === 1) q.timer = setTimeout(() => startFromQueue(mode), QUEUE_WAIT_MS);
  for (const e of q) live.send(e.user.id, "queue", { mode, waiting: q.length, startsInMs: Math.max(0, q[0].joinedAt + QUEUE_WAIT_MS - now()) });
  return { waiting: q.length };
}

function startFromQueue(mode) {
  const q = queues[mode];
  clearTimeout(q.timer);
  const group = q.splice(0, SEATS);
  if (!group.length) return;
  const room = newRoom("random", mode, group[0].topics, group[0].user.id);
  group.forEach((e) => addHuman(room, P.getUser(e.user.id)));
  while (room.players.length < SEATS) addBot(room);
  if (q.length) q.timer = setTimeout(() => startFromQueue(mode), QUEUE_WAIT_MS);
  startGame(room);
}

function leaveQueue(userId) {
  for (const mode of Object.keys(queues)) {
    const q = queues[mode];
    const i = q.findIndex((e) => e.user.id === userId);
    if (i !== -1) {
      q.splice(i, 1);
      if (!q.length) clearTimeout(q.timer);
    }
  }
}

function createLobby(user, mode, topics) {
  if (!MODES[mode]) throw new UserError("Unknown game mode.");
  assertFree(user);
  const room = newRoom("lobby", mode, checkTopics(user, topics), user.id);
  addHuman(room, user);
  log(room, user.name + " opened the room.");
  broadcast(room);
  return room.code;
}

function joinLobby(user, code) {
  const room = rooms.get(String(code || "").trim().toUpperCase());
  if (!room || room.kind !== "lobby") throw new UserError("No room with that code. Check the four letters.");
  if (roomOf.get(user.id) === room.code && room.players.some((p) => p.id === user.id)) return room.code;
  if (room.phase !== "lobby") throw new UserError("That game has already started.");
  assertFree(user);
  addHuman(room, user);
  log(room, user.name + " joined.");
  broadcast(room);
  return room.code;
}

function lobbySettings(user, body) {
  const room = myRoom(user);
  if (room.hostId !== user.id) throw new UserError("Only the host can change the settings.");
  if (room.phase !== "lobby") throw new UserError("The game has already started.");
  if (body.mode && MODES[body.mode]) room.mode = body.mode;
  if (Array.isArray(body.topics)) room.topics = checkTopics(user, body.topics);
  if (body.bot === "add") addBot(room);
  if (body.bot === "remove") {
    const i = room.players.map((p) => p.bot).lastIndexOf(true);
    if (i !== -1) room.players.splice(i, 1);
  }
  broadcast(room);
}

function startLobby(user) {
  const room = myRoom(user);
  if (room.hostId !== user.id) throw new UserError("Only the host can start the game.");
  if (room.phase !== "lobby") throw new UserError("The game has already started.");
  if (room.players.length < 2) throw new UserError("You need at least 2 players. Invite a friend or add a bot.");
  startGame(room);
}

function backToLobby(user) {
  const room = myRoom(user);
  if (room.kind !== "lobby") throw new UserError("Only friend rooms can play again together.");
  if (room.hostId !== user.id) throw new UserError("Only the host can start a new game.");
  if (room.phase !== "ended") throw new UserError("The game is still running.");
  room.players = room.players.filter((p) => p.bot || (!p.left && live.isOnline(p.id)));
  room.players.forEach((p) => { p.score = 0; p.correct = 0; });
  room.phase = "lobby"; room.results = null; room.q = null; room.match = null;
  log(room, "Back in the lobby.");
  broadcast(room);
}

function myRoom(user) {
  const room = rooms.get(roomOf.get(user.id));
  if (!room) throw new UserError("You're not in a game.");
  return room;
}

function leave(user) {
  leaveQueue(user.id);
  const room = rooms.get(roomOf.get(user.id));
  roomOf.delete(user.id);
  if (!room) return;
  const p = room.players.find((x) => x.id === user.id);
  if (!p) return;
  if (room.phase === "lobby" || room.phase === "ended") {
    room.players = room.players.filter((x) => x !== p);
    if (room.hostId === user.id) {
      const nextHost = humans(room)[0];
      room.hostId = nextHost ? nextHost.id : null;
    }
  } else {
    p.left = true;
    log(room, p.name + " left the game.");
    if (!humans(room).some((h) => !h.left)) { clearTimers(room); rooms.delete(room.code); return; }
    checkQuestionDone(room);
  }
  if (!humans(room).length) { clearTimers(room); rooms.delete(room.code); return; }
  broadcast(room);
}

live.setOnDisconnect((userId) => {
  leaveQueue(userId);
  const room = rooms.get(roomOf.get(userId));
  if (room && room.phase === "lobby") setTimeout(() => {
    if (!live.isOnline(userId) && roomOf.get(userId) === room.code) leave({ id: userId });
  }, 8000);
});

// ---------------------------------------------------------------------------
// The game loop
// ---------------------------------------------------------------------------
function startGame(room) {
  clearTimers(room);
  room.players.forEach((p) => { p.score = 0; p.correct = 0; p.left = false; p.answers = []; });
  room.results = null; room.questionNo = 0; room.log = [];
  log(room, MODES[room.mode] + " started.");
  if (room.mode === "quiz") {
    room.words = W.pickWords(room.topics, QUIZ_QUESTIONS);
    nextQuizQuestion(room);
  } else if (room.mode === "cards") {
    room.turns = room.players.length * CARD_TURNS_EACH;
    room.turn = 0;
    room.challengerIdx = rand(room.players.length);
    room.hands = new Map(room.players.map((p) => [p.id, W.pickWords(room.topics, HAND_SIZE)]));
    beginChoosing(room);
  } else {
    startMatching(room);
  }
}

function newQuestion(room, uuid, extra = {}) {
  const q = W.makeQuestion(uuid, 4);
  room.q = { ...q, answers: new Map(), shownAt: new Map(), limitMs: ANSWER_MS, points: {}, ...extra };
  room.phase = "question";
  room.deadline = now() + ANSWER_MS;
  sendQuestion(room);
  clearTimeout(room.timer);
  room.timer = setTimeout(() => { finishQuestion(room); }, ANSWER_MS + 400);
  // Bots answer after a "thinking" delay; better bots are right more often.
  for (const p of room.players) {
    if (!p.bot || p.id === room.q.challengerId) continue;
    const delay = Math.round(between(2200, 9500) / SPEED);
    botLater(room, delay, () => {
      if (room.phase !== "question" || room.q.id !== q.id || room.q.answers.has(p.id)) return;
      const right = Math.random() < p.skill;
      const wrongs = room.q.options.filter((o) => o !== room.q.answer);
      recordAnswer(room, p, right ? room.q.answer : wrongs[rand(wrongs.length)], delay, true);
    });
  }
}

// Saves one answer. Returns what the player sees straight away.
function recordAnswer(room, p, choice, ms, trusted) {
  const q = room.q;
  const correct = choice === q.answer;
  q.answers.set(p.id, { choice, correct, ms, trusted, order: q.answers.size + 1 });
  if (!p.bot) {
    P.recordAnswer(p.id, q.answer, correct);
    p.answers.push(correct);
  }
  if (correct) p.correct++;
  checkQuestionDone(room);
}

function checkQuestionDone(room) {
  if (room.phase !== "question" || !room.q) return;
  const needed = room.players.filter((p) => !p.left && p.id !== room.q.challengerId);
  if (needed.every((p) => room.q.answers.has(p.id))) finishQuestion(room);
}

function finishQuestion(room) {
  if (room.phase !== "question") return;
  clearTimers(room);
  const q = room.q;
  if (room.mode === "quiz") {
    for (const [id, a] of q.answers) {
      if (!a.correct) continue;
      const pts = 100 + Math.round(100 * Math.max(0, 1 - a.ms / q.limitMs));
      q.points[id] = pts;
      room.players.find((p) => p.id === id).score += pts;
    }
  } else {
    const correct = [...q.answers.entries()].filter(([, a]) => a.correct).sort((x, y) => x[1].ms - y[1].ms);
    correct.slice(0, CARD_POINTS.length).forEach(([id], i) => {
      q.points[id] = CARD_POINTS[i];
      room.players.find((p) => p.id === id).score += CARD_POINTS[i];
    });
    if (!correct.length) {
      const ch = room.players.find((p) => p.id === q.challengerId);
      ch.score += CARD_STUMP_POINTS;
      q.points[ch.id] = CARD_STUMP_POINTS;
      log(room, "Nobody knew it. " + ch.name + " +" + CARD_STUMP_POINTS);
    } else {
      log(room, room.players.find((p) => p.id === correct[0][0]).name + " was fastest.");
    }
  }
  room.phase = "reveal";
  later(room, REVEAL_MS, () => afterReveal(room));
  broadcast(room);
}

function afterReveal(room) {
  if (room.mode === "quiz") {
    if (room.questionNo >= QUIZ_QUESTIONS || room.questionNo >= room.words.length) return endGame(room);
    return nextQuizQuestion(room);
  }
  // cards: refill the challenger's hand, next challenger
  const ch = room.players[room.challengerIdx];
  const hand = room.hands.get(ch.id).filter((u) => u !== room.q.answer);
  hand.push(...W.pickWords(room.topics, HAND_SIZE - hand.length));
  room.hands.set(ch.id, hand);
  room.turn++;
  if (room.turn >= room.turns) return endGame(room);
  do { room.challengerIdx = (room.challengerIdx + 1) % room.players.length; }
  while (room.players[room.challengerIdx].left);
  beginChoosing(room);
}

function nextQuizQuestion(room) {
  room.questionNo++;
  newQuestion(room, room.words[room.questionNo - 1]);
}

// ---- Card challenge ----
function beginChoosing(room) {
  room.phase = "choosing";
  room.q = null;
  room.questionNo = room.turn + 1;
  const ch = room.players[room.challengerIdx];
  log(room, ch.name + " is choosing a card.");
  if (ch.bot || ch.left) {
    botLater(room, Math.round(between(1200, 2500) / SPEED), () => {
      if (room.phase === "choosing") throwCard(room, ch, room.hands.get(ch.id)[rand(HAND_SIZE)]);
    });
    room.deadline = now() + 2500;
  } else {
    later(room, CHOOSE_MS, () => {
      if (room.phase === "choosing") throwCard(room, ch, room.hands.get(ch.id)[rand(room.hands.get(ch.id).length)]);
    });
  }
  broadcast(room);
}

function throwCard(room, ch, uuid) {
  if (!room.hands.get(ch.id).includes(uuid)) throw new UserError("That card isn't in your hand.");
  clearTimers(room);
  log(room, ch.name + " throws a card at everyone.");
  newQuestion(room, uuid, { challengerId: ch.id });
}

// ---- Matching ----
function startMatching(room) {
  const words = W.pickWords(room.topics, MATCH_PAIRS);
  room.match = {
    words: W.shuffle(words.slice()), defs: W.shuffle(words.slice()), startedAt: now(), shownAt: new Map(),
    state: new Map(room.players.map((p) => [p.id, { matched: new Set(), wrong: 0, finishedMs: null }])),
  };
  room.phase = "matching";
  room.questionNo = 1;
  room.deadline = now() + MATCH_MS;
  const sentAt = broadcast(room);
  for (const [id, t] of Object.entries(sentAt)) room.match.shownAt.set(Number(id), t);
  later(room, MATCH_MS + 500, () => endGame(room));
  for (const p of room.players.filter((x) => x.bot)) botMatchStep(room, p);
}

function botMatchStep(room, p) {
  botLater(room, Math.round(between(2500, 6500) / SPEED), () => {
    if (room.phase !== "matching") return;
    const st = room.match.state.get(p.id);
    const left = room.match.words.filter((u) => !st.matched.has(u));
    if (!left.length) return;
    const word = left[rand(left.length)];
    if (Math.random() < p.skill + 0.2) st.matched.add(word); else st.wrong++;
    if (st.matched.size === MATCH_PAIRS) {
      st.finishedMs = now() - room.match.startedAt;
      checkMatchDone(room);
    } else botMatchStep(room, p);
  });
}

function matchAttempt(user, wordId, defId, deviceMs) {
  const room = myRoom(user);
  if (room.phase !== "matching") throw new UserError("Matching isn't running.");
  const st = room.match.state.get(user.id);
  if (!room.match.words.includes(wordId) || !room.match.defs.includes(defId)) throw new UserError("Pick a word and a definition.");
  if (st.matched.has(wordId) || st.finishedMs !== null) return { correct: true, already: true };
  const correct = wordId === defId;
  if (correct) st.matched.add(wordId); else st.wrong++;
  P.recordAnswer(user.id, wordId, correct);
  const p = room.players.find((x) => x.id === user.id);
  p.answers.push(correct);
  if (st.matched.size === MATCH_PAIRS) {
    const t = fairTime(user.id, room.match.shownAt.get(user.id) || room.match.startedAt, deviceMs, MATCH_MS);
    st.finishedMs = t.ms;
    log(room, p.name + " matched all " + MATCH_PAIRS + "!");
    checkMatchDone(room);
  }
  broadcast(room);
  return { correct };
}

function checkMatchDone(room) {
  const active = room.players.filter((p) => !p.left);
  if (active.every((p) => room.match.state.get(p.id).finishedMs !== null)) endGame(room);
}

function matchScore(st) {
  const base = Math.max(0, st.matched.size * MATCH_RIGHT + st.wrong * MATCH_WRONG);
  const bonus = st.finishedMs !== null ? Math.max(0, Math.floor((MATCH_MS - st.finishedMs) / 1000)) : 0;
  return { score: base + bonus, bonus };
}

// ---- End of game: places, coins, XP, rating ----
function endGame(room) {
  if (room.phase === "ended") return;
  clearTimers(room);
  if (room.mode === "matching") {
    for (const p of room.players) {
      const st = room.match.state.get(p.id);
      const s = matchScore(st);
      p.score = s.score; p.bonus = s.bonus; p.correct = st.matched.size;
    }
  }
  const ranked = [...room.players].sort((a, b) => b.score - a.score);
  ranked.forEach((p, i) => { p.place = i > 0 && ranked[i - 1].score === p.score ? ranked[i - 1].place : i + 1; });
  const realPlayers = humans(room).filter((p) => !p.left);
  const rated = room.kind !== "bots" && realPlayers.length >= 2;
  const changes = rated ? P.ratingChanges(realPlayers.map((p) => ({ userId: p.id, rating: P.getUser(p.id).rating, place: p.place }))) : new Map();
  const share = realPlayers.length >= 2 ? 1 : BOT_REWARD_SHARE;
  room.results = ranked.map((p) => {
    const r = { id: p.id, name: p.name, bot: p.bot, score: p.score, place: p.place, correct: p.correct, bonus: p.bonus || 0 };
    if (!p.bot && !p.left) {
      r.coins = Math.round((PLACE_COINS[p.place - 1] + p.correct * 2) * share);
      r.xp = Math.round((20 + p.correct * 5 + PLACE_XP[p.place - 1]) * share);
      r.ratingChange = changes.get(p.id) || 0;
      P.recordGame(p.id, { mode: room.mode, opponents: realPlayers.length >= 2 ? "people" : "bots", score: p.score,
        place: p.place, players: room.players.length, correct: p.correct, coins: r.coins, xp: r.xp, ratingChange: r.ratingChange });
    }
    return r;
  });
  room.phase = "ended";
  room.q = null;
  log(room, ranked[0].name + " wins!");
  broadcast(room);
  for (const p of humans(room)) if (room.kind !== "lobby") roomOf.delete(p.id);
}

// ---------------------------------------------------------------------------
// Player actions during a game
// ---------------------------------------------------------------------------
function answer(user, choice, deviceMs) {
  const room = myRoom(user);
  const q = room.q;
  if (room.phase !== "question" || !q) throw new UserError("There's no question to answer right now.");
  if (q.challengerId === user.id) throw new UserError("You threw this card, so you don't answer it.");
  if (q.answers.has(user.id)) throw new UserError("You already answered.");
  if (!q.options.includes(choice)) throw new UserError("Pick one of the answers shown.");
  const t = fairTime(user.id, q.shownAt.get(user.id) || (q.deadline - ANSWER_MS), deviceMs, q.limitMs);
  const p = room.players.find((x) => x.id === user.id);
  recordAnswer(room, p, choice, t.ms, t.trusted);
  if (room.phase === "question") broadcast(room);
  return { ms: t.ms, trusted: t.trusted };
}

function chooseCard(user, uuid) {
  const room = myRoom(user);
  if (room.mode !== "cards" || room.phase !== "choosing") throw new UserError("It's not time to choose a card.");
  const ch = room.players[room.challengerIdx];
  if (ch.id !== user.id) throw new UserError("It's not your turn to challenge.");
  throwCard(room, ch, uuid);
}

function current(user) {
  const room = rooms.get(roomOf.get(user.id));
  return room ? view(room, user.id) : null;
}

// Forget finished or empty rooms after 15 minutes.
setInterval(() => {
  for (const room of rooms.values()) {
    if (now() - room.lastActive > 15 * 60 * 1000) {
      clearTimers(room);
      room.players.forEach((p) => { if (roomOf.get(p.id) === room.code) roomOf.delete(p.id); });
      rooms.delete(room.code);
    }
  }
}, 60000).unref();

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

function levelPoints(uuid) {
  return LEVEL_POINTS[W.WORDS.get(uuid).level] || 20;
}

// Review: the words due for review (answered wrong and not yet right), up to 10, with general words as wrong options.
function reviewStart(user) {
  const words = W.shuffle(P.dueWords(user.id, QUIZ_COUNT));
  if (!words.length) throw new UserError("No words are due for review right now.");
  const pool = W.quizPool({ from: "general", themes: [], courses: [], difficulty: null, pos: [] });
  const dirs = W.shuffle(words.map((_, i) => (i % 2 ? "word" : "meaning")));
  quizzes.set(user.id, { words, dirs, pool, used: new Set(), n: 0, score: 0, correct: 0, q: null });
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
  quizzes.set(user.id, { words, dirs, pool, used: new Set(), n: 0, score: 0, correct: 0, q: null });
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

module.exports = {
  playBots, joinQueue, leaveQueue, createLobby, joinLobby, lobbySettings, startLobby, backToLobby,
  leave, answer, chooseCard, matchAttempt, current, fairTime, MODES,
  quizStart, quizNext, quizHint, quizAnswer, quizOptions,
};
