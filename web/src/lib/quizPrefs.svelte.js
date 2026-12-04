// quizPrefs.svelte.js - the last Quiz settings, remembered on this device.
//   from: "general" or "courses"; themes / courses: ticked ids (none = all); pos: ticked parts of speech (none = all).
// Drafted with help from Claude (AI); reviewed and modified by the team.
const DEFAULTS = { from: "general", themes: [], courses: [], difficulty: null, pos: [] };
let saved = {};
try { saved = JSON.parse(localStorage.getItem("va-quiz") || "{}"); } catch { /* ignore */ }
// Keep only today's keys with the right shapes (older versions stored other settings).
const clean = {};
if (saved.from === "courses" || saved.from === "general") clean.from = saved.from;
for (const k of ["themes", "courses", "pos"]) if (Array.isArray(saved[k])) clean[k] = saved[k];
if (typeof saved.difficulty === "string") clean.difficulty = saved.difficulty;

export const quizPrefs = $state({ ...DEFAULTS, ...clean });
export const quizDefaults = () => ({ ...DEFAULTS });
export function saveQuizPrefs() {
  try { localStorage.setItem("va-quiz", JSON.stringify(quizPrefs)); } catch { /* private mode */ }
}
