// admin.js (browser) - the admin page's script. Names and usernames come from players, so everything is put on
// the page as text (textContent), never as HTML.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const $ = (sel) => document.querySelector(sel);
function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === "class") el.className = v;
    else if (k === "text") el.textContent = v;
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) el.setAttribute(k, v === true ? "" : v);
  }
  for (const kid of kids.flat(Infinity)) if (kid != null && kid !== false) el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  return el;
}

async function get(path) {
  const r = await fetch(path);
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || "Request failed.");
  return d;
}
async function post(path, body) {
  const r = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || "Request failed.");
  return d;
}

const fmtDate = (ms) => ms ? new Date(ms).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) : "—";
function ago(ms) {
  if (!ms) return "never";
  const s = (Date.now() - ms) / 1000;
  if (s < 90) return "just now";
  if (s < 3600) return Math.round(s / 60) + " min ago";
  if (s < 86400) return Math.round(s / 3600) + " h ago";
  if (s < 86400 * 45) return Math.round(s / 86400) + " days ago";
  return fmtDate(ms);
}
const who = (u) => u.username ? "@" + u.username : "guest";

// ---------------------------------------------------------------------------
// Overview
// ---------------------------------------------------------------------------
async function loadOverview() {
  const o = await get("/api/overview");
  const items = [["Accounts", o.accounts], ["Guests", o.guests], ["New accounts, 7 days", o.newAccounts7d],
    ["Active, 24 h", o.active24h], ["Online now", o.online], ["Games, 24 h", o.games24h], ["Games, 7 days", o.games7d],
    ["Lessons passed", o.lessonsPassed]];
  $("#overview").replaceChildren(...items.map(([k, v]) => h("div", {}, h("dt", { text: k }), h("dd", { text: v }))));
}

// ---------------------------------------------------------------------------
// Users
// ---------------------------------------------------------------------------
const state = { kind: "accounts", q: "", rows: [], total: 0, selected: null };
let searchTimer = 0;

async function loadUsers(append = false) {
  const offset = append ? state.rows.length : 0;
  const d = await get("/api/users?" + new URLSearchParams({ kind: state.kind, q: state.q, offset }));
  state.rows = append ? state.rows.concat(d.rows) : d.rows;
  state.total = d.total;
  renderUsers();
}
function renderUsers() {
  const body = $("#users tbody");
  body.replaceChildren(...state.rows.map((u) => h("tr", { class: u.id === state.selected ? "sel" : "", onclick: () => openUser(u.id) },
    h("td", {}, h("b", { text: u.name }), h("span", { class: "handle", text: who(u) }), u.online ? h("span", { class: "dot", title: "Online now" }) : null),
    h("td", { text: fmtDate(u.createdAt) }),
    h("td", { text: u.devices ? ago(u.lastActive) : "signed out" }),
    h("td", { class: "n", text: u.devices }),
    h("td", { class: "n", text: u.xp }),
    h("td", { class: "n", text: u.coins }),
    h("td", { class: "n", text: u.games }))));
  if (!state.rows.length) body.append(h("tr", {}, h("td", { colspan: 7, class: "muted", text: "No users match." })));
  $("#count").textContent = state.total + (state.total === 1 ? " user" : " users");
  $("#more").hidden = state.rows.length >= state.total;
}

async function openUser(id) {
  state.selected = id;
  renderUsers();
  const pane = $("#detail");
  pane.hidden = false;
  $(".split").classList.add("open");
  pane.replaceChildren(h("p", { class: "muted", text: "Loading…" }));
  let u;
  try { u = await get("/api/user?id=" + id); } catch (e) { pane.replaceChildren(h("p", { class: "error", text: e.message })); return; }

  const facts = [["Username", who(u)], ["Joined", fmtDate(u.createdAt)], ["Major", (u.major || "—").toUpperCase()],
    ["XP", u.xp], ["Coins", u.coins], ["Rating", u.rating], ["Games", u.games], ["Streak", u.streak + " (last " + (u.lastDay || "—") + ")"],
    ["Mastered words", u.mastered], ["Lessons passed", u.lessonsPassed], ["Saved words", u.savedWords],
    ["Libraries", u.libraries.length ? u.libraries.join(", ") : "none yet"]];

  const actions = h("div", { class: "actions" },
    h("button", { class: "btn", onclick: () => signOut(u), disabled: !u.devices.length }, "Sign out everywhere"),
    u.guest ? null : h("button", { class: "btn", onclick: () => resetPassword(u) }, "Reset password"),
    h("button", { class: "btn danger", onclick: () => deleteUser(u) }, u.guest ? "Delete guest" : "Delete account"));

  pane.replaceChildren(...[
    h("div", { class: "head" },
      h("div", {}, h("h2", { text: u.name }), h("p", { class: "muted", text: "id " + u.id + (u.online ? " · online now" : "") })),
      h("button", { class: "icon", "aria-label": "Close", title: "Close", onclick: closeUser }, "×")),
    h("dl", { class: "facts" }, facts.map(([k, v]) => [h("dt", { text: k }), h("dd", { text: v })])),
    h("div", {}, h("h3", { text: "Signed-in devices (" + u.devices.length + ")" }),
      u.devices.length ? h("ul", {}, u.devices.map((t) => h("li", { text: "last used " + ago(t) }))) : h("p", { class: "muted", text: "None." })),
    h("div", {}, h("h3", { text: "Recent games" }),
      u.recent.length ? h("table", {}, h("tbody", {}, u.recent.map((g) => h("tr", {},
        h("td", { text: g.mode }), h("td", { text: g.opponents }), h("td", { class: "n", text: g.place ? "#" + g.place + "/" + g.players : "" }),
        h("td", { class: "n", text: g.xp + " XP" }), h("td", { class: "muted", text: ago(g.played_at) })))))
        : h("p", { class: "muted", text: "None." })),
    u.log.length ? h("div", {}, h("h3", { text: "Admin actions" }), h("ul", {}, u.log.map((l) => h("li", { text: ago(l.at) + ": " + l.action })))) : null,
    h("div", { class: "result" }),
    actions].filter(Boolean));
}
function closeUser() {
  state.selected = null;
  $("#detail").hidden = true;
  $(".split").classList.remove("open");
  renderUsers();
}
async function refreshAll() {
  await Promise.all([loadOverview(), loadUsers()]);
}

// ---------------------------------------------------------------------------
// Actions (each asks first in a dialog; delete needs the username typed)
// ---------------------------------------------------------------------------
function ask({ title, text, okLabel, expect = null, danger = false }) {
  const dlg = $("#dlg"), input = $("#dlg-input"), ok = $("#dlg-ok");
  $("#dlg-title").textContent = title;
  $("#dlg-text").textContent = text;
  $("#dlg-error").textContent = "";
  $("#dlg-label").textContent = expect ? "Type " + expect + " to confirm" : "";
  $("#dlg-label").hidden = input.hidden = !expect;
  input.value = "";
  ok.textContent = okLabel;
  ok.className = "btn danger" + (danger ? " solid" : "");
  ok.disabled = !!expect;
  input.oninput = () => { ok.disabled = input.value.trim() !== expect; };
  // Settled by the buttons and the keyboard directly (Enter = confirm, Escape = cancel), not by the dialog's
  // "close" event, which some browsers don't fire reliably.
  return new Promise((resolve) => {
    const done = (value) => { dlg.close(); resolve(value); };
    $("#dlg-form").onsubmit = (e) => { e.preventDefault(); if (!ok.disabled) done(input.value.trim()); };
    $("#dlg-cancel").onclick = () => done(null);
    dlg.oncancel = (e) => { e.preventDefault(); done(null); };
    dlg.showModal();
    if (expect) input.focus(); else $("#dlg-cancel").focus();
  });
}
function showResult(...nodes) {
  const box = $("#detail .result");
  if (box) box.replaceChildren(...nodes);
}

async function signOut(u) {
  if (await ask({ title: "Sign " + u.name + " out everywhere?", text: "All " + u.devices.length + " device(s) have to sign in again. Nothing else changes.", okLabel: "Sign out" }) === null) return;
  try { await post("/api/signout", { id: u.id }); await openUser(u.id); await refreshAll(); showResult(h("p", { text: "Signed out everywhere." })); }
  catch (e) { showResult(h("p", { class: "error", text: e.message })); }
}
async function resetPassword(u) {
  if (await ask({ title: "Reset " + who(u) + "'s password?", text: "You'll get a new temporary password to give them in person. They are signed out on every device.", okLabel: "Reset password" }) === null) return;
  try {
    const r = await post("/api/reset-password", { id: u.id });
    await openUser(u.id); refreshAll();
    showResult(h("p", { text: "New password for " + who(u) + ". It is shown only now:" }), h("p", { class: "secret", text: r.password }));
  } catch (e) { showResult(h("p", { class: "error", text: e.message })); }
}
async function deleteUser(u) {
  const expect = u.guest ? "DELETE" : "@" + u.username;
  const typed = await ask({ title: "Delete " + (u.guest ? "guest " + u.name : who(u)) + "?",
    text: "This removes the user and all their data. It can't be undone.", okLabel: "Delete", expect, danger: true });
  if (typed === null) return;
  try { await post("/api/delete", { id: u.id, confirm: typed }); closeUser(); await refreshAll(); }
  catch (e) { showResult(h("p", { class: "error", text: e.message })); }
}

// ---------------------------------------------------------------------------
// Admin log
// ---------------------------------------------------------------------------
async function loadLog() {
  const rows = await get("/api/log");
  const body = $("#log tbody");
  body.replaceChildren(...rows.map((l) => h("tr", {}, h("td", { text: fmtDate(l.at) }), h("td", { text: l.action }),
    h("td", { text: l.user_id ?? "" }), h("td", { text: l.detail || "" }))));
  if (!rows.length) body.append(h("tr", {}, h("td", { colspan: 4, class: "muted", text: "Nothing yet." })));
}

// ---------------------------------------------------------------------------
// Wiring
// ---------------------------------------------------------------------------
document.querySelectorAll(".tabs button").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll(".tabs button").forEach((x) => x.classList.toggle("on", x === b));
  $("#users-view").hidden = b.dataset.view !== "users";
  $("#log-view").hidden = b.dataset.view !== "log";
  if (b.dataset.view === "log") loadLog();
}));
document.querySelectorAll(".seg button").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll(".seg button").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b); });
  state.kind = b.dataset.kind;
  loadUsers();
}));
$("#q").addEventListener("input", (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => { state.q = e.target.value.trim(); loadUsers(); }, 200);
});
$("#more").addEventListener("click", () => loadUsers(true));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && state.selected && !$("#dlg").open) closeUser(); });

refreshAll().catch((e) => document.body.prepend(h("p", { class: "error", text: e.message })));
setInterval(() => loadOverview().catch(() => {}), 30000);
