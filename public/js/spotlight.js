// spotlight.js - the macOS-style search dialog: type a word, see exact and similar matches,
// open a word card, add it to favourites. Opens with the search button or Ctrl/⌘+K.
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { api, attempt, el, icon, toast, state } from "./core.js";

let root = null;
let isOpen = false;
let results = { exact: [], similar: [], query: "" };
let showSimilar = false;
let active = 0;              // highlighted row
let selected = null;         // word card shown in the preview
let timer = null;
let lastFocus = null;

export function initSpotlight() {
  root = document.getElementById("spotlight-root");
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      isOpen ? close() : open();
    } else if (e.key === "Escape" && isOpen) {
      e.preventDefault(); close();
    }
  });
  window.addEventListener("hashchange", () => close());
}

export function open(initial = "") {
  if (!state.user) return;
  lastFocus = document.activeElement;
  isOpen = true;
  results = { exact: [], similar: [], query: "" };
  selected = null; active = 0; showSimilar = false;
  render();
  const input = root.querySelector("input");
  input.value = initial;
  input.focus();
  if (initial) search(initial);
  document.body.classList.add("no-scroll");
}

export function close() {
  if (!isOpen) return;
  isOpen = false;
  const dlg = root.querySelector(".spotlight");
  root.querySelector(".spot-backdrop")?.classList.add("closing");
  dlg?.classList.add("closing");
  setTimeout(() => { if (!isOpen) root.replaceChildren(); }, 140);
  document.body.classList.remove("no-scroll");
  if (lastFocus) lastFocus.focus();
}

function visibleRows() {
  // With exact matches, similar ones are hidden behind the toggle. Without, show all similar.
  if (results.exact.length) return showSimilar ? results.exact.concat(results.similar) : results.exact;
  return results.similar;
}

async function search(q) {
  const query = q.trim();
  if (!query) { results = { exact: [], similar: [], query: "" }; selected = null; return renderResults(); }
  try {
    const data = await api("/api/search?q=" + encodeURIComponent(query));
    if (data.query !== root.querySelector("input")?.value.trim()) return;   // a newer search is on its way
    results = data;
    active = 0;
    selected = visibleRows()[0] || null;
    renderResults();
  } catch (err) { toast(err.message, "error"); }
}

function render() {
  const input = el("input", {
    type: "search", class: "spot-input", placeholder: "Search 30,000+ words and course terms",
    "aria-label": "Search words", autocomplete: "off", spellcheck: "false",
    oninput: (e) => { clearTimeout(timer); timer = setTimeout(() => search(e.target.value), 120); },
    onkeydown: onKey,
  });
  root.replaceChildren(
    el("div", { class: "spot-backdrop", onclick: close }),
    el("div", { class: "spotlight", role: "dialog", "aria-modal": "true", "aria-label": "Search words" },
      el("div", { class: "spot-bar" }, icon("search", 22), input,
        el("kbd", { class: "spot-esc", onclick: close, title: "Close" }, "esc")),
      el("div", { class: "spot-body", id: "spot-body" })));
  renderResults();
}

function onKey(e) {
  const rows = visibleRows();
  if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); }
  else if (e.key === "ArrowDown" && rows.length) { e.preventDefault(); active = (active + 1) % rows.length; selected = rows[active]; renderResults(); }
  else if (e.key === "ArrowUp" && rows.length) { e.preventDefault(); active = (active - 1 + rows.length) % rows.length; selected = rows[active]; renderResults(); }
  else if (e.key === "Enter" && selected) { e.preventDefault(); root.querySelector(".fav-btn")?.focus(); }
}

function row(card, i) {
  return el("li", {
    class: "spot-row" + (i === active ? " active" : ""), role: "option", "aria-selected": String(i === active),
    onmousemove: () => { if (active !== i) { active = i; selected = card; renderResults(); } },
    onclick: () => { active = i; selected = card; renderResults(); },
  },
    el("span", { class: "spot-word" }, card.word),
    el("span", { class: "spot-pos" }, card.pos),
    card.subjectName ? el("span", { class: "tag" }, card.subjectName) : null,
    card.locked ? icon("lock", 14) : null,
    card.favourite ? el("span", { class: "fav-dot", title: "In favourites" }, icon("starFill", 13)) : null);
}

function renderResults() {
  const body = root.querySelector("#spot-body");
  if (!body) return;
  const q = root.querySelector("input").value.trim();
  if (!q) {
    body.replaceChildren(el("div", { class: "spot-empty" },
      el("p", null, "Type a word to see its meaning."),
      el("p", { class: "muted" }, "Try ", el("b", null, "pointer"), ", ", el("b", null, "eigenvalue"), " or ", el("b", null, "recursion"), ". Use ↑ ↓ to move, Esc to close.")));
    return;
  }
  const rows = visibleRows();
  if (!results.exact.length && !results.similar.length) {
    body.replaceChildren(el("div", { class: "spot-empty" }, el("p", null, "No words match “" + q + "”."),
      el("p", { class: "muted" }, "Check the spelling, or try a shorter part of the word.")));
    return;
  }
  const list = el("ul", { class: "spot-list", role: "listbox", "aria-label": "Results" });
  let i = 0;
  if (results.exact.length) {
    list.append(el("li", { class: "spot-group" }, "Exact match" + (results.exact.length > 1 ? "es" : "")));
    results.exact.forEach((c) => list.append(row(c, i++)));
    if (results.similar.length) {
      list.append(el("li", { class: "spot-toggle-row" },
        el("label", { class: "switch" },
          el("input", { type: "checkbox", checked: showSimilar, onchange: (e) => {
            showSimilar = e.target.checked;
            if (!visibleRows().includes(selected)) { active = 0; selected = visibleRows()[0]; }
            renderResults();
          } }),
          el("span", { class: "track" }), "Show " + results.similar.length + " similar")));
    }
    if (showSimilar) {
      list.append(el("li", { class: "spot-group" }, "Similar"));
      results.similar.forEach((c) => list.append(row(c, i++)));
    }
  } else {
    list.append(el("li", { class: "spot-group" }, "No exact match · similar words"));
    results.similar.forEach((c) => list.append(row(c, i++)));
  }
  body.replaceChildren(list, el("div", { class: "spot-preview" }, selected ? wordCard(selected) : null));
  list.querySelector(".active")?.scrollIntoView({ block: "nearest" });
}

// The word card, also used on the Favourites page.
export function wordCard(card, onChange) {
  if (card.locked) {
    return el("article", { class: "word-card locked" },
      el("h3", { class: "wc-word" }, card.word), el("p", { class: "wc-meta" }, card.pos, " · ", card.subjectName),
      el("div", { class: "wc-lock" }, icon("lock", 22),
        el("p", null, "This word is in ", el("b", null, card.subjectName), ", which you haven't unlocked yet."),
        el("a", { class: "btn small", href: "#/library", onclick: close }, "Open the library")));
  }
  const favBtn = el("button", { class: "btn small fav-btn" + (card.favourite ? " on" : ""), "aria-pressed": String(!!card.favourite),
    onclick: async () => {
      const r = await attempt("/api/favourites", { id: card.uuid, on: !card.favourite });
      if (!r) return;
      card.favourite = r.favourite;
      favBtn.replaceWith(wordCard(card, onChange).querySelector(".fav-btn"));
      toast(card.favourite ? "Added to favourites" : "Removed from favourites");
      if (isOpen) renderResults();
      if (onChange) onChange(card);
    } },
    icon(card.favourite ? "starFill" : "star", 16), card.favourite ? "In favourites" : "Add to favourites");
  return el("article", { class: "word-card" },
    el("div", { class: "wc-head" },
      el("div", null,
        el("h3", { class: "wc-word" }, card.word),
        el("p", { class: "wc-meta" }, card.pos, card.level ? el("span", { class: "level" }, card.level) : null,
          card.subjectName ? el("span", { class: "tag" }, card.subjectName) : null)),
      favBtn),
    el("ol", { class: "wc-defs" }, card.definitions.map((d) => el("li", null, d))),
    card.examples.length ? el("div", { class: "wc-examples" }, card.examples.map((x) => el("p", null, "“" + x + "”"))) : null);
}
