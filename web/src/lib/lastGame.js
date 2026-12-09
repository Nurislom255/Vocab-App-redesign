// lastGame.js - Home's "Play now" starts the game you played last, with the same settings.
// Each game already saves its settings on this device (va-quiz, va-cards, va-matching, va-mnemonics) when it starts;
// this file also remembers which game that was (va-last). With no game yet, Play now is a quick 10-word Quiz.
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { go } from "./app.svelte.js";
import { startGame } from "./cards.svelte.js";
import { startMatching } from "./matching.svelte.js";
import { startMnemonics } from "./mnemonics.svelte.js";

const KEY = "va-last";
const GAMES = { quiz: "Quiz", cards: "Card challenge", matching: "Matching", mnemonics: "Mnemonics" };
const WHO = { solo: "Alone", random: "Random players", friends: "Friends room", bots: "Bots" };
const MODE = { blitz: "Blitz", advanced: "Advanced" };       // the default modes (Classic, Standard) aren't named

const read = (key) => { try { return JSON.parse(localStorage.getItem(key) || "null"); } catch { return null; } };

function wordsLabel(p) {
  const n = p.from === "courses" ? (p.courses || []).length : (p.themes || []).length;
  if (p.from === "courses") return n ? n + (n === 1 ? " course" : " courses") : "All my courses";
  return n ? n + (n === 1 ? " topic" : " topics") : "General words";
}

// { game, title, detail } for the hero card, or null when nothing was played on this device yet.
export function lastGame() {
  let game = null;
  try { game = localStorage.getItem(KEY); } catch { /* private mode */ }
  if (!GAMES[game]) return null;
  const p = read("va-" + game) || (game === "quiz" ? {} : null);   // a Quiz played with untouched settings saves none
  if (!p) return null;
  const parts = [];
  if (MODE[p.mode]) parts.push(MODE[p.mode]);
  if (game !== "quiz") parts.push(WHO[p.opponents] || "Bots");
  parts.push(p.opponents === "random" ? "General words" : wordsLabel(p));
  return { game, title: GAMES[game] + " again", detail: parts.join(" · ") };
}

// Starts the last game with its saved settings. Returns false if it couldn't start (the error is shown as a toast).
export async function playLast() {
  const last = lastGame();
  if (!last) { go("#/play/quiz/go/now"); return true; }
  if (last.game === "quiz") { go("#/play/quiz/go"); return true; }
  const p = read("va-" + last.game) || {};
  const opponents = p.opponents || "bots";
  const words = opponents === "random" ? null
    : { from: p.from === "courses" ? "courses" : "general", ids: (p.from === "courses" ? p.courses : p.themes) || [] };
  if (last.game === "cards") {
    if (await startGame(p.mode || "classic", opponents, words)) { go("#/play/cards/table"); return true; }
  } else if (last.game === "matching") {
    if (await startMatching(opponents, words)) { go("#/play/matching/board"); return true; }
  } else if (await startMnemonics(opponents, p.mode || "standard", words)) { go("#/play/mnemonics/go"); return true; }
  return false;
}
