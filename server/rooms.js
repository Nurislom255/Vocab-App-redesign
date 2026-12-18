// rooms.js - what every multiplayer game shares (REDESIGN 3.4k-n, 3.5d):
//   rooms with 4 seats and bots in the empty ones (bots play at the humans' level),
//   random players (skill-based matchmaking, widening while you wait; REDESIGN 3P.6: a 10 s countdown once a second
//   player is found, Start now; bots only for players who allow them; only players who picked the same words meet),
//   friends (a 4-letter room code; REDESIGN 3P.4: the host picks the game, game type, words and whether bots take
//   the empty seats, off at first, and starts; switching the game moves the room to that game's hub), playing alone,
//   leaving, closed tabs and forgotten rooms.
// Each game (cards.js, matching.js) makes a hub with createHub(game) and supplies the game itself:
//   game.event / game.queueEvent  stream event names        game.modes          { id: { name } }
//   game.newPlayer()              extra fields per player    game.startGame(room) deal and run the game
//   game.view(room, viewerId)     what one player sees       game.onLeave(room, p) a player left mid-game
//   game.reset(room)              before "play again"        game.roomFields()   extra fields per room
// A player is in at most one game (or queue) at a time, across all games: starting a new one leaves the old one.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const crypto = require("crypto");
const W = require("./words");
const P = require("./players");
const live = require("./live");
const Looks = require("./looks");
const S = require("./wordsource");
const V = require("./vocab");
const { UserError } = P;

const SPEED = Math.max(1, Number(process.env.GAME_SPEED) || 1);   // tests run the clocks faster
const wait = (ms) => Math.round(ms / SPEED);
const SEATS = 4;
const ALONE_WAIT_MS = 10000;                     // alone with bots allowed: then play against bots (3P.10)
const COUNTDOWN_MS = 10000;                      // a second player found: more can join until this runs out (3P.6)
const RANGE_START = 100, RANGE_PER_SECOND = 40;  // matchmaking skill window, widening while you wait
const PLACE_XP = [40, 30, 20, 10];               // place bonus for games with others
const BEST_XP = 20;                              // beating your own best score in this game and type
const BOT_NAMES = ["Byte", "Pixel", "Turing", "Ada", "Kernel", "Lambda", "Nibble", "Vector", "Hopper", "Euler"];
const now = () => Date.now();
const rand = (n) => W.randomInt(n);
const between = (a, b) => a + rand(Math.max(1, b - a + 1));
const group = (uuid) => ((W.WORDS.get(uuid) || {}).level || "B")[0];

const hubs = [];

function createHub(game) {
  const rooms = new Map();         // code -> room
  const roomOf = new Map();        // userId -> room code
  const queues = Object.fromEntries(Object.keys(game.modes).map((m) => [m, []]));

  const humans = (room) => room.players.filter((p) => !p.bot);
  const active = (room) => room.players.filter((p) => !p.left);
  const byId = (room, id) => room.players.find((p) => p.id === id);

  function makeCode() {
    const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
    let code;
    do { code = Array.from({ length: 4 }, () => letters[rand(letters.length)]).join(""); } while (hubs.some((h) => h.rooms.has(code)));
    return code;
  }

  function newRoom(kind, mode, hostId, code = makeCode()) {
    const room = {
      code, kind, mode, hostId, phase: "lobby", seq: 0, players: [], words: S.GENERAL_SOURCE,
      timer: null, botTimers: [], deadline: 0, timerMs: 0, log: [], results: null, lastActive: now(),
      ...(game.roomFields ? game.roomFields() : {}),
    };
    rooms.set(room.code, room);
    return room;
  }

  function addHuman(room, user) {
    if (room.players.length >= SEATS) throw new UserError("That room is full (4 players).");
    room.players.push({ id: user.id, name: user.name, bot: false, score: 0, correct: 0, left: false, ...game.newPlayer(),
      look: Looks.lookOf(P.getUser(user.id)) });
    roomOf.set(user.id, room.code);
  }

  // Bots play at the humans' level (3.4n): per word level, they are right about as often as the humans are
  // (the average of the humans, so two players of different levels get bots between them).
  function addBots(room) {
    const acc = humans(room).map((p) => P.accuracy(p.id));
    const avg = (k) => acc.reduce((s, a) => s + a[k], 0) / Math.max(1, acc.length);
    const used = new Set(room.players.map((p) => p.name));
    const jitter = () => (rand(11) - 5) / 100;
    const clamp = (x) => Math.min(0.95, Math.max(0.2, x));
    while (room.players.length < SEATS) {
      const name = W.shuffle(BOT_NAMES.slice()).find((n) => !used.has(n)) || "Bot";
      used.add(name);
      room.players.push({
        id: "bot-" + crypto.randomBytes(3).toString("hex"), name, bot: true, score: 0, correct: 0, left: false, ...game.newPlayer(),
        skill: { A: clamp(avg("A") + jitter()), B: clamp(avg("B") + jitter()), C: clamp(avg("C") + jitter()) },
        look: Looks.botLook(humans(room).map((h) => h.look?.level || 1)),
      });
    }
  }

  function log(room, text) {
    room.log.push(text);
    if (room.log.length > 12) room.log.shift();
  }

  function clearTimers(room) {
    clearTimeout(room.timer);
    room.botTimers.forEach(clearTimeout);
    room.botTimers = [];
  }

  // The room's one main timer (the time shown to players).
  function after(room, ms, fn) {
    clearTimeout(room.timer);
    room.deadline = now() + ms;
    room.timerMs = ms;
    room.timer = setTimeout(() => { if (rooms.has(room.code)) fn(); }, ms);
  }

  function botAfter(room, ms, fn) {
    room.botTimers.push(setTimeout(() => { if (rooms.has(room.code)) fn(); }, ms));
  }

  function broadcast(room) {
    room.seq++;
    room.lastActive = now();
    const sentAt = {};
    for (const p of room.players) {
      if (p.bot) continue;
      const t = live.send(p.id, game.event, view(room, p.id));
      if (t) sentAt[p.id] = t;
    }
    return sentAt;
  }

  function view(room, viewerId) {
    const v = game.view(room, viewerId);
    v.words = { from: room.words.from, ids: room.words.ids, label: S.sourceLabel(room.words) };
    v.levelAdjusted = !!room.scaled;
    v.game = game.id;
    v.bots = room.kind === "friends" ? room.bots === true : room.bots !== false;
    // Friends rooms: only the host sees the code (they decide who's invited), and whether nobody new can join.
    if (room.kind === "friends") {
      v.locked = !!room.locked;
      if (room.hostId !== viewerId) v.code = null;
    }
    // How each player looks (REDESIGN 3.16b-e): avatar, frame, name color, level, shown badges. By player id.
    v.looks = Object.fromEntries(room.players.filter((p) => p.look).map((p) => [p.id, p.look]));
    if (v.replay === undefined) {
      const me = byId(room, viewerId);
      v.replay = room.phase === "lobby" ? S.isReplay(viewerId, room.words, game.need[room.mode]) : !!(me && me.replay);
    }
    return v;
  }

  // Starts (or restarts) a game: bots in empty seats unless playing alone, then each human's deck and
  // whether it's a replay for them.
  function begin(room) {
    clearTimers(room);
    if (room.kind !== "solo" && room.bots !== false) addBots(room);
    // Players of different levels: words mostly from the weaker player's range, and points by how hard a word is
    // for whoever answers it (vocab.js). Rooms of one level, and bot or solo games, stay as they were.
    const people = humans(room);
    for (const p of people) p.level = V.playerLevel(p.id);
    room.scaled = people.length >= 2 && V.isMixed(people.map((p) => p.level));
    room.mix = room.scaled ? V.mixedWeights(people.map((p) => p.level)) : null;
    for (const p of room.players) {
      p.score = 0; p.correct = 0;
      if (!p.bot) {
        p.pool = S.wordPool(p.id, room.words, room.mix);
        p.replay = S.isReplay(p.id, room.words, game.need[room.mode]);
      }
    }
    room.humanPool = S.mergeDecks(humans(room).map((p) => p.pool));
    for (const p of room.players) if (p.bot) p.pool = room.humanPool;
    room.results = null; room.log = [];
    game.startGame(room);
  }

  // Places, XP, coins and rating at the end. rank(p) orders the players (higher wins; the score unless the game
  // says otherwise); tie(p) breaks ties (lower wins). XP = score (+ the place bonus with others, + BEST_XP for a new
// personal best); a replay gives nothing.
  function finish(room, { rank = (p) => p.score, tie = () => 0, extra = () => ({}) } = {}) {
    clearTimers(room);
    const ranked = [...room.players].sort((a, b) => rank(b) - rank(a) || tie(a) - tie(b));
    ranked.forEach((p, i) => {
      const prev = ranked[i - 1];
      p.place = prev && rank(prev) === rank(p) && tie(prev) === tie(p) ? prev.place : i + 1;
    });
    const people = humans(room).filter((p) => !p.left);
    // Only games with random players change ratings; games with friends are for fun (XP and coins still count).
    const rated = room.kind === "random" && people.length >= 2;
    const changes = rated ? P.ratingChanges(people.map((p) => ({ userId: p.id, rating: P.getUser(p.id).rating, place: p.place }))) : new Map();
    room.results = ranked.map((p) => {
      const r = { id: p.id, name: p.name, bot: p.bot, left: p.left, score: p.score, place: p.place, correct: p.correct, ...extra(p) };
      if (!p.bot && !p.left) {
        r.replay = !!p.replay;
        r.xp = p.replay ? 0 : Math.max(0, p.score) + (room.kind === "solo" ? 0 : PLACE_XP[p.place - 1]);
        r.personalBest = !p.replay && P.personalBest(p.id, game.id + ":" + room.mode, Math.max(0, p.score));
        if (r.personalBest) r.xp += BEST_XP;
        r.coins = Math.round(r.xp / 10);
        r.ratingChange = changes.get(p.id) || 0;
        P.recordGame(p.id, { mode: game.id, opponents: people.length >= 2 ? "people" : room.kind === "solo" ? "solo" : "bots",
          score: Math.max(0, p.score), place: p.place, players: room.players.length, correct: p.correct, coins: r.coins, xp: r.xp,
          ratingChange: r.ratingChange });
      }
      return r;
    });
    room.phase = "ended";
    log(room, ranked[0].name + (room.kind === "solo" ? " finished." : " wins!"));
    broadcast(room);
    // Players stay linked to the finished room (so a reload still shows the results) until they leave
    // or start another game.
  }

  // ---- Starting ----
  function checkMode(mode) {
    if (!game.modes[mode]) throw new UserError("Pick one of the game types.");
    return mode;
  }

  function assertFree(user) {
    for (const h of hubs) h.release(user);
  }
  // Before a new game: leaves any game (running, a room, or finished) or queue here. A player who closed the app or
  // went back without pressing the leave button is still seated in their old game; starting another one counts as
  // leaving it, like the leave button (the others play on, the server plays their turns).
  function release(user) {
    if (roomOf.has(user.id)) leaveRoom(user.id);
    leaveQueue(user.id);
  }

  function playBots(user, mode, words) { return playWith("bots", user, mode, words); }
  function playSolo(user, mode, words) { return playWith("solo", user, mode, words); }
  function playWith(kind, user, mode, words) {
    checkMode(mode);
    const src = S.checkSource(user, words);
    assertFree(user);
    const room = newRoom(kind, mode, user.id);
    room.words = src;
    addHuman(room, user);
    begin(room);
    return view(room, user.id);
  }

  // ---- Matchmaking (3.4k, 3P.6, 3P.10, 3P.11) ----
  // Skill = rating, nudged by how often the player answers right. The window starts narrow and widens while they
  // wait. Once a second real player is found, a 10 s countdown starts (anyone can Start now) and more can still
  // join. Alone, a player who allows bots plays against bots after 10 s; one who doesn't keeps waiting (the screen
  // offers bots after 30 s). Bots take the empty seats only if every player in the game allows them.
  function skillOf(user) {
    return user.rating + Math.round(300 * (P.accuracy(user.id).all - 0.7));
  }
  const windowOf = (e, t) => RANGE_START + RANGE_PER_SECOND * (t - e.joinedAt) / 1000;

  // Players meet only if they picked the same words (Preferences, 3P.2) and are close enough in skill.
  function compatible(q, e, t) {
    return q.filter((o) => o === e || o.wordsKey === e.wordsKey && Math.abs(o.skill - e.skill) <= Math.min(windowOf(e, t), windowOf(o, t)))
      .sort((a, b) => (a === e ? -1 : b === e ? 1 : Math.abs(a.skill - e.skill) - Math.abs(b.skill - e.skill)))
      .slice(0, SEATS);
  }

  // words: the player's pick in Preferences (general topics or their courses); none means all general words.
  function joinQueue(user, mode, bots = true, words = null) {
    checkMode(mode);
    const src = S.checkSource(user, words);
    assertFree(user);
    queues[mode].push({
      id: user.id, name: user.name, skill: skillOf(user), joinedAt: now(), bots: bots !== false, pairedAt: 0,
      words: src, wordsKey: src.from + ":" + src.ids.slice().sort().join(","),
    });
    matchTick(mode);
    return queueStatus(user.id) || { started: true };
  }

  function queueStatus(userId) {
    for (const mode of Object.keys(queues)) {
      const q = queues[mode];
      const e = q.find((x) => x.id === userId);
      if (e) {
        const t = now();
        const found = compatible(q, e, t);
        const startsAt = found.length >= 2 ? e.pairedAt + wait(COUNTDOWN_MS) : e.bots ? e.joinedAt + wait(ALONE_WAIT_MS) : 0;
        return {
          mode, found: found.length, searching: q.filter((x) => x.wordsKey === e.wordsKey).length, waitedMs: t - e.joinedAt, bots: e.bots,
          botSeats: found.every((x) => x.bots),          // whether bots would take the empty seats
          startsInMs: startsAt ? Math.max(0, startsAt - t) : null,   // null: waiting for a second player
          words: S.sourceLabel(e.words),
        };
      }
    }
    return null;
  }

  function startFromQueue(mode, members, bots = members.every((m) => m.bots)) {
    const q = queues[mode];
    for (const m of members) q.splice(q.indexOf(m), 1);
    const room = newRoom("random", mode, members[0].id);
    room.bots = bots;
    room.words = members[0].words;                   // everyone here picked the same words
    for (const m of members) addHuman(room, P.getUser(m.id));
    begin(room);
  }

  function matchTick(mode) {
    const q = queues[mode];
    const t = now();
    for (const e of [...q].sort((a, b) => a.joinedAt - b.joinedAt)) {
      if (!q.includes(e)) continue;
      const found = compatible(q, e, t);
      if (found.length >= 2) {
        // The countdown belongs to the group: it started when the first two of them met.
        const since = Math.min(...found.map((x) => x.pairedAt || t));
        for (const x of found) x.pairedAt = since;
        if (found.length >= SEATS || t - since >= wait(COUNTDOWN_MS)) startFromQueue(mode, found);
      } else {
        e.pairedAt = 0;                                  // their match left: back to waiting
        if (e.bots && t - e.joinedAt >= wait(ALONE_WAIT_MS)) startFromQueue(mode, found);
      }
    }
    for (const e of q) live.send(e.id, game.queueEvent, queueStatus(e.id));
  }
  setInterval(() => { for (const mode of Object.keys(queues)) if (queues[mode].length) matchTick(mode); }, 500).unref();

  // "Start now" with the players found (bots only if they all allow them), or, alone, "Play with bots instead"
  // (the player asked for bots, so they come whatever the preference).
  function skipQueue(user) {
    for (const mode of Object.keys(queues)) {
      const e = queues[mode].find((x) => x.id === user.id);
      if (!e) continue;
      const found = compatible(queues[mode], e, now());
      startFromQueue(mode, found, found.length === 1 ? true : undefined);
      return { ok: true };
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
  function createRoom(user, mode, words, bots = false) {
    checkMode(mode);
    const src = S.checkSource(user, words);
    assertFree(user);
    const room = newRoom("friends", mode, user.id);
    room.words = src;
    room.bots = bots === true;
    addHuman(room, user);
    log(room, user.name + " opened the room.");
    broadcast(room);
    return view(room, user.id);
  }

  function joinRoom(user, code) {
    const room = rooms.get(String(code || "").trim().toUpperCase());
    if (!room || room.kind !== "friends") {
      const other = hubs.find((h) => h !== hub && h.rooms.has(String(code || "").trim().toUpperCase()));
      throw new UserError(other ? "That code is for " + other.gameName + ", not " + game.name + "." : "No room with that code. Check the four letters.");
    }
    if (room.players.some((p) => p.id === user.id && !p.left)) return view(room, user.id);
    if (room.kicked && room.kicked.has(user.id)) throw new UserError("The host removed you from this room.");
    if (room.locked) throw new UserError("This room is locked. Ask the host to unlock it.");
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

  function hostRoom(user) {
    const room = myRoom(user);
    if (room.kind !== "friends" || room.hostId !== user.id || room.phase !== "lobby") throw new UserError("Only the host can change the room before the game starts.");
    return room;
  }

  // The host changes the room while friends join (3P.4): any of game type, words and bots. Checked before anything
  // changes, so a bad value changes nothing.
  function setRoom(user, changes = {}) {
    const room = hostRoom(user);
    const mode = changes.mode !== undefined ? checkMode(changes.mode) : room.mode;
    const words = changes.words !== undefined ? S.checkSource(user, changes.words) : room.words;
    room.mode = mode;
    room.words = words;
    if (changes.bots !== undefined) room.bots = changes.bots === true;
    if (changes.locked !== undefined) room.locked = changes.locked === true;
    broadcast(room);
    return view(room, user.id);
  }

  // The host removes a player before the game starts. They're told, and can't come back with the code.
  function kick(user, targetId) {
    const room = hostRoom(user);
    const p = byId(room, Number(targetId));
    if (!p || p.bot) throw new UserError("That player isn't in the room.");
    if (p.id === user.id) throw new UserError("You can't remove yourself. Leave the room instead.");
    room.players = room.players.filter((x) => x !== p);
    if (roomOf.get(p.id) === room.code) roomOf.delete(p.id);
    (room.kicked ||= new Set()).add(p.id);
    live.send(p.id, game.event, { kicked: true });
    log(room, p.name + " was removed by the host.");
    broadcast(room);
    return view(room, user.id);
  }

  // Switching the game: the room (code, people, host, words, bots) leaves this hub for the other game's.
  function detach(user) {
    const room = hostRoom(user);
    clearTimers(room);
    rooms.delete(room.code);
    for (const p of room.players) if (roomOf.get(p.id) === room.code) roomOf.delete(p.id);
    return room;
  }
  function adopt(old, mode) {
    const room = newRoom("friends", checkMode(mode), old.hostId, old.code);
    room.words = old.words;
    room.bots = old.bots;
    room.locked = old.locked;
    room.kicked = old.kicked;
    for (const p of old.players) if (!p.bot) addHuman(room, p);
    log(room, "Switched to " + game.name + ".");
    broadcast(room);
    return room;
  }

  function startRoom(user) {
    const room = myRoom(user);
    if (room.hostId !== user.id) throw new UserError("Only the host can start the game.");
    if (room.phase !== "lobby") throw new UserError("The game has already started.");
    if (room.kind === "friends" && !room.bots && humans(room).length < 2) throw new UserError("Wait for a friend to join, or let bots take the empty seats.");
    begin(room);
  }

  // Friends can play again together: back to the room, bots removed.
  function again(user) {
    const room = myRoom(user);
    if (room.kind !== "friends" || room.phase !== "ended") throw new UserError("Only a finished friends game can be played again.");
    if (room.hostId !== user.id) throw new UserError("Only the host can start a new game.");
    room.players = room.players.filter((p) => !p.bot && !p.left && live.isOnline(p.id));
    room.players.forEach((p) => Object.assign(p, { score: 0, correct: 0 }, game.newPlayer()));
    if (game.reset) game.reset(room);
    room.phase = "lobby"; room.results = null; room.log = [];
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
      if (game.onLeave) game.onLeave(room, p);
    }
    if (!humans(room).some((h) => !h.left)) { clearTimers(room); rooms.delete(room.code); return; }
    if (rooms.has(room.code) && room.phase !== "ended") broadcast(room);
  }

  function leave(user) {
    leaveQueue(user.id);
    leaveRoom(user.id);
  }

  // A closed tab in a friends room's lobby frees the seat after a grace period. It's long enough to switch
  // apps and send the code to a friend (phones drop the connection in the background) and come back.
  const LOBBY_GRACE_MS = 2 * 60 * 1000;
  function onDisconnect(userId) {
    leaveQueue(userId);
    const room = rooms.get(roomOf.get(userId));
    if (room && room.phase === "lobby") setTimeout(() => {
      if (!live.isOnline(userId) && roomOf.get(userId) === room.code) leaveRoom(userId);
    }, LOBBY_GRACE_MS);
  }
  live.setOnDisconnect(onDisconnect);

  function current(user) {
    const room = rooms.get(roomOf.get(user.id));
    return room ? view(room, user.id) : null;
  }

  // Forget rooms nobody has touched for 15 minutes.
  setInterval(() => {
    for (const room of rooms.values()) {
      // A friends room waiting in its lobby stays while someone in it is still online (the host may wait long).
      const waiting = room.kind === "friends" && room.phase === "lobby" && humans(room).some((h) => live.isOnline(h.id));
      if (!waiting && now() - room.lastActive > 15 * 60 * 1000) {
        clearTimers(room);
        // Screens still showing it switch to "You're not in a game" instead of failing on the next tap.
        room.players.forEach((p) => {
          if (roomOf.get(p.id) !== room.code) return;
          roomOf.delete(p.id);
          if (!p.bot) live.send(p.id, game.event, null);
        });
        rooms.delete(room.code);
      }
    }
  }, 60000).unref();

  const hub = {
    gameId: game.id, gameName: game.name, event: game.event, modes: Object.keys(game.modes), rooms, release,
    // for the game
    humans, active, byId, log, clearTimers, after, botAfter, broadcast, myRoom, finish,
    // for the routes
    sources: (user) => S.sources(user, game.need),
    playBots, playSolo, joinQueue, skipQueue, leaveQueue, queueStatus, createRoom, joinRoom, setRoom, kick, startRoom, again, leave, current,
    detach, adopt, view,
  };
  hubs.push(hub);
  return hub;
}

// Play → Join friends: which game a friends room code belongs to (codes are unique across games, see makeCode).
// The player then joins through that game's own join, which checks that the game hasn't started.
function findRoom(codeIn) {
  const code = String(codeIn || "").trim().toUpperCase();
  if (!/^[A-Z]{4}$/.test(code)) throw new UserError("Room codes are 4 letters.");
  const hub = hubs.find((h) => h.rooms.has(code) && h.rooms.get(code).kind === "friends");
  if (!hub) throw new UserError("No room with that code. Check the four letters.");
  return { game: hub.gameId, gameName: hub.gameName, code };
}

// The host of a friends room switches it to another game (3P.4). Everyone in it is told where the room went (each
// game's screen follows it there), then the other game's hub broadcasts the room as usual.
function moveRoom(user, fromGame, toGame, mode) {
  const from = hubs.find((h) => h.gameId === fromGame);
  const to = hubs.find((h) => h.gameId === toGame);
  if (!from || !to) throw new UserError("Pick one of the games.");
  if (!to.modes.includes(mode)) mode = to.modes[0];    // the host's game type for that game, else its first
  if (from === to) return from.setRoom(user, { mode });
  const old = from.detach(user);
  const room = to.adopt(old, mode);
  for (const p of old.players) if (!p.bot) live.send(p.id, from.event, { movedTo: to.gameId, code: room.code });
  return to.view(room, user.id);
}

module.exports = { createHub, findRoom, moveRoom, wait, between, rand, group, now, SEATS, SPEED };
