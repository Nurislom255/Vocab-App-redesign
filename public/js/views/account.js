// account.js - sign up (turns the guest into an account), sign in, sign out; favourite words.
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { state, api, attempt, el, icon, toast, setToken, refreshUser } from "../core.js";
import { afterSignIn } from "../app.js";
import { wordCard } from "../spotlight.js";

const httpWarning = () => location.protocol === "http:" && location.hostname !== "localhost"
  ? el("p", { class: "notice warn small" }, icon("lock", 16),
      el("span", null, "This site doesn't use HTTPS yet, so don't reuse a password you use anywhere else."))
  : null;

function field(id, label, attrs) {
  return el("div", { class: "field-row" }, el("label", { for: id, class: "label" }, label), el("input", { id, class: "field", ...attrs }));
}

export async function accountView(main) {
  const u = state.user;
  const signIn = el("form", { class: "panel form", onsubmit: async (e) => {
    e.preventDefault();
    const r = await attempt("/api/login", { username: e.target.li_user.value, password: e.target.li_pass.value });
    if (r) afterSignIn(r.token, r.user);
  } },
    el("h2", null, "Sign in"),
    field("li_user", "Username", { name: "li_user", autocomplete: "username", required: true }),
    field("li_pass", "Password", { name: "li_pass", type: "password", autocomplete: "current-password", required: true }),
    httpWarning(),
    el("button", { class: "btn primary", type: "submit" }, "Sign in"),
    u && u.guest ? el("p", { class: "muted small" }, "Signing in to another account leaves this guest's progress behind.") : null);

  if (!u) {
    main.replaceChildren(el("div", { class: "page narrow" }, el("h1", null, "Welcome back"), signIn,
      el("p", null, el("a", { href: "#/" }, "Play as a guest instead"))));
    return;
  }

  if (u.guest) {
    const signUp = el("form", { class: "panel form", onsubmit: async (e) => {
      e.preventDefault();
      const f = e.target;
      const r = await attempt("/api/register", { username: f.su_user.value, password: f.su_pass.value, name: f.su_name.value });
      if (!r) return;
      await refreshUser();
      toast("Account created. Your progress is saved.");
      accountView(main);
    } },
      el("h2", null, "Create an account"),
      el("p", { class: "muted" }, "Keep everything you've earned so far (coins, libraries, favourites, streak) and appear on the leaderboard."),
      field("su_name", "Display name", { name: "su_name", value: u.name, maxlength: "20" }),
      field("su_user", "Username", { name: "su_user", autocomplete: "username", required: true, pattern: "[A-Za-z0-9_]{3,20}", title: "3–20 letters, numbers or _" }),
      field("su_pass", "Password", { name: "su_pass", type: "password", autocomplete: "new-password", required: true, minlength: "6" }),
      httpWarning(),
      el("button", { class: "btn primary", type: "submit" }, "Create account"));
    main.replaceChildren(el("div", { class: "page narrow" },
      el("h1", null, "Your account"),
      el("p", { class: "lead" }, "You're playing as a guest, ", el("b", null, u.name), "."),
      el("div", { class: "two-col" }, signUp, signIn)));
    return;
  }

  main.replaceChildren(el("div", { class: "page narrow" },
    el("h1", null, u.name),
    el("p", { class: "lead" }, "Signed in as @" + u.username),
    el("div", { class: "stats big panel" },
      el("div", null, el("b", null, String(u.coins)), el("span", null, "coins")),
      el("div", null, el("b", null, String(u.rating)), el("span", null, "rating")),
      el("div", null, el("b", null, String(u.streak)), el("span", null, "day streak")),
      el("div", null, el("b", null, String(u.unlocked.length)), el("span", null, "libraries"))),
    el("div", { class: "row gap" },
      el("a", { class: "btn", href: "#/favourites" }, icon("star", 16), "Favourite words"),
      el("button", { class: "btn", onclick: async () => {
        await attempt("/api/logout", {});
        setToken(null);
        location.hash = "#/";
        location.reload();
      } }, icon("door", 16), "Sign out"))));
}

export async function favouritesView(main) {
  const { words } = await api("/api/favourites");
  const list = el("div", { class: "fav-grid" });
  const draw = (items) => list.replaceChildren(...(items.length ? items.map((w) => wordCard(w, (c) => {
    if (!c.favourite) draw(items.filter((x) => x.uuid !== c.uuid));
  })) : [el("p", { class: "empty" }, "No favourites yet. Search a word with ⌘K / Ctrl K and press “Add to favourites”.")]));
  draw(words);
  main.replaceChildren(el("div", { class: "page" },
    el("header", { class: "page-head" }, el("div", null, el("h1", null, "Favourite words"), el("p", { class: "lead" }, words.length + " saved"))),
    list));
}
