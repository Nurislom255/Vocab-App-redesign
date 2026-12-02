// play.js - choosing a game (mode, opponents, topics) and the game table itself.
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { state, api, attempt, el, icon, coinChip, toast, on, refreshUser, MODE_NAMES, subjectName } from "../core.js";

const MODES = [
  ["quiz", "Quiz race", "bolt", "Everyone gets the same 10 definitions. Right answers score 100, plus up to 100 more for speed."],
  ["cards", "Card challenge", "cards", "Take turns throwing a word card at everyone. First right answer gets 3, second 2, third 1. Stump them all and you get 3."],
  ["matching", "Matching", "link", "Match 10 words to their definitions in 60 s. +10 per match, −3 per miss, and a bonus for every second left."],
];
const OPPONENTS = [
  ["bots", "Bots", "bot", "Start right away against 3 bots. Half the coins, no rating change."],
  ["random", "Random players", "globe", "Join people who are waiting. If nobody comes within 10 s, bots fill the empty seats."],
  ["friends", "Friends", "users", "Open a room and share its 4-letter code, or join a friend's room."],
];
const last = { mode: "quiz", opponents: "bots", topics: null };

// ---------------------------------------------------------------------------
// Setup screen
// ---------------------------------------------------------------------------
export async function playView(main) {
  if (state.room && !["ended"].includes(state.room.phase)) { location.hash = "#/game"; return; }
  const owned = state.user.unlocked;
  if (!last.topics) last.topics = owned.slice();
  last.topics = last.topics.filter((t) => owned.includes(t));
  if (!last.topics.length) last.topics = owned.slice();

  const codeInput = el("input", { class: "field code-field", maxlength: "4", placeholder: "CODE", "aria-label": "Room code" });
  const draw = () => {
    main.replaceChildren(el("div", { class: "page" },
      el("header", { class: "page-head" }, el("div", null, el("h1", null, "Play games"),
        el("p", { class: "lead" }, "Pick a game, who to play against, and which libraries the words come from."))),
      el("h2", { class: "step" }, el("span", null, "1"), "Game"),
      el("div", { class: "choice-grid" }, MODES.map(([id, name, ic, text]) => choice(id === last.mode, () => { last.mode = id; draw(); }, ic, name, text))),
      el("h2", { class: "step" }, el("span", null, "2"), "Opponents"),
      el("div", { class: "choice-grid" }, OPPONENTS.map(([id, name, ic, text]) => choice(id === last.opponents, () => { last.opponents = id; draw(); }, ic, name, text))),
      el("h2", { class: "step" }, el("span", null, "3"), "Topics"),
      el("div", { class: "chips" }, owned.map((id) => el("button", {
        class: "chip toggle" + (last.topics.includes(id) ? " on" : ""), "aria-pressed": String(last.topics.includes(id)),
        onclick: () => {
          if (last.topics.includes(id)) { if (last.topics.length > 1) last.topics = last.topics.filter((t) => t !== id); else toast("Keep at least one topic."); }
          else last.topics.push(id);
          draw();
        } }, subjectName(id)))),
      el("p", { class: "muted small" }, "Only libraries you've unlocked can be chosen. ", el("a", { href: "#/library" }, "Unlock more")),
      el("div", { class: "start-row" },
        el("button", { class: "btn primary big", onclick: start }, last.opponents === "friends" ? "Open a room" : last.opponents === "random" ? "Find players" : "Start game", icon("arrow", 18)),
        last.opponents === "friends" ? el("div", { class: "join" }, el("span", { class: "muted" }, "or join a room:"), codeInput,
          el("button", { class: "btn", onclick: join }, "Join")) : null)));
  };
  async function start() {
    const body = { mode: last.mode, topics: last.topics };
    if (last.opponents === "bots") { if (await attempt("/api/play/bots", body)) location.hash = "#/game"; }
    else if (last.opponents === "random") {
      const r = await attempt("/api/play/queue", body);
      if (r) { state.queue = { mode: last.mode, waiting: r.waiting, startsInMs: 10000, since: Date.now() }; location.hash = "#/game"; }
    } else if (await attempt("/api/room/create", body)) location.hash = "#/game";
  }
  async function join() {
    if (await attempt("/api/room/join", { code: codeInput.value })) location.hash = "#/game";
  }
  codeInput.addEventListener("keydown", (e) => { if (e.key === "Enter") join(); });
  draw();
}

function choice(on, onclick, ic, name, text) {
  return el("button", { class: "choice" + (on ? " on" : ""), "aria-pressed": String(on), onclick },
    el("span", { class: "choice-icon" }, icon(ic, 22)), el("span", { class: "choice-name" }, name), el("span", { class: "choice-text" }, text));
}

// ---------------------------------------------------------------------------
// The game table
// ---------------------------------------------------------------------------
let shown = { id: null, at: 0 };       // when the current question appeared on this screen
let mine = { id: null, choice: null };  // what I answered (before the server confirms)
let matchState = { startedAt: 0, word: null, flash: null, code: null };
let deadline = 0;

export function gameView(main) {
  const offRoom = on("room", () => draw(main));
  const offQueue = on("queue", () => draw(main));
  draw(main);
  const t = setInterval(tick, 100);
  return () => { offRoom(); offQueue(); clearInterval(t); };
}

function tick() {
  const left = Math.max(0, deadline - Date.now());
  document.querySelectorAll("[data-timer]").forEach((bar) => {
    const total = Number(bar.dataset.timer);
    bar.firstChild.style.transform = "scaleX(" + Math.min(1, left / total) + ")";
    bar.classList.toggle("hurry", left < 5000);
  });
  document.querySelectorAll("[data-secs]").forEach((s) => { s.textContent = Math.ceil(left / 1000) + " s"; });
}

function draw(main) {
  const r = state.room;
  if (!r) {
    if (state.queue) return drawQueue(main);
    main.replaceChildren(el("div", { class: "page narrow center" }, el("p", { class: "lead" }, "You're not in a game."),
      el("a", { class: "btn primary", href: "#/play" }, "Choose a game")));
    return;
  }
  deadline = Date.now() + (r.timeLeftMs || 0);
  const table = el("div", { class: "table-wrap" },
    el("div", { class: "table-top" },
      el("div", null, el("span", { class: "mode-pill" }, r.modeName), r.kind === "lobby" ? el("span", { class: "code-pill" }, "Room " + r.code) : null,
        r.phase !== "lobby" && r.phase !== "ended" ? el("span", { class: "muted small q-count" },
          r.mode === "matching" ? "" : (r.mode === "cards" ? "Turn " : "Question ") + r.questionNo + " of " + r.totalQuestions) : null),
      el("button", { class: "btn small ghost", onclick: leave }, icon("door", 15), r.phase === "ended" ? "Close" : "Leave")),
    scoreboard(r),
    el("div", { class: "felt" }, body(r)),
    r.log.length ? el("p", { class: "game-log" }, r.log[r.log.length - 1]) : null);
  main.replaceChildren(el("div", { class: "page game" }, table));
  tick();
}

function drawQueue(main) {
  const q = state.queue;
  const since = q.since || Date.now();
  q.since = since;
  deadline = since + (q.startsInMs || 0);
  main.replaceChildren(el("div", { class: "page narrow center" },
    el("div", { class: "panel center waiting" },
      el("div", { class: "spinner", "aria-hidden": "true" }),
      el("h2", null, "Finding players for " + MODE_NAMES[q.mode]),
      el("p", { class: "lead" }, (q.waiting || 1) + " of 4 seats taken. Bots fill the rest in ", el("span", { "data-secs": "1" }, ""), "."),
      el("button", { class: "btn", onclick: async () => { await attempt("/api/play/cancel", {}); state.queue = null; location.hash = "#/play"; } }, "Cancel"))));
  tick();
}

function scoreboard(r) {
  const q = r.question;
  return el("ul", { class: "scoreboard" }, r.players.map((p) => {
    const res = q && q.results ? q.results.find((x) => x.id === p.id) : null;
    const pts = q && q.points ? q.points[p.id] : null;
    const status = r.phase === "question" && !(q && q.challengerId === p.id)
      ? (p.answered ? el("span", { class: "st done" }, icon("check", 13)) : el("span", { class: "st wait" }, "…")) : null;
    return el("li", { class: "seat" + (p.id === r.me ? " me" : "") + (p.left ? " left" : "") + (q && q.challengerId === p.id ? " thrower" : "") + (r.challengerId === p.id ? " thrower" : "") },
      el("span", { class: "avatar sm" + (p.bot ? " bot" : "") }, p.bot ? icon("bot", 14) : (p.name[0] || "?").toUpperCase()),
      el("span", { class: "seat-name" }, p.id === r.me ? "You" : p.name),
      el("span", { class: "seat-score" }, r.mode === "matching" && r.phase === "matching" ? (p.progress || 0) + "/10" : String(p.score)),
      status,
      pts ? el("span", { class: "float" }, "+" + pts) : null,
      res && r.phase === "reveal" ? el("span", { class: "seat-time " + (res.correct ? "good" : "bad") }, res.correct ? (res.ms / 1000).toFixed(1) + " s" : "✗") : null);
  }));
}

function body(r) {
  switch (r.phase) {
    case "lobby": return lobby(r);
    case "choosing": return choosing(r);
    case "question": case "reveal": return question(r);
    case "matching": return matching(r);
    case "ended": return results(r);
    default: return el("p", null, "Loading…");
  }
}

// ---- Lobby (friends) ----
function lobby(r) {
  const host = r.hostId === r.me;
  const owned = state.user.unlocked;
  const set = (body) => attempt("/api/room/settings", body);
  const humans = r.players.filter((p) => !p.bot).length;
  return el("div", { class: "lobby" },
    el("div", { class: "lobby-code" }, el("span", { class: "muted small" }, "Share this code"), el("strong", null, r.code),
      el("button", { class: "btn small", onclick: () => {
        const link = location.origin + "/#/play";
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(r.code).then(() => toast("Code copied"));
        else toast("Room code: " + r.code + ". Friends open " + link + " → Friends → Join.");
      } }, "Copy code")),
    el("div", { class: "seats-grid" }, [0, 1, 2, 3].map((i) => {
      const p = r.players[i];
      return p ? el("div", { class: "seat-card" }, el("span", { class: "avatar" + (p.bot ? " bot" : "") }, p.bot ? icon("bot", 18) : p.name[0].toUpperCase()),
          el("span", null, p.id === r.me ? p.name + " (you)" : p.name), p.id === r.hostId ? el("small", { class: "muted" }, "Host") : null)
        : el("div", { class: "seat-card empty" }, "Empty seat");
    })),
    host ? el("div", { class: "lobby-settings" },
      el("div", { class: "segmented small" }, MODES.map(([id, name]) => el("button", { class: id === r.mode ? "on" : "", onclick: () => set({ mode: id }) }, name))),
      el("div", { class: "chips" }, owned.map((id) => {
        const onT = r.topics.some((t) => t.id === id);
        return el("button", { class: "chip toggle" + (onT ? " on" : ""), onclick: () => {
          const next = onT ? r.topics.map((t) => t.id).filter((t) => t !== id) : r.topics.map((t) => t.id).concat(id);
          if (next.length) set({ topics: next }); else toast("Keep at least one topic.");
        } }, subjectName(id));
      })),
      el("div", { class: "row gap" },
        el("button", { class: "btn small", disabled: r.players.length >= 4, onclick: () => set({ bot: "add" }) }, icon("bot", 15), "Add a bot"),
        el("button", { class: "btn small", disabled: !r.players.some((p) => p.bot), onclick: () => set({ bot: "remove" }) }, "Remove a bot"),
        el("button", { class: "btn primary", disabled: r.players.length < 2, onclick: () => attempt("/api/room/start", {}) }, "Start the game")))
      : el("p", { class: "lead center" }, "Topics: " + r.topics.map((t) => t.name).join(", ") + ". Waiting for the host to start…"),
    humans < 2 && host ? el("p", { class: "muted small center" }, "Friends join from Play → Friends → enter the code.") : null);
}

// ---- Card challenge: choosing ----
function choosing(r) {
  if (r.challengerId !== r.me) {
    const who = r.players.find((p) => p.id === r.challengerId);
    return el("div", { class: "center-col" }, el("div", { class: "pile" }, el("i"), el("i"), el("i")),
      el("p", { class: "lead" }, el("b", null, who ? who.name : "Someone"), " is choosing a card to throw…"));
  }
  return el("div", { class: "center-col" },
    el("p", { class: "lead" }, el("b", null, "Your turn. "), "Throw the word you think the others won't know."),
    el("div", { class: "timer" , "data-timer": "25000" }, el("i")),
    el("div", { class: "hand" }, (r.hand || []).map((c, i) => el("button", {
      class: "index-card hand-card", style: { "--tilt": (i - 2) * 3 + "deg" },
      onclick: () => attempt("/api/game/card", { id: c.uuid }) },
      el("span", { class: "ic-subject" }, c.topic), el("span", { class: "hc-word" }, c.word), el("span", { class: "hc-def" }, c.definitions[0])))));
}

// ---- Quiz race and card challenge: a question ----
function question(r) {
  const q = r.question;
  if (shown.id !== q.id) { shown = { id: q.id, at: 0 }; requestAnimationFrame(() => { shown.at = performance.now(); }); }
  const revealed = r.phase === "reveal";
  const myAns = q.myAnswer || (mine.id === q.id ? { choice: mine.choice } : null);
  const thrower = q.challengerId ? r.players.find((p) => p.id === q.challengerId) : null;

  if (q.iAmChallenger && !revealed) {
    const answerText = q.options.find((o) => o.id === q.answer)?.text;
    return el("div", { class: "center-col" },
      el("p", { class: "lead" }, "You threw ", el("b", null, answerText), ". Everyone else is answering…"),
      el("div", { class: "index-card question-card" }, el("span", { class: "ic-subject" }, q.subject), el("p", { class: "qc-def" }, q.definition)),
      el("div", { class: "timer", "data-timer": String(q.limitMs) }, el("i")));
  }

  const options = el("div", { class: "options" }, q.options.map((o) => {
    let cls = "option";
    if (revealed && o.id === q.answer) cls += " correct";
    if (revealed && myAns && myAns.choice === o.id && o.id !== q.answer) cls += " wrong";
    if (!revealed && myAns && myAns.choice === o.id) cls += " picked";
    return el("button", { class: cls, disabled: !!myAns || revealed || q.iAmChallenger, onclick: () => choose(q, o.id) }, o.text);
  }));
  let status = null;
  if (revealed) {
    const mineRes = q.results.find((x) => x.id === r.me);
    const pts = q.points[r.me];
    status = el("p", { class: "result-line " + (mineRes && mineRes.correct ? "good" : "bad") },
      q.iAmChallenger ? (pts ? "Nobody knew it. +" + pts + " for you!" : "Someone knew your card.")
        : !mineRes ? "Time's up." : mineRes.correct ? "Correct in " + (mineRes.ms / 1000).toFixed(1) + " s" + (pts ? ". +" + pts : ", but others were faster.") : "Not this time.");
  } else if (myAns) status = el("p", { class: "muted center" }, "Answer locked in. Waiting for the others…");
  return el("div", { class: "center-col" },
    thrower ? el("p", { class: "muted" }, el("b", null, thrower.id === r.me ? "You" : thrower.name), " threw this card") : null,
    el("div", { class: "index-card question-card" + (revealed ? "" : " land") }, el("span", { class: "ic-subject" }, q.subject || "Which word is this?"), el("p", { class: "qc-def" }, q.definition)),
    revealed ? null : el("div", { class: "timer", "data-timer": String(q.limitMs) }, el("i")),
    options, status);
}

async function choose(q, id) {
  const ms = Math.round(performance.now() - (shown.at || performance.now()));
  mine = { id: q.id, choice: id };
  draw(document.getElementById("main"));
  const res = await attempt("/api/game/answer", { choice: id, ms });
  if (!res) { mine = { id: null, choice: null }; draw(document.getElementById("main")); }
}

// ---- Matching ----
function matching(r) {
  const m = r.match;
  const key = r.code + ":" + m.words.map((w) => w.id).join(",");   // one key per matching game
  if (matchState.code !== key) {
    matchState = { startedAt: 0, word: null, flash: null, code: key };
    requestAnimationFrame(() => { matchState.startedAt = performance.now(); });
  }
  const matched = new Set(m.matched);
  if (m.finished) {
    return el("div", { class: "center-col" }, el("h2", null, "All 10 matched!"), el("p", { class: "lead" }, "Waiting for the others to finish…"),
      el("div", { class: "timer", "data-timer": String(m.limitMs) }, el("i")));
  }
  async function pickDef(defId) {
    if (!matchState.word) return toast("Pick a word on the left first.");
    const word = matchState.word;
    const res = await attempt("/api/game/match", { word, def: defId, ms: Math.round(performance.now() - matchState.startedAt) });
    if (!res) return;
    matchState.word = null;
    matchState.flash = res.correct ? null : { word, def: defId };
    if (!res.correct) setTimeout(() => { matchState.flash = null; draw(document.getElementById("main")); }, 600);
    draw(document.getElementById("main"));
  }
  return el("div", { class: "match" },
    el("div", { class: "match-head" }, el("span", null, matched.size + " of 10 matched"), el("span", { class: "muted" }, m.wrong + " wrong tries (−3 each)"),
      el("span", { class: "secs", "data-secs": "1" }, "")),
    el("div", { class: "timer", "data-timer": String(m.limitMs) }, el("i")),
    el("div", { class: "match-cols" },
      el("div", { class: "match-words" }, m.words.filter((w) => !matched.has(w.id)).map((w) => el("button", {
        class: "mw" + (matchState.word === w.id ? " on" : "") + (matchState.flash && matchState.flash.word === w.id ? " shake" : ""),
        onclick: () => { matchState.word = matchState.word === w.id ? null : w.id; draw(document.getElementById("main")); } }, w.text))),
      el("div", { class: "match-defs" }, m.definitions.filter((d) => !matched.has(d.id)).map((d) => el("button", {
        class: "md" + (matchState.flash && matchState.flash.def === d.id ? " shake" : ""), onclick: () => pickDef(d.id) }, d.text)))));
}

// ---- Results ----
function results(r) {
  const me = r.results.find((x) => x.id === r.me);
  const host = r.hostId === r.me;
  const again = async () => {
    if (r.kind === "lobby") return attempt("/api/room/again", {});
    const body = { mode: r.mode, topics: r.topics.map((t) => t.id) };
    state.room = null;
    if (r.kind === "bots") await attempt("/api/play/bots", body);
    else { const q = await attempt("/api/play/queue", body); if (q) { state.queue = { mode: r.mode, waiting: q.waiting, startsInMs: 10000, since: Date.now() }; draw(document.getElementById("main")); } }
  };
  refreshUser();
  return el("div", { class: "center-col results" },
    el("h2", { class: "big-title" }, me && me.place === 1 ? "You win!" : (r.results[0].name + " wins")),
    me ? el("p", { class: "lead" }, "+", coinChip(me.coins), " · +" + me.xp + " XP" + (me.ratingChange ? " · rating " + (me.ratingChange > 0 ? "+" : "") + me.ratingChange : "")) : null,
    el("ol", { class: "podium" }, r.results.map((p) => el("li", { class: p.id === r.me ? "me" : "" },
      el("span", { class: "pd-place" }, String(p.place)),
      el("span", { class: "pd-name" }, p.id === r.me ? "You" : p.name),
      el("span", { class: "pd-detail muted small" }, p.correct + " right" + (p.bonus ? ", +" + p.bonus + " time bonus" : "")),
      el("span", { class: "pd-score" }, String(p.score))))),
    el("div", { class: "row gap center" },
      r.kind !== "lobby" || host ? el("button", { class: "btn primary", onclick: again }, r.kind === "lobby" ? "Back to the lobby" : "Play again") : el("p", { class: "muted" }, "Waiting for the host…"),
      el("a", { class: "btn", href: "#/", onclick: () => { if (r.kind !== "lobby") state.room = null; } }, "Home")));
}

async function leave() {
  const r = state.room;
  if (r && r.phase !== "ended" && r.phase !== "lobby" && !confirm("Leave this game? It counts as a loss for you.")) return;
  await attempt("/api/room/leave", {});
  state.room = null;
  location.hash = "#/play";
}
