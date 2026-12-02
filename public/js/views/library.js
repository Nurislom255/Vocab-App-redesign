// library.js - all 15 course libraries: unlocked ones, locked ones and their price in coins.
// Also the first-visit picker for the 2 free first-year libraries.
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { state, api, attempt, el, icon, coinChip, toast, refreshUser } from "../core.js";

const groupName = (y, s) => "Year " + y + ", semester " + s;

export async function libraryView(main) {
  const lib = await api("/api/library");
  const groups = new Map();
  for (const s of lib.subjects) {
    const key = groupName(s.year, s.semester);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(s);
  }
  const owned = lib.subjects.filter((s) => s.unlocked).length;
  main.replaceChildren(el("div", { class: "page" },
    el("header", { class: "page-head" },
      el("div", null, el("h1", null, "Library"),
        el("p", { class: "lead" }, owned + " of " + lib.subjects.length + " libraries unlocked. Each new library costs " + lib.price + " coins; the price rises by 50 after every unlock.")),
      el("div", { class: "wallet" }, coinChip(lib.coins), el("span", { class: "muted small" }, "your coins"))),
    [...groups].map(([name, list]) => el("section", { class: "lib-group" },
      el("h2", { class: "group-title" }, name),
      el("div", { class: "lib-grid" }, list.map((s) => libCard(s, lib, main)))))));
}

function libCard(s, lib, main) {
  const pct = Math.round((100 * s.mastered) / s.words);
  if (s.unlocked) {
    return el("article", { class: "lib-card" },
      el("div", { class: "lc-top" }, el("h3", null, s.name), el("span", { class: "badge ok" }, icon("unlock", 13), "Unlocked")),
      el("p", { class: "muted small" }, s.words + " words" + (s.elective ? " · elective" : "")),
      el("div", { class: "bar good" }, el("i", { style: { width: Math.max(2, pct) + "%" } })),
      el("p", { class: "muted small" }, s.mastered + " mastered"),
      el("div", { class: "row gap" },
        el("a", { class: "btn small", href: "#/cards/" + s.id }, "Flashcards"),
        el("a", { class: "btn small", href: "#/quiz/" + s.id }, "Practice quiz")));
  }
  const short = lib.price - lib.coins;
  return el("article", { class: "lib-card locked" },
    el("div", { class: "lc-top" }, el("h3", null, s.name), el("span", { class: "badge" }, icon("lock", 13), "Locked")),
    el("p", { class: "muted small" }, s.words + " words" + (s.elective ? " · elective" : "")),
    el("div", { class: "lc-price" }, coinChip(lib.price)),
    el("button", { class: "btn small" + (short > 0 ? "" : " primary"), disabled: short > 0, onclick: async () => {
      const r = await attempt("/api/unlock", { subject: s.id });
      if (!r) return;
      state.user = r.user;
      await refreshUser();
      toast("Unlocked " + s.name + "!");
      libraryView(main);
    } }, short > 0 ? "Need " + short + " more coins" : "Unlock for " + lib.price));
}

// First visit: pick 1 or 2 free first-year libraries.
export async function starterPicker(main, done) {
  const lib = await api("/api/library");
  const picked = new Set();
  const firstYear = lib.subjects.filter((s) => s.year === 1);
  const start = el("button", { class: "btn primary", disabled: true, onclick: async () => {
    const r = await attempt("/api/starter", { subjects: [...picked] });
    if (r) { toast("Your libraries are ready."); done(); }
  } }, "Start learning");
  const grid = el("div", { class: "lib-grid" });
  function draw() {
    grid.replaceChildren(...firstYear.map((s) => el("button", {
      class: "lib-card pick" + (picked.has(s.id) ? " picked" : ""), "aria-pressed": String(picked.has(s.id)),
      onclick: () => {
        if (picked.has(s.id)) picked.delete(s.id);
        else if (picked.size < lib.starterPicks) picked.add(s.id);
        else toast("You can pick " + lib.starterPicks + " for free. Unlock the others with coins later.");
        draw();
      } },
      el("div", { class: "lc-top" }, el("h3", null, s.name), picked.has(s.id) ? el("span", { class: "badge ok" }, icon("check", 13), "Picked") : null),
      el("p", { class: "muted small" }, s.words + " words · semester " + s.semester))));
    start.disabled = picked.size === 0;
    start.textContent = picked.size ? "Start with " + picked.size + (picked.size === 1 ? " library" : " libraries") : "Pick a library";
  }
  draw();
  main.replaceChildren(el("div", { class: "page narrow" },
    el("h1", null, "Pick your first libraries"),
    el("p", { class: "lead" }, "Choose up to " + lib.starterPicks + " first-year courses for free. You'll earn coins in games to unlock the other 13."),
    grid, el("div", { class: "row end" }, start)));
}
