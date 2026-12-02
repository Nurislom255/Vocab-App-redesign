// leaderboard.js - four rankings: multiplayer rating, XP this week, words mastered, coins.
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { state, api, el, icon } from "../core.js";

const TABS = [
  ["weekly", "This week", "XP earned since Monday. Resets every week."],
  ["rating", "Rating", "Goes up when you beat stronger players in games against people."],
  ["mastered", "Mastered", "Words answered correctly 3 times in a row."],
  ["coins", "Coins", "Coins in the bank right now."],
];

export async function leaderboardView(main, tab = "weekly") {
  if (!TABS.some((t) => t[0] === tab)) tab = "weekly";
  const data = await api("/api/leaderboard?tab=" + tab);
  const desc = TABS.find((t) => t[0] === tab)[2];
  main.replaceChildren(el("div", { class: "page narrow" },
    el("header", { class: "page-head" }, el("div", null, el("h1", null, "Leaderboard"), el("p", { class: "lead" }, desc))),
    el("div", { class: "segmented", role: "tablist" }, TABS.map(([id, label]) =>
      el("a", { href: "#/leaderboard/" + id, role: "tab", "aria-selected": String(id === tab), class: id === tab ? "on" : "" }, label))),
    state.user.guest ? el("div", { class: "notice" }, icon("user", 18),
      el("p", null, "Guests don't appear on the leaderboard. ", el("a", { href: "#/account" }, "Create an account"), " to keep your progress and get ranked.")) : null,
    data.rows.length ? el("ol", { class: "board" }, data.rows.map((r) => el("li", { class: (r.me ? "me " : "") + (r.rank <= 3 ? "top" + r.rank : "") },
      el("span", { class: "b-rank" }, r.rank <= 3 ? el("span", { class: "medal" }, String(r.rank)) : String(r.rank)),
      el("span", { class: "b-name" }, r.name, r.me ? el("small", null, " (you)") : null),
      el("span", { class: "b-val" }, String(r.value), el("small", null, " " + data.label.toLowerCase())))))
      : el("p", { class: "empty" }, "Nobody is on this board yet. Play a game to be the first."),
    data.me && data.me.rank > data.rows.length ? el("p", { class: "muted" }, "You're #" + data.me.rank + " with " + data.me.value + ".") : null));
}
