// wordsource.js - where the words of a multiplayer game come from (REDESIGN 3.4b, 3.4p, 3.5d).
//   The player picks general topics or their own courses, like the Quiz (nothing ticked means all of them): in
//   Preferences for random players (matchmaking only puts players with the same pick together, REDESIGN 3P.2),
//   in the setup pages alone or against bots, and the host picks for a friends room.
//   Each player's deck puts words they haven't mastered first, then words they haven't met in a game yet.
//   General words come mostly at the player's own level (vocab.js).
//   A pick with too few unmastered words left for one game can still be played, but gives that player no coins
//   or XP (so known words can't be farmed).
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const W = require("./words");
const P = require("./players");
const V = require("./vocab");
const { UserError } = P;

const GENERAL_SOURCE = { from: "general", ids: [] };
const POOL_SIZE = 200;

// The playable words of a pick: fair definitions only, one word per spelling.
const cache = new Map();
function sourceWords(src) {
  const key = src.from + ":" + src.ids.slice().sort().join(",");
  if (!cache.has(key)) {
    const list = W.quizPool(src.from === "courses" ? { from: "courses", courses: src.ids } : { from: "general", themes: src.ids });
    const seenText = new Set();
    cache.set(key, list.filter((u) => { const t = W.WORDS.get(u).lower; if (seenText.has(t)) return false; seenText.add(t); return true; }));
  }
  return cache.get(key);
}

function themes() {
  return [...W.THEMES.entries()].filter(([, l]) => l.length >= 40).map(([name]) => name).sort();
}

// Checks a picked source: topics must exist, courses must be the player's own.
function checkSource(user, body) {
  const from = body && body.from === "courses" ? "courses" : "general";
  const ids = Array.isArray(body && body.ids) ? [...new Set(body.ids.map(String))] : [];
  if (from === "general") {
    const known = new Set(themes());
    return { from, ids: ids.filter((t) => known.has(t)) };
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

// The setup screen: topics and the player's courses, each with "mastered / total" (app-wide mastery),
// counted like the Learn page (every word of the topic or course), so the numbers match across screens.
// need: words one player needs per game, by mode, so the screen can warn about replays.
function sources(user, need) {
  const mastered = P.masteredSet(user.id);
  const count = (list) => list.reduce((n, u) => n + (mastered.has(u) ? 1 : 0), 0);
  const owned = new Set(P.unlockedIds(user.id));
  return {
    themes: themes().map((t) => { const l = [...new Set(W.THEMES.get(t))]; return { id: t, name: t, total: l.length, mastered: count(l) }; }),
    courses: W.SUBJECTS.filter((c) => owned.has(c.id)).map((c) => {
      const at = W.placement(c.id, user.major) || c;
      return { id: c.id, name: c.name, year: at.year, semester: at.semester, total: c.words.length, mastered: count(c.words) };
    }).sort((a, b) => a.year - b.year || a.semester - b.semester),
    need,
  };
}

// A player's deck: unmastered words they haven't met in a game yet, then unmastered words they have met,
// then mastered words to fill up.
function wordPool(userId, src, mix = null) {
  const words = sourceWords(src);
  const mastered = P.masteredSet(userId);
  const text = (u) => W.WORDS.get(u).lower;
  const met = new Set(P.metWords(userId).map(text));
  const tiers = [[], [], []];
  for (const u of words) tiers[mastered.has(u) ? 2 : met.has(text(u)) ? 1 : 0].push(u);
  // General words follow the player's level (see vocab.js); course words are all the player's to learn.
  // In a room of mixed levels the room's shared mix (vocab.js mixedWeights) replaces the player's own.
  const weights = src.from === "general" ? mix || V.levelWeights(userId) || V.EVEN : null;
  const out = [];
  for (const t of tiers) {
    if (out.length >= POOL_SIZE) break;
    out.push(...(weights ? V.pickByLevel(t, weights, POOL_SIZE - out.length) : W.shuffle(t).slice(0, POOL_SIZE - out.length)));
  }
  return out;
}

// Several players' decks taken in turns, so each one's best words come first.
function mergeDecks(decks) {
  const longest = Math.max(0, ...decks.map((d) => d.length));
  return [...new Set(Array.from({ length: longest }, (_, i) => decks.map((d) => d[i])).flat().filter(Boolean))];
}

// Fewer than `need` unmastered words left in the pick: a replay (no coins or XP for this player).
function isReplay(userId, src, need) {
  const mastered = P.masteredSet(userId);
  let fresh = 0;
  for (const u of sourceWords(src)) if (!mastered.has(u) && ++fresh >= need) return false;
  return true;
}

module.exports = { GENERAL_SOURCE, sourceWords, checkSource, sourceLabel, sources, wordPool, mergeDecks, isReplay };
