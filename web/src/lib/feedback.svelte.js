// feedback.svelte.js - the Feedback sheet's state: open it from anywhere (the corner button on every page, the button
// in every game's top bar) with what the player was doing, and send a bug report or suggestion to the admin page.
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { api, route } from "./app.svelte.js";

export const TELEGRAM = { handle: "@nurislom255", url: "https://t.me/nurislom255" };

export const feedbackUI = $state({ open: false, game: "", detail: "" });

// game: the game or test's name; detail: where in it ("Question 4 of 10: tensile"). Both optional.
export function openFeedback(game = "", detail = "") {
  feedbackUI.game = game;
  feedbackUI.detail = detail;
  feedbackUI.open = true;
}
export function closeFeedback() { feedbackUI.open = false; }

const PAGES = { "": "Home", play: "Play", learn: "Learn", ranks: "Ranks", settings: "Settings", profile: "Profile", saved: "Saved words" };
function where() {
  const name = PAGES[route.name] ?? route.name;
  return [name, ...route.args.filter(Boolean)].join(" / ") || "Home";
}

export async function sendFeedback(kind, text) {
  const context = { where: where(), game: feedbackUI.game, detail: feedbackUI.detail, screen: innerWidth + "×" + innerHeight };
  await api("/api/feedback", { kind, text, context });
}
