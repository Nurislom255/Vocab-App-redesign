// playPrefs.svelte.js - what Play uses for each multiplayer game (REDESIGN 3P.1, 3P.2, 3P.10): the game type,
// whether bots may take empty seats (on for a new player) and the words (general topics or the player's courses,
// nothing ticked = all; general words for a new player), changed in the game's Preferences sheet and remembered
// on this device. Matchmaking only puts players who picked the same words together.
// Stored in the same keys as the setup pages (va-cards, va-matching, va-mnemonics), so both always agree.
// Drafted with help from Claude (AI); reviewed and modified by the team.

const read = (key) => { try { return JSON.parse(localStorage.getItem(key) || "{}"); } catch { return {}; } };
const KEYS = { cards: "va-cards", matching: "va-matching", mnemonics: "va-mnemonics" };

// Game types, first = the default for a new player (3P.10).
export const MODES = {
  cards: [
    { id: "classic", name: "Classic", text: "Take turns throwing word cards at each other. 3 rounds.", meta: "About 10 min" },
    { id: "blitz", name: "Blitz", text: "Everyone answers the same 4 words at once. Fastest right answer wins most.", meta: "Under a minute" },
  ],
  mnemonics: [
    { id: "standard", name: "Standard", text: "10 words, 45 s to study, 4 choices. Mostly A2 to C1.", meta: "About 3 min" },
    { id: "advanced", name: "Advanced", text: "13 words, 60 s to study, 5 choices. Mostly B1 to C1, more C2.", meta: "About 4 min" },
  ],
  matching: [],
};

function load(game) {
  const s = read(KEYS[game]);
  const modes = MODES[game];
  return {
    mode: modes.length ? (modes.some((m) => m.id === s.mode) ? s.mode : modes[0].id) : null, bots: s.bots !== false,
    from: s.from === "courses" ? "courses" : "general",
    themes: Array.isArray(s.themes) ? s.themes : [], courses: Array.isArray(s.courses) ? s.courses : [],
  };
}

export const playPrefs = $state({ cards: load("cards"), matching: load("matching"), mnemonics: load("mnemonics") });

// The setup pages (rooms and practice) also save the game type: Play reads it again when it opens.
export function reloadPrefs() { for (const g of Object.keys(KEYS)) playPrefs[g] = load(g); }

function save(game, change) {
  Object.assign(playPrefs[game], change);
  try { localStorage.setItem(KEYS[game], JSON.stringify({ ...read(KEYS[game]), ...change })); } catch { /* private mode */ }
}
export const setMode = (game, mode) => save(game, { mode });
export const setBots = (game, bots) => save(game, { bots });
export const setWords = (game, choice) => save(game, { from: choice.from, themes: [...choice.themes], courses: [...choice.courses] });

// The word pick as the server takes it: { from, ids }.
export function wordsOf(game) {
  const p = playPrefs[game];
  return { from: p.from, ids: p.from === "courses" ? p.courses : p.themes };
}
// A short name for the pick, or "" for all general words (the default, so Play's summary leaves it out).
// courseName turns a course id into its name.
export function wordsLabel(game, courseName = () => null) {
  const p = playPrefs[game];
  if (p.from === "courses") return p.courses.length === 1 ? courseName(p.courses[0]) || "1 course" : p.courses.length ? p.courses.length + " courses" : "All my courses";
  return p.themes.length === 1 ? p.themes[0] : p.themes.length ? p.themes.length + " topics" : "";
}

// The setup pages save their own choices under the same key: this keeps what they don't know about.
export function saveSetup(game, values) {
  try { localStorage.setItem(KEYS[game], JSON.stringify({ ...read(KEYS[game]), ...values })); } catch { /* private mode */ }
}

export const modeName = (game) => (MODES[game].find((m) => m.id === playPrefs[game].mode) || {}).name || "";
