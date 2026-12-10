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

// One line for the Quiz's settings ("General words · Hard · nouns"). courseName turns a course id into its name.
export function quizSummary(courseName = () => null) {
  const general = quizPrefs.from !== "courses";
  const picked = general ? quizPrefs.themes : quizPrefs.courses;
  const parts = [];
  if (picked.length === 1) parts.push(general ? picked[0] : courseName(picked[0]) || "1 course");
  else if (picked.length) parts.push(picked.length + (general ? " topics" : " courses"));
  else parts.push(general ? "General words" : "All your courses");
  if (quizPrefs.difficulty) parts.push(quizPrefs.difficulty[0].toUpperCase() + quizPrefs.difficulty.slice(1));
  if (quizPrefs.pos.length) parts.push(quizPrefs.pos.map((p) => p + "s").join(", "));
  return parts.join(" · ");
}

// Where the Quiz was opened from, so its back link and "leave" return there (a course page, or Play).
export const quizOrigin = $state({ hash: "#/play", label: "Play" });
export function quizFrom(hash = "#/play", label = "Play") { quizOrigin.hash = hash; quizOrigin.label = label; }
