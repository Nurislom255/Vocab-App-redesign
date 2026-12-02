// home.js - welcome, Spotlight search bar, dashboard with feedback, leaderboard preview,
// Play and Learn, and a strip of libraries.
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { state, api, el, icon, coinChip, timeAgo, MODE_NAMES, plural } from "../core.js";
import { open as openSpotlight } from "../spotlight.js";

function greeting() {
  const h = new Date().getHours();
  return h < 5 ? "Good night" : h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

function ring(done, goal) {
  const pct = Math.min(1, goal ? done / goal : 0);
  const r = 34, c = 2 * Math.PI * r;
  return el("div", { class: "ring", role: "img", "aria-label": done + " of " + goal + " words today", html:
    `<svg viewBox="0 0 80 80" width="88" height="88"><circle cx="40" cy="40" r="${r}" class="ring-bg"/>` +
    `<circle cx="40" cy="40" r="${r}" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct)}" transform="rotate(-90 40 40)"/></svg>` +
    `<span class="ring-num">${done}<small>/${goal}</small></span>` });
}

const bar = (pct, cls = "") => el("div", { class: "bar " + cls }, el("i", { style: { width: Math.max(2, Math.min(100, pct)) + "%" } }));

export async function homeView(main) {
  const [d, board] = await Promise.all([api("/api/dashboard"), api("/api/leaderboard?tab=weekly")]);
  const u = d.user;
  state.user = { ...state.user, ...u };
  const need = Math.max(0, u.nextPrice - u.coins);
  const goalLeft = Math.max(0, u.dailyGoal - u.todayCount);

  // ---- Feedback lines, chosen from the player's data ----
  const streakLine = u.streak === 0 ? "Answer a word today to start a streak."
    : goalLeft === 0 ? "Daily goal done. Your streak is safe for today."
    : u.todayCount === 0 ? "Answer a word today to keep your " + u.streak + "-day streak."
    : goalLeft + " more " + (goalLeft === 1 ? "word" : "words") + " to reach today's goal.";
  const weakest = d.weakest[0];
  const weakLine = weakest
    ? weakest.name + " is your weakest library: " + weakest.accuracy + "% right. A practice quiz there would help most."
    : d.totals.seen ? "Answer at least 5 words in a library to see how you're doing in it." : "Play or learn a few words and your weak spots will show up here.";

  const cards = el("section", { class: "dash" },
    // Streak + daily goal
    el("article", { class: "panel" },
      el("header", { class: "panel-head" }, el("h2", null, "Today"), el("span", { class: "streak" + (u.streak ? " on" : "") }, icon("flame", 16), plural(u.streak, "day"))),
      el("div", { class: "today" }, ring(u.todayCount, u.dailyGoal),
        el("div", null, el("p", { class: "big-line" }, u.streak ? u.streak + "-day streak" : "No streak yet"), el("p", { class: "muted" }, streakLine))),
      d.dueNow ? el("a", { class: "btn small", href: weakest ? "#/cards/" + weakest.id : "#/learn" }, plural(d.dueNow, "word") + " due for review") : null),
    // Progress + next unlock
    el("article", { class: "panel" },
      el("header", { class: "panel-head" }, el("h2", null, "Progress")),
      el("div", { class: "stats" },
        el("div", null, el("b", null, String(d.totals.mastered)), el("span", null, "mastered")),
        el("div", null, el("b", null, d.totals.accuracy === null ? "–" : d.totals.accuracy + "%"), el("span", null, "accuracy")),
        el("div", null, el("b", null, d.libraries.owned + "/" + d.libraries.total), el("span", null, "libraries"))),
      el("div", { class: "unlock" },
        el("div", { class: "unlock-top" }, el("span", null, "Next library"), coinChip(u.coins + " / " + u.nextPrice)),
        bar((100 * u.coins) / u.nextPrice, "gold"),
        el("p", { class: "muted small" }, need ? need + " more coins until you can unlock a new library." : "You can unlock a new library now.",
          " ", need ? null : el("a", { href: "#/library" }, "Choose one")))),
    // Weakest subjects and words
    el("article", { class: "panel wide-2" },
      el("header", { class: "panel-head" }, el("h2", null, "Where to focus")),
      el("p", { class: "muted" }, weakLine),
      d.weakest.length ? el("ul", { class: "acc-list" }, d.weakest.map((s) => el("li", null,
        el("span", { class: "acc-name" }, s.name), bar(s.accuracy, s.accuracy < 60 ? "bad" : s.accuracy < 80 ? "mid" : "good"),
        el("span", { class: "acc-num" }, s.accuracy + "%")))) : null,
      d.weakWords.length ? el("div", { class: "weak-words" }, el("span", { class: "muted small" }, "Words you miss most:"),
        d.weakWords.map((w) => el("button", { class: "chip", onclick: () => openSpotlight(w.word) }, w.word, el("small", null, "×" + w.wrong)))) : null,
      weakest ? el("div", { class: "row gap" },
        el("a", { class: "btn small primary", href: "#/quiz/" + weakest.id }, "Practice " + weakest.name),
        el("a", { class: "btn small", href: "#/cards/" + weakest.id }, "Review with flashcards")) : null),
    // Recent games + rank
    el("article", { class: "panel" },
      el("header", { class: "panel-head" }, el("h2", null, "Recent games"),
        d.weeklyRank ? el("span", { class: "rank-pill" }, "#" + d.weeklyRank + " this week") : null),
      d.recent.length ? el("ul", { class: "recent" }, d.recent.map((g) => el("li", null,
        el("span", { class: "rg-mode" }, MODE_NAMES[g.mode] || g.mode, el("small", null, g.opponents === "people" ? " · vs people" : g.opponents === "bots" ? " · vs bots" : "")),
        el("span", { class: "rg-place" }, g.place && g.players > 1 ? ordinal(g.place) : g.score + " right"),
        el("span", { class: "rg-coins" }, "+" + g.coins),
        el("span", { class: "muted small" }, timeAgo(g.played_at)))))
        : el("p", { class: "muted" }, "No games yet. Your results will show up here."),
      el("p", { class: "muted small" }, u.guest ? "Guests don't appear on the leaderboard. " : d.weeklyXP + " XP this week. ",
        u.guest ? el("a", { href: "#/account" }, "Create an account") : null)),
    // Leaderboard preview
    el("article", { class: "panel" },
      el("header", { class: "panel-head" }, el("h2", null, "Leaderboard"), el("a", { href: "#/leaderboard", class: "small" }, "See all")),
      board.rows.length ? el("ol", { class: "mini-board" }, board.rows.slice(0, 5).map((r) => el("li", { class: r.me ? "me" : "" },
        el("span", { class: "mb-rank" }, String(r.rank)), el("span", { class: "mb-name" }, r.name), el("span", { class: "mb-val" }, r.value + " XP"))))
        : el("p", { class: "muted" }, "Nobody has earned XP this week yet. Play a game to take first place.")));

  const tiles = el("section", { class: "tiles" },
    el("a", { class: "tile play", href: "#/play" },
      el("div", { class: "tile-icon" }, icon("cards", 26)),
      el("h2", null, "Play games"), el("p", null, "Quiz race, card challenge and matching. Against bots, random players or friends."),
      el("span", { class: "tile-go" }, "Play", icon("arrow", 16))),
    el("a", { class: "tile learn", href: "#/learn" },
      el("div", { class: "tile-icon" }, icon("book", 26)),
      el("h2", null, "Learn subjects"), el("p", null, "Flashcards that bring back the words you miss, and a practice quiz for each library."),
      el("span", { class: "tile-go" }, "Learn", icon("arrow", 16))));

  const lib = await api("/api/library");
  const strip = el("section", { class: "panel" },
    el("header", { class: "panel-head" }, el("h2", null, "Browse library"), el("a", { href: "#/library", class: "small" }, "All 15 libraries")),
    el("div", { class: "lib-strip" }, lib.subjects.map((s) => el("a", { class: "lib-mini" + (s.unlocked ? "" : " locked"), href: s.unlocked ? "#/cards/" + s.id : "#/library" },
      el("span", { class: "lm-name" }, s.name),
      s.unlocked ? el("span", { class: "muted small" }, s.mastered + "/" + s.words + " mastered") : el("span", { class: "lm-price" }, icon("lock", 13), lib.price + " coins")))));

  main.replaceChildren(el("div", { class: "page home" },
    el("section", { class: "hello" },
      el("h1", null, greeting() + ", " + u.name),
      el("p", { class: "lead" }, u.todayCount ? "You've answered " + plural(u.todayCount, "word") + " today." : "What do you want to learn today?"),
      el("button", { class: "hero-search", onclick: () => openSpotlight() }, icon("search", 20), el("span", null, "Search any word…"),
        el("kbd", null, navigator.platform.includes("Mac") ? "⌘K" : "Ctrl K"))),
    cards, tiles, strip));
}

function ordinal(n) {
  return n + (n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th");
}
