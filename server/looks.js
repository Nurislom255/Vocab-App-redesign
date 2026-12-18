// looks.js - levels, the Store and badges (REDESIGN 3.16b-f).
// Level: from total XP in growing steps. Look: the avatar (a color with the initial or an icon), a frame, a name
// color, a win effect and up to 3 badges shown next to the name. Some items are free; the rest are bought with coins
// (accounts only: a guest is removed after 30 days unused, so their purchases would be lost).
// Badges: earned automatically for milestones (checked when the app reloads the player), or bought in the Store.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const { one, all, run, transaction } = require("./db");
const P = require("./players");
const L = require("./lessons");
const { UserError } = P;

// ---------------------------------------------------------------------------
// Levels: level L starts at 100 × (L-1)^1.78 XP, rounded to 10 (L2 = 100, L10 ≈ 5,000, L30 ≈ 40,000)
// ---------------------------------------------------------------------------
const startOf = (level) => (level <= 1 ? 0 : Math.round((100 * Math.pow(level - 1, 1.78)) / 10) * 10);
function levelOf(xpIn) {
  const xp = Math.max(0, xpIn || 0);
  let level = 1;
  while (startOf(level + 1) <= xp) level++;
  return { level, xp, from: startOf(level), to: startOf(level + 1) };
}

// ---------------------------------------------------------------------------
// The catalog. value: a color (hex) or an icon name the app knows. price 0 = free for everyone.
// ---------------------------------------------------------------------------
const item = (kind, id, label, price, value) => ({ id: kind + ":" + id, kind, label, price, value: value ?? id });
const COLORS = [
  ["blue", "Blue", 0, "#2f6feb"], ["green", "Green", 0, "#1f9d55"], ["orange", "Orange", 0, "#e8710a"],
  ["purple", "Purple", 0, "#8250df"], ["teal", "Teal", 0, "#0e8a8a"], ["slate", "Slate", 0, "#5b6777"],
  ["red", "Red", 150, "#d1242f"], ["pink", "Pink", 150, "#d6336c"], ["indigo", "Indigo", 150, "#4c51bf"],
  ["sky", "Sky", 150, "#0b8fd0"], ["lime", "Lime", 150, "#5f9810"], ["amber", "Amber", 150, "#c77700"],
  ["brown", "Brown", 150, "#8b5e3c"], ["navy", "Navy", 150, "#1e3a8a"], ["magenta", "Magenta", 150, "#a21caf"],
  ["mint", "Mint", 150, "#0f9f74"], ["coral", "Coral", 150, "#e0574f"], ["graphite", "Graphite", 150, "#2d333b"],
].map(([id, label, price, hex]) => item("color", id, label, price, hex));
const ICONS = [
  ["book", "Book"], ["atom", "Atom"], ["cog", "Gear"], ["flask", "Flask"], ["cpu", "Chip"], ["ruler", "Ruler"],
  ["calculator", "Calculator"], ["brain", "Brain"], ["bulb", "Light bulb"], ["code", "Code"],
].map(([id, label]) => item("icon", id, label, 0)).concat([
  ["dna", "DNA"], ["heart-pulse", "Heartbeat"], ["microscope", "Microscope"], ["rocket", "Rocket"], ["zap", "Lightning"],
  ["magnet", "Magnet"], ["globe", "Globe"], ["leaf", "Leaf"], ["mountain", "Mountain"], ["music", "Music"],
  ["palette", "Palette"], ["puzzle", "Puzzle"], ["star", "Star"], ["sun", "Sun"], ["moon", "Moon"], ["coffee", "Coffee"],
  ["bot", "Robot"], ["wrench", "Wrench"], ["telescope", "Telescope"], ["feather", "Feather"],
].map(([id, label]) => item("icon", id, label, 200)));
const FRAMES = [["silver", "Silver ring", 400], ["dashed", "Dashed ring", 500], ["gold", "Gold ring", 600], ["double", "Double gold", 800]]
  .map(([id, label, price]) => item("frame", id, label, price));
const NAMES = [
  ["red", "Red", "#e5484d"], ["orange", "Orange", "#f07a1a"], ["gold", "Gold", "#d4a514"], ["green", "Green", "#2fa864"],
  ["teal", "Teal", "#12a5a5"], ["blue", "Blue", "#3b82f6"], ["purple", "Purple", "#9b6cf0"], ["pink", "Pink", "#e5559a"],
].map(([id, label, hex]) => item("name", id, label, 300, hex));
// Memes (2,000): "glow" was Trophy glow, kept as the id so anyone who bought it has the raccoon now.
const EFFECTS = [["confetti", "Confetti", 0], ["fireworks", "Fireworks", 500], ["coins", "Coin rain", 500],
  ["glow", "Hehehe raccoon", 2000], ["cat", "Smug cat", 2000]]
  .map(([id, label, price]) => item("effect", id, label, price));

// Name effects (drawn in NameTag.svelte): flames behind the name, a bold outlined "gamer tag", or a glitch.
const NFX = [["fire", "Fire", 1000], ["gamer", "Gamer tag", 1000], ["glitch", "Glitch", 1000]]
  .map(([id, label, price]) => item("nfx", id, label, price));

// Badges: milestones (earned) and Store badges (bought, 1,000 coins). icon: an app icon name.
// tier: how hard it is, which sets its look (1 plain, 2 bronze, 3 gold); Store badges are gold.
const TIER = { "streak-30": 2, "streak-100": 3, "games-50": 2, "games-250": 3, "win-people": 2, "lessons-10": 2,
  "lessons-50": 3, "course-1": 2, "courses-5": 3, "words-250": 2, "words-1000": 3, "level-25": 2, "level-50": 3 };
const MILESTONES = [
  ["streak-7", "7-day streak", "flame", (s) => s.streak >= 7], ["streak-30", "30-day streak", "flame", (s) => s.streak >= 30],
  ["streak-100", "100-day streak", "flame", (s) => s.streak >= 100],
  ["games-10", "10 games", "play", (s) => s.games >= 10], ["games-50", "50 games", "play", (s) => s.games >= 50],
  ["games-250", "250 games", "play", (s) => s.games >= 250],
  ["win-people", "Beat real players", "trophy", (s) => s.wins > 0],
  ["lesson-1", "First lesson", "book", (s) => s.lessons >= 1], ["lessons-10", "10 lessons", "book", (s) => s.lessons >= 10],
  ["lessons-50", "50 lessons", "book", (s) => s.lessons >= 50],
  ["course-1", "Course finished", "cap", (s) => s.courses >= 1], ["courses-5", "5 courses finished", "cap", (s) => s.courses >= 5],
  ["words-50", "50 words mastered", "brain", (s) => s.mastered >= 50], ["words-250", "250 words mastered", "brain", (s) => s.mastered >= 250],
  ["words-1000", "1,000 words mastered", "brain", (s) => s.mastered >= 1000],
  ["level-10", "Level 10", "star", (s) => s.level >= 10], ["level-25", "Level 25", "star", (s) => s.level >= 25],
  ["level-50", "Level 50", "star", (s) => s.level >= 50],
].map(([id, label, icon, test]) => ({ id, label, icon, test, price: 0, tier: TIER[id] || 1 }));
const STORE_BADGES = [["patron", "Patron", "heart"], ["scholar", "Scholar", "library"], ["collector", "Collector", "gem"], ["night-owl", "Night owl", "moon"]]
  .map(([id, label, icon]) => ({ id, label, icon, price: 1000, tier: 3 }));
const BADGES = new Map([...MILESTONES, ...STORE_BADGES].map((b) => [b.id, b]));

const ITEMS = [...COLORS, ...ICONS, ...FRAMES, ...NAMES, ...NFX, ...EFFECTS,
  ...STORE_BADGES.map((b) => ({ id: "badge:" + b.id, kind: "badge", label: b.label, price: b.price, value: b.icon }))];
const BY_ID = new Map(ITEMS.map((i) => [i.id, i]));
const FREE_COLORS = COLORS.filter((c) => !c.price);
const MAX_SHOWN_BADGES = 3;

// ---------------------------------------------------------------------------
// A player's look, as everyone sees it
// ---------------------------------------------------------------------------
function rawLook(u) { try { return JSON.parse(u.look || "{}") || {}; } catch { return {}; } }
// Unset or unknown choices fall back to defaults: a free color picked from the player's id, the initial, confetti.
function lookOf(u) {
  const r = rawLook(u);
  const pick = (kind, id) => (id && BY_ID.get(kind + ":" + id)) || null;
  const color = pick("color", r.color) || FREE_COLORS[u.id % FREE_COLORS.length];
  const icon = pick("icon", r.icon), frame = pick("frame", r.frame), name = pick("name", r.name), nfx = pick("nfx", r.nfx);
  const effect = pick("effect", r.effect) || BY_ID.get("effect:confetti");
  const badges = (Array.isArray(r.badges) ? r.badges : []).filter((id) => BADGES.has(id)).slice(0, MAX_SHOWN_BADGES)
    .map((id) => ({ id, label: BADGES.get(id).label, icon: BADGES.get(id).icon, tier: BADGES.get(id).tier }));
  return {
    color: color.value, icon: icon ? icon.value : null, frame: frame ? frame.value : null,
    name: name ? name.value : null, nfx: nfx ? nfx.value : null, effect: effect.value, badges, level: levelOf(u.total_xp).level,
  };
}
// Looks for many players at once (Ranks, game rooms): id -> look.
function looksFor(ids) {
  const list = [...new Set(ids.filter((id) => Number.isInteger(id) && id > 0))];
  if (!list.length) return new Map();
  const rows = all(`SELECT id, look, total_xp FROM users WHERE id IN (${list.map(() => "?").join(",")})`, ...list);
  return new Map(rows.map((r) => [r.id, lookOf(r)]));
}

// A bot's look: a free color and a level near the humans' it plays with, so it doesn't stand out.
function botLook(levels) {
  const avg = levels.length ? levels.reduce((a, b) => a + b, 0) / levels.length : 3;
  const level = Math.max(1, Math.round(avg + (Math.random() * 6 - 3)));
  const color = FREE_COLORS[Math.floor(Math.random() * FREE_COLORS.length)].value;
  return { color, icon: null, frame: null, name: null, nfx: null, effect: "confetti", badges: [], level };
}

// ---------------------------------------------------------------------------
// Badges
// ---------------------------------------------------------------------------
// Badges the player has now (a badge the admin page took away is not among them).
function earnedIds(userId) { return new Set(all("SELECT badge_id FROM badges WHERE user_id = ? AND taken_at IS NULL", userId).map((r) => r.badge_id)); }

// Gives any milestone badges the player has reached and doesn't have yet. Returns the new ones (for a toast).
function checkBadges(u) {
  if (!u) return [];
  // Taken badges count as had, so a milestone the admin page took doesn't come back by itself.
  const have = new Set(all("SELECT badge_id FROM badges WHERE user_id = ?", u.id).map((r) => r.badge_id));
  const todo = MILESTONES.filter((b) => !have.has(b.id));
  if (!todo.length) return [];
  const counts = L.countByCourse(u.major), passed = L.passedByCourse(u.id, u.major);
  const stats = {
    streak: P.currentStreak(u), games: u.games_played, level: levelOf(u.total_xp).level,
    wins: one("SELECT COUNT(*) AS n FROM games WHERE user_id = ? AND opponents = 'people' AND place = 1", u.id).n,
    lessons: Object.values(passed).reduce((a, b) => a + b, 0),
    courses: Object.keys(passed).filter((c) => counts[c] && passed[c] >= counts[c]).length,
    mastered: one("SELECT COUNT(*) AS n FROM word_stats WHERE user_id = ? AND mastered = 1", u.id).n,
  };
  const now = Date.now();
  const fresh = todo.filter((b) => b.test(stats));
  for (const b of fresh) run("INSERT OR IGNORE INTO badges (user_id, badge_id, at) VALUES (?, ?, ?)", u.id, b.id, now);
  return fresh.map((b) => ({ id: b.id, label: b.label, icon: b.icon }));
}

// ---------------------------------------------------------------------------
// The Store
// ---------------------------------------------------------------------------
function ownedIds(userId) { return new Set(all("SELECT item_id FROM owned_items WHERE user_id = ?", userId).map((r) => r.item_id)); }

function store(u) {
  const owned = ownedIds(u.id), earned = all("SELECT badge_id, at FROM badges WHERE user_id = ? AND taken_at IS NULL", u.id);
  const r = rawLook(u), look = lookOf(u);
  const using = {
    color: "color:" + (BY_ID.has("color:" + r.color) ? r.color : FREE_COLORS[u.id % FREE_COLORS.length].id.slice(6)),
    icon: r.icon && BY_ID.has("icon:" + r.icon) ? "icon:" + r.icon : null,
    frame: r.frame && BY_ID.has("frame:" + r.frame) ? "frame:" + r.frame : null,
    name: r.name && BY_ID.has("name:" + r.name) ? "name:" + r.name : null,
    nfx: r.nfx && BY_ID.has("nfx:" + r.nfx) ? "nfx:" + r.nfx : null,
    effect: "effect:" + (BY_ID.has("effect:" + r.effect) ? r.effect : "confetti"),
  };
  const haveBadge = new Set(earned.map((b) => b.badge_id));
  return {
    coins: u.coins, guest: !!u.is_guest, look, using,
    items: ITEMS.map((i) => ({ ...i, owned: !i.price || owned.has(i.id) || (i.kind === "badge" && haveBadge.has(i.id.slice(6))) })),
    badges: [...MILESTONES, ...STORE_BADGES].map((b) => ({
      id: b.id, label: b.label, icon: b.icon, tier: b.tier, store: !!b.price,
      earnedAt: earned.find((e) => e.badge_id === b.id)?.at ?? null,
      shown: look.badges.some((s) => s.id === b.id),
    })),
  };
}

function buy(u, id) {
  const i = BY_ID.get(String(id || ""));
  if (!i || !i.price) throw new UserError("That item isn't for sale.");
  if (u.is_guest) throw new UserError("Create an account to buy items. A guest unused for 30 days is removed with everything it owns.");
  transaction(() => {
    const fresh = P.getUser(u.id);
    if (i.kind === "badge" ? earnedIds(u.id).has(i.id.slice(6)) : ownedIds(u.id).has(i.id)) throw new UserError("You already have this.");
    if (fresh.coins < i.price) throw new UserError(`You need ${i.price - fresh.coins} more coins for this.`);
    run("UPDATE users SET coins = coins - ? WHERE id = ?", i.price, u.id);
    grant(u.id, i.id, i.price);
  });
  return store(P.getUser(u.id));
}

// Use an item (id), or take one off (kind with id null: back to the initial, no frame, normal name color).
// badges: the list of up to 3 badge ids to show next to the name.
function use(u, body) {
  const r = rawLook(u);
  if (Array.isArray(body.badges)) {
    const have = earnedIds(u.id);
    const ids = [...new Set(body.badges.map(String))].filter((b) => have.has(b));
    if (ids.length > MAX_SHOWN_BADGES) throw new UserError(`You can show up to ${MAX_SHOWN_BADGES} badges.`);
    r.badges = ids;
  } else {
    const kind = String(body.kind || "");
    if (!["color", "icon", "frame", "name", "nfx", "effect"].includes(kind)) throw new UserError("Choose something to use.");
    if (body.id == null) {
      if (kind === "color" || kind === "effect") throw new UserError("Pick one to use instead.");
      delete r[kind];
    } else {
      const i = BY_ID.get(String(body.id));
      if (!i || i.kind !== kind) throw new UserError("That item doesn't exist.");
      if (i.price && !ownedIds(u.id).has(i.id)) throw new UserError("Buy this first.");
      r[kind] = i.id.slice(kind.length + 1);
    }
  }
  run("UPDATE users SET look = ? WHERE id = ?", JSON.stringify(r), u.id);
  return store(P.getUser(u.id));
}

// Gives an item or a Store badge; paid: the coins paid for it (0 when the admin page gives it).
function grant(userId, itemId, paid) {
  const now = Date.now();
  if (itemId.startsWith("badge:")) {
    run(`INSERT INTO badges (user_id, badge_id, at, paid) VALUES (?, ?, ?, ?)
         ON CONFLICT(user_id, badge_id) DO UPDATE SET at = excluded.at, paid = excluded.paid, taken_at = NULL`, userId, itemId.slice(6), now, paid);
  } else run("INSERT INTO owned_items (user_id, item_id, at, paid) VALUES (?, ?, ?, ?)", userId, itemId, now, paid);
}

// ---------------------------------------------------------------------------
// The admin page: see, give and take items and badges, reset the look (server/admin.js)
// ---------------------------------------------------------------------------
function adminView(u) {
  const items = new Map(all("SELECT item_id, at, paid FROM owned_items WHERE user_id = ?", u.id).map((r) => [r.item_id, r]));
  const badges = new Map(all("SELECT badge_id, at, paid, taken_at FROM badges WHERE user_id = ?", u.id).map((r) => [r.badge_id, r]));
  const r = rawLook(u);
  return {
    level: levelOf(u.total_xp), look: lookOf(u), coins: one("SELECT coins FROM users WHERE id = ?", u.id).coins,
    items: ITEMS.filter((i) => i.price && i.kind !== "badge").map((i) => {
      const o = items.get(i.id);
      return { id: i.id, kind: i.kind, label: i.label, price: i.price, owned: !!o, paid: o ? o.paid : 0, at: o ? o.at : null,
        inUse: r[i.kind] === i.id.slice(i.kind.length + 1) };
    }),
    badges: [...MILESTONES, ...STORE_BADGES].map((b) => {
      const o = badges.get(b.id);
      return { id: b.id, label: b.label, store: !!b.price, price: b.price, has: !!o && !o.taken_at, taken: !!o?.taken_at,
        paid: o ? o.paid : 0, at: o ? o.at : null, shown: (r.badges || []).includes(b.id) };
    }),
  };
}

function badgeOrItem(id) {
  const key = String(id || "");
  if (BADGES.has(key)) return { badge: BADGES.get(key) };
  const i = BY_ID.get(key);
  if (!i || !i.price || i.kind === "badge") throw new UserError("Unknown item.");
  return { item: i };
}

// owned: give (true) or take (false). refund: when taking, return the coins they paid (nothing if it was given).
function adminSet(u, id, owned, refund) {
  const { badge, item } = badgeOrItem(id);
  const r = rawLook(u);
  let paid = 0, label;
  if (item) {
    label = item.label + (item.kind === "name" ? " name color" : item.kind === "nfx" ? " name effect" : item.kind === "color" ? " avatar color" : item.kind === "icon" ? " avatar icon" : "");
    const has = one("SELECT paid FROM owned_items WHERE user_id = ? AND item_id = ?", u.id, item.id);
    if (owned && has) throw new UserError("They already have " + item.label + ".");
    if (!owned && !has) throw new UserError("They don't have " + item.label + ".");
    transaction(() => {
      if (owned) grant(u.id, item.id, 0);
      else {
        paid = has.paid;
        run("DELETE FROM owned_items WHERE user_id = ? AND item_id = ?", u.id, item.id);
        if (r[item.kind] === item.id.slice(item.kind.length + 1)) { delete r[item.kind]; run("UPDATE users SET look = ? WHERE id = ?", JSON.stringify(r), u.id); }
      }
    });
  } else {
    label = "“" + badge.label + "” badge";
    const has = one("SELECT paid, taken_at FROM badges WHERE user_id = ? AND badge_id = ?", u.id, badge.id);
    const hasNow = has && !has.taken_at;
    if (owned && hasNow) throw new UserError("They already have the " + badge.label + " badge.");
    if (!owned && !hasNow) throw new UserError("They don't have the " + badge.label + " badge.");
    transaction(() => {
      if (owned) grant(u.id, "badge:" + badge.id, 0);
      else {
        paid = has.paid;
        run("UPDATE badges SET taken_at = ? WHERE user_id = ? AND badge_id = ?", Date.now(), u.id, badge.id);
        if ((r.badges || []).includes(badge.id)) { r.badges = r.badges.filter((b) => b !== badge.id); run("UPDATE users SET look = ? WHERE id = ?", JSON.stringify(r), u.id); }
      }
    });
  }
  const back = !owned && refund && paid > 0 ? paid : 0;
  if (back) run("UPDATE users SET coins = coins + ? WHERE id = ?", back, u.id);
  return {
    log: (owned ? "gave " : "took ") + label + (back ? " · refunded " + back + " coins" : ""),
    text: owned ? "The administrators gave you the " + label + "."
      : "The administrators removed the " + label + " from your account" + (back ? " and gave back the " + back + " coins you paid" : "") + ".",
  };
}

// Back to the defaults: their color picked from the id, the initial, no frame, normal name color, confetti, no badges shown.
// What they own stays theirs.
function adminResetLook(u) {
  run("UPDATE users SET look = NULL WHERE id = ?", u.id);
  return { log: "reset look", text: "The administrators reset how your profile looks. Your items are still yours: choose them again in the Store." };
}

module.exports = { adminView, adminSet, adminResetLook, levelOf, lookOf, looksFor, botLook, checkBadges, store, buy, use, BADGES, ITEMS };
