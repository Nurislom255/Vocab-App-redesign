// winEffect.svelte.js - starts the player's win effect (components/WinEffect.svelte, mounted once in App).
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { session } from "./app.svelte.js";

export const win = $state({ run: 0, effect: "confetti" });

// effect: which one to play; by default the one the player chose in the Store.
export function playWin(effect) {
  win.effect = effect || session.user?.look?.effect || "confetti";
  win.run++;
}
