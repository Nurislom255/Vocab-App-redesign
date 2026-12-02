// app.js - starts the app: top bar, theme, first-visit welcome, starter libraries, routes.
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { state, api, attempt, el, icon, toast, setToken, refreshUser, connectStream, on, route, navigate, coinChip } from "./core.js";
import { initSpotlight, open as openSpotlight } from "./spotlight.js";
import { homeView } from "./views/home.js";
import { playView, gameView } from "./views/play.js";
import { learnView, flashcardsView, quizView } from "./views/learn.js";
import { libraryView, starterPicker } from "./views/library.js";
import { leaderboardView } from "./views/leaderboard.js";
import { accountView, favouritesView } from "./views/account.js";

// ---- Theme: follows the system unless the player picks one ----
function applyTheme() {
  const pick = localStorage.getItem("va-theme");
  const dark = pick ? pick === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}
applyTheme();
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);
function toggleTheme() {
  const dark = document.documentElement.dataset.theme === "dark";
  localStorage.setItem("va-theme", dark ? "light" : "dark");
  applyTheme();
  renderTopbar();
}

// ---- Top bar ----
function renderTopbar() {
  const bar = document.getElementById("topbar");
  const u = state.user;
  const links = [["home", "#/", "Home"], ["play", "#/play", "Play"], ["learn", "#/learn", "Learn"],
    ["library", "#/library", "Library"], ["leaderboard", "#/leaderboard", "Leaderboard"]];
  bar.replaceChildren(
    el("a", { class: "brand", href: "#/" }, el("span", { class: "brand-mark" }, "V"), el("span", { class: "brand-name" }, "VocabApp")),
    u ? el("nav", { class: "nav", "aria-label": "Main" }, links.map(([key, href, label]) => el("a", { href, "data-nav": key }, label))) : el("span"),
    el("div", { class: "top-right" },
      u ? el("button", { class: "search-btn", onclick: () => openSpotlight(), "aria-label": "Search words" },
        icon("search", 16), el("span", { class: "search-label" }, "Search"), el("kbd", null, navigator.platform.includes("Mac") ? "⌘K" : "Ctrl K")) : null,
      u ? el("a", { class: "coins-top", href: "#/library", title: "Your coins" }, coinChip(u.coins)) : null,
      el("button", { class: "icon-btn", onclick: toggleTheme, "aria-label": "Switch light or dark mode" },
        icon(document.documentElement.dataset.theme === "dark" ? "sun" : "moon", 18)),
      u ? el("a", { class: "avatar-btn", href: "#/account", title: u.guest ? "Guest: create an account" : u.name, "aria-label": "Your account" },
        el("span", { class: "avatar" }, (u.name[0] || "?").toUpperCase()), u.guest ? el("span", { class: "guest-dot" }) : null) : null));
  const [, name = "home"] = (location.hash || "#/").split("/");
  bar.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === (name || "home")));
}
on("user", renderTopbar);

// ---- First visit: welcome, then starter libraries ----
function welcomeView(main) {
  const name = el("input", { class: "field", id: "w-name", maxlength: "20", placeholder: "Your name", autocomplete: "nickname" });
  const go = async () => {
    const r = await attempt("/api/guest", { name: name.value });
    if (!r) return name.focus();
    setToken(r.token);
    state.user = r.user;
    await boot();
  };
  name.addEventListener("keydown", (e) => { if (e.key === "Enter") go(); });
  main.replaceChildren(el("section", { class: "welcome" },
    el("div", { class: "welcome-card" },
      el("span", { class: "brand-mark big" }, "V"),
      el("h1", null, "Learn the words of your CS courses"),
      el("p", { class: "lead" }, "852 terms from 15 courses, a 30,000-word dictionary, and games to play alone or with friends."),
      el("label", { for: "w-name", class: "label" }, "What should we call you?"),
      el("div", { class: "row" }, name, el("button", { class: "btn primary", onclick: go }, "Start")),
      el("p", { class: "muted small" }, "You start as a guest. Create an account later to keep your progress and join the leaderboard."),
      el("p", { class: "small" }, "Already have an account? ", el("a", { href: "#/account" }, "Sign in")))));
  setTimeout(() => name.focus(), 50);
}

async function boot() {
  try {
    if (state.token) {
      await refreshUser();
      const { subjects } = await api("/api/subjects");
      state.subjects = subjects;
    }
  } catch { setToken(null); state.user = null; }
  renderTopbar();
  if (!state.user) {
    if (location.hash.startsWith("#/account")) return navigate();
    return welcomeView(document.getElementById("main"));
  }
  connectStream();
  if (!state.user.unlocked.length) return starterPicker(document.getElementById("main"), async () => { await refreshUser(); location.hash = "#/"; navigate(); window.scrollTo(0, 0); });
  navigate();
  const room = await api("/api/room").catch(() => null);
  if (room && room.room && room.room.phase !== "ended") { state.room = room.room; location.hash = "#/game"; }
}

// ---- Routes ----
route("", homeView);
route("play", playView);
route("game", gameView);
route("learn", learnView);
route("cards", flashcardsView);
route("quiz", quizView);
route("library", libraryView);
route("leaderboard", leaderboardView);
route("account", accountView);
route("favourites", favouritesView);

window.addEventListener("hashchange", () => {
  if (!state.user && !location.hash.startsWith("#/account")) return welcomeView(document.getElementById("main"));
  if (state.user && !state.user.unlocked.length) return;
  navigate();
  renderTopbar();
  window.scrollTo(0, 0);
});

export async function afterSignIn(token, user) {
  setToken(token);
  state.user = user;
  location.hash = "#/";
  await boot();
  toast("Welcome back, " + user.name + "!");
}

initSpotlight();
boot();
