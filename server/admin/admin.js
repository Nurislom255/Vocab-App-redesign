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
const amounts = (n) => [n.coins ? Math.abs(n.coins) + " coins" : "", n.xp ? Math.abs(n.xp) + " XP" : ""].filter(Boolean).join(" and ");

// ---------------------------------------------------------------------------
// Overview
// ---------------------------------------------------------------------------
async function loadOverview() {
  const o = await get("/api/overview");
  const items = [["Accounts", o.accounts], ["Guests", o.guests], ["New accounts, 7 days", o.newAccounts7d],
    ["Active, 24 h", o.active24h], ["Online now", o.online], ["Games, 24 h", o.games24h], ["Games, 7 days", o.games7d],
    ["Lessons passed", o.lessonsPassed], ["Open reports", o.openReports], ["Open feedback", o.openFeedback]];
  $("#overview").replaceChildren(...items.map(([k, v]) => h("div", {}, h("dt", { text: k }), h("dd", { text: v }))));
  $("#reports-badge").textContent = o.openReports;
  $("#reports-badge").hidden = !o.openReports;
  $("#feedback-badge").textContent = o.openFeedback;
  $("#feedback-badge").hidden = !o.openFeedback;
}

// ---------------------------------------------------------------------------
// Charts: plain SVG, drawn to the card's width. Hover shows the values (tooltip #tip).
// ---------------------------------------------------------------------------
const NS = "http://www.w3.org/2000/svg";
function svg(tag, attrs = {}, ...kids) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) el.setAttribute(k, v);
  for (const kid of kids.flat(Infinity)) if (kid) el.append(kid);
  return el;
}
function niceMax(v) {
  if (v <= 4) return 4;
  const p = 10 ** Math.floor(Math.log10(v));
  return [1, 2, 2.5, 5, 10].find((m) => m * p >= v) * p;
}
// A bar whose top corners are rounded (the end that shows the value); the bottom sits square on the baseline.
function topRounded(x, y, w, hgt, r) {
  r = Math.max(0, Math.min(r, w / 2, hgt));
  return `M${x},${y + hgt}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + hgt}Z`;
}
const tip = () => $("#tip");
function showTip(e, title, rows) {
  const t = tip();
  t.replaceChildren(h("b", { text: title }), ...rows.map(([name, cls, v]) =>
    h("div", { class: "r" }, h("span", {}, cls ? h("i", { class: cls }) : null, name), h("em", { text: v }))));
  t.hidden = false;
  const r = t.getBoundingClientRect();
  let x = e.clientX + 14, y = e.clientY - r.height - 10;
  if (x + r.width > innerWidth - 8) x = e.clientX - r.width - 14;
  if (y < 8) y = e.clientY + 16;
  t.style.left = x + "px";
  t.style.top = y + "px";
}
function hideTip() { tip().hidden = true; }
function legend(el, series) {
  el.replaceChildren(...series.map((sr) => h("span", {}, h("i", { class: sr.cls }), sr.name)));
}
function frame(el) {
  const W = Math.max(280, el.clientWidth), H = el.clientHeight;
  return { W, H, L: 34, R: 8, T: 10, B: 24 };
}
function yAxis(g, f, max) {
  const out = [];
  for (const v of [0, max / 2, max]) {
    const y = f.T + (f.H - f.T - f.B) * (1 - v / max);
    out.push(svg("line", { class: v ? "gridline" : "base", x1: f.L, x2: f.W - f.R, y1: y, y2: y }));
    out.push(svg("text", { x: f.L - 6, y: y + 4, "text-anchor": "end" }, document.createTextNode(String(v))));
  }
  return out;
}
function emptyNote(f, text) {
  return svg("text", { class: "empty", x: (f.L + f.W - f.R) / 2, y: (f.T + f.H - f.B) / 2, "text-anchor": "middle" }, document.createTextNode(text));
}

// Bars per label, stacked by series. rows: [{label, tipTitle, [series.key]: n}]
function barChart(el, rows, series, labelEvery = 1) {
  const f = frame(el);
  const totals = rows.map((r) => series.reduce((a, sr) => a + (r[sr.key] || 0), 0));
  const max = niceMax(Math.max(0, ...totals));
  const plotH = f.H - f.T - f.B, band = (f.W - f.L - f.R) / rows.length;
  const bw = Math.max(3, Math.min(22, band * 0.62));
  const kids = yAxis(null, f, max);
  rows.forEach((r, i) => {
    const x0 = f.L + i * band, x = x0 + (band - bw) / 2;
    const hl = svg("rect", { class: "band", x: x0, y: f.T, width: band, height: plotH });
    kids.push(hl);
    let y = f.T + plotH;
    const parts = series.filter((sr) => r[sr.key] > 0);
    parts.forEach((sr, j) => {
      const full = (r[sr.key] / max) * plotH;
      const gap = j > 0 ? 2 : 0;                       // a 2px surface gap between stacked segments
      const hgt = Math.max(1, full - gap);
      y -= full;
      kids.push(j === parts.length - 1
        ? svg("path", { class: sr.cls, d: topRounded(x, y, bw, hgt, 4) })
        : svg("rect", { class: sr.cls, x, y: y + gap, width: bw, height: hgt }));
    });
    if (i % labelEvery === 0 || i === rows.length - 1) {
      kids.push(svg("text", { x: x0 + band / 2, y: f.H - 6, "text-anchor": "middle" }, document.createTextNode(r.label)));
    }
    const hit = svg("rect", { class: "hit", x: x0, y: f.T, width: band, height: plotH + f.B });
    hit.addEventListener("mousemove", (e) => {
      hl.classList.add("on");
      const vals = series.map((sr) => [sr.name, sr.cls, r[sr.key] || 0]);
      showTip(e, r.tipTitle || r.label, series.length > 1 ? vals.concat([["Total", null, totals[i]]]) : vals);
    });
    hit.addEventListener("mouseleave", () => { hl.classList.remove("on"); hideTip(); });
    kids.push(hit);
  });
  if (!totals.some(Boolean)) kids.push(emptyNote(f, "Nothing yet"));
  el.replaceChildren(svg("svg", { viewBox: `0 0 ${f.W} ${f.H}`, role: "img", "aria-label": el.getAttribute("aria-label") || "" }, kids));
}

// A line with a soft area under it. points: [{at, n}], from/to: time range (ms).
function lineChart(el, points, from, to, fmtTick, fmtTip, ticks) {
  const f = frame(el);
  const max = niceMax(Math.max(0, ...points.map((p) => p.n)));
  const plotH = f.H - f.T - f.B, plotW = f.W - f.L - f.R;
  const X = (t) => f.L + ((t - from) / (to - from)) * plotW, Y = (n) => f.T + plotH * (1 - n / max);
  const kids = yAxis(null, f, max);
  for (const t of ticks) kids.push(svg("text", { x: X(t), y: f.H - 6, "text-anchor": "middle" }, document.createTextNode(fmtTick(t))));
  if (points.length < 2) {
    kids.push(emptyNote(f, "Collecting data: a point is added every 5 minutes"));
    el.replaceChildren(svg("svg", { viewBox: `0 0 ${f.W} ${f.H}` }, kids));
    return;
  }
  const d = points.map((p, i) => (i ? "L" : "M") + X(p.at).toFixed(1) + "," + Y(p.n).toFixed(1)).join("");
  kids.push(svg("path", { class: "area", d: d + `L${X(points.at(-1).at).toFixed(1)},${Y(0)}L${X(points[0].at).toFixed(1)},${Y(0)}Z` }));
  kids.push(svg("path", { class: "line", d }));
  const cross = svg("line", { class: "cross", y1: f.T, y2: f.T + plotH, visibility: "hidden" });
  const dot = svg("circle", { class: "dot", r: 4.5, visibility: "hidden" });
  const hit = svg("rect", { class: "hit", x: f.L, y: f.T, width: plotW, height: plotH });
  const root = svg("svg", { viewBox: `0 0 ${f.W} ${f.H}` }, kids, cross, dot, hit);
  hit.addEventListener("mousemove", (e) => {
    const box = root.getBoundingClientRect();
    const t = from + ((e.clientX - box.left) * (f.W / box.width) - f.L) / plotW * (to - from);
    let best = points[0];
    for (const p of points) if (Math.abs(p.at - t) < Math.abs(best.at - t)) best = p;
    for (const [k, v] of [["x1", X(best.at)], ["x2", X(best.at)]]) cross.setAttribute(k, v);
    dot.setAttribute("cx", X(best.at)); dot.setAttribute("cy", Y(best.n));
    cross.setAttribute("visibility", "visible"); dot.setAttribute("visibility", "visible");
    showTip(e, fmtTip(best.at), [[best.label || "Online", "s1", best.n]]);
  });
  hit.addEventListener("mouseleave", () => { cross.setAttribute("visibility", "hidden"); dot.setAttribute("visibility", "hidden"); hideTip(); });
  el.replaceChildren(root);
}

const GAMES = [{ key: "quiz", name: "Quiz", cls: "s1" }, { key: "cards", name: "Card challenge", cls: "s2" },
  { key: "matching", name: "Matching", cls: "s3" }, { key: "mnemonics", name: "Mnemonics", cls: "s4" }];
const SIGNUPS = [{ key: "accounts", name: "Accounts", cls: "s1" }, { key: "guests", name: "Guests", cls: "s2" }];
const dayLabel = (day, opts) => new Date(day + "T12:00:00").toLocaleDateString([], opts);
let chartData = null, onlineRange = "24h";

async function loadCharts() {
  chartData = await get("/api/charts");
  drawCharts();
}
function drawCharts() {
  if (!chartData || $("#dash-view").hidden) return;
  const c = chartData;
  const days = c.days.map((d) => ({ ...d, label: dayLabel(d.day, { day: "numeric", month: "short" }),
    tipTitle: dayLabel(d.day, { weekday: "short", day: "numeric", month: "short" }) }));
  barChart($("#ch-active"), days, [{ key: "active", name: "Active players", cls: "s1" }], 5);
  barChart($("#ch-games"), days, GAMES, 5);
  barChart($("#ch-signups"), days, SIGNUPS, 5);
  legend($("#lg-games"), GAMES);
  legend($("#lg-signups"), SIGNUPS);
  const months = c.months.length ? c.months : [{ month: new Date().toISOString().slice(0, 7), n: 0 }];
  barChart($("#ch-monthly"), months.map((m) => ({ label: new Date(m.month + "-15").toLocaleDateString([], { month: "short", year: "numeric" }),
    tipTitle: new Date(m.month + "-15").toLocaleDateString([], { month: "long", year: "numeric" }), active: m.n })),
    [{ key: "active", name: "Active players", cls: "s1" }]);

  const now = Date.now(), HOUR = 3600000;
  if (onlineRange === "24h") {
    const from = now - 24 * HOUR;
    const pts = c.online.filter((p) => p.at >= from);
    const ticks = []; for (let t = Math.ceil(from / (4 * HOUR)) * 4 * HOUR; t <= now; t += 4 * HOUR) ticks.push(t);
    lineChart($("#ch-online"), pts, from, now, (t) => new Date(t).toLocaleTimeString([], { hour: "numeric" }),
      (t) => new Date(t).toLocaleString([], { weekday: "short", hour: "2-digit", minute: "2-digit" }), ticks);
    $("#online-sub").textContent = "Players with the app open, every 5 minutes · now " + c.onlineNow;
  } else {
    // 7 days: the busiest moment of each hour.
    const from = now - 7 * 24 * HOUR, byHour = new Map();
    for (const p of c.online) {
      const hr = Math.floor(p.at / HOUR) * HOUR;
      byHour.set(hr, Math.max(byHour.get(hr) ?? 0, p.n));
    }
    const pts = [...byHour].map(([at, n]) => ({ at: at + HOUR / 2, n, label: "Peak online" })).sort((a, b) => a.at - b.at);
    const ticks = []; for (let i = 6; i >= 0; i--) { const d = new Date(now - i * 24 * HOUR); d.setHours(0, 0, 0, 0); if (d.getTime() >= from) ticks.push(d.getTime()); }
    lineChart($("#ch-online"), pts, from, now, (t) => new Date(t).toLocaleDateString([], { weekday: "short", day: "numeric" }),
      (t) => new Date(t - HOUR / 2).toLocaleString([], { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }), ticks);
    $("#online-sub").textContent = "Busiest moment of each hour · now " + c.onlineNow;
  }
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
  body.replaceChildren(...state.rows.map((u) => h("tr", { class: u.id === state.selected ? "sel" : "", tabindex: 0, "data-id": u.id,
      onclick: () => openUser(u.id), onkeydown: (e) => { if (e.key === "Enter") openUser(u.id); } },
    h("td", {}, h("b", { text: u.name }), h("span", { class: "handle", text: who(u) }), u.online ? h("span", { class: "dot", title: "Online now" }) : null,
      u.blocked ? h("span", { class: "tag", text: "blocked" }) : null),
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

// The last user opened stays highlighted in the list after the dialog closes (state.selected).
async function openUser(id) {
  state.selected = id;
  renderUsers();
  const pane = $("#detail");
  if (!pane.open) {
    pane.replaceChildren(h("p", { class: "muted", text: "Loading…" }));
    pane.showModal();
  }
  let u;
  try { u = await get("/api/user?id=" + id); } catch (e) { pane.replaceChildren(h("p", { class: "error", text: e.message })); return; }

  const facts = [["Username", who(u)], ["Joined", fmtDate(u.createdAt)], ["Major", (u.major || "—").toUpperCase()],
    ["XP", u.xp], ["Coins", u.coins], ["Rating", u.rating], ["Games", u.games], ["Streak", u.streak + " (last " + (u.lastDay || "—") + ")"],
    ["Mastered words", u.mastered], ["Lessons passed", u.lessonsPassed], ["Saved words", u.savedWords],
    ["Libraries", u.libraries.length ? u.libraries.join(", ") : "none yet"]];

  const actions = h("div", { class: "actions" },
    h("div", { class: "group" }, h("span", { text: "Progress" }),
      h("button", { class: "btn primary", onclick: () => adjust(u) }, "Gift or deduct"),
      h("button", { class: "btn", onclick: () => setValues(u) }, "Set values"),
      h("button", { class: "btn", onclick: () => manageLibraries(u) }, "Libraries"),
      h("button", { class: "btn", onclick: () => manageLooks(u) }, "Store items"),
      h("button", { class: "btn danger", onclick: () => resetProgress(u) }, "Reset progress")),
    h("div", { class: "group" }, h("span", { text: "Account" }),
      h("button", { class: "btn", onclick: () => rename(u) }, "Rename"),
      h("button", { class: "btn", onclick: () => signOut(u), disabled: !u.devices.length }, "Sign out everywhere"),
      u.guest ? null : h("button", { class: "btn", onclick: () => resetPassword(u) }, "Reset password"),
      u.guest ? null : u.blockedAt ? h("button", { class: "btn", onclick: () => unblock(u) }, "Unblock")
        : h("button", { class: "btn danger", onclick: () => block(u) }, "Block"),
      h("button", { class: "btn danger", onclick: () => deleteUser(u) }, u.guest ? "Delete guest" : "Delete account")));

  pane.replaceChildren(...[
    h("div", { class: "head" },
      h("div", {}, h("h2", { text: u.name }), h("p", { class: "muted", text: "id " + u.id + (u.online ? " · online now" : "") }),
        u.blockedAt ? h("p", { class: "blocked-note", text: "Blocked " + ago(u.blockedAt) + (u.blockedReason ? ": " + u.blockedReason : "") + ". They can't sign in and are hidden from the rankings." }) : null),
      h("button", { class: "icon", "aria-label": "Close", title: "Close", onclick: closeUser }, "×")),
    h("dl", { class: "facts" }, facts.map(([k, v]) => [h("dt", { text: k }), h("dd", { text: v })])),
    h("div", {}, h("h3", { text: "Signed-in devices (" + u.devices.length + ")" }),
      u.devices.length ? h("ul", {}, u.devices.map((d) => h("li", { text: d.device + " · last used " + ago(d.used) }))) : h("p", { class: "muted", text: "None." })),
    h("div", {}, h("h3", { text: "Recent games" }),
      u.recent.length ? h("table", {}, h("tbody", {}, u.recent.map((g) => h("tr", {},
        h("td", { text: g.mode }), h("td", { text: g.opponents }), h("td", { class: "n", text: g.place ? "#" + g.place + "/" + g.players : "" }),
        h("td", { class: "n", text: g.xp + " XP" }), h("td", { class: "muted", text: ago(g.played_at) })))))
        : h("p", { class: "muted", text: "None." })),
    u.notices.length ? h("div", {}, h("h3", { text: "Told to the player" }), h("ul", { class: "changes" }, u.notices.map((n) => h("li", {},
      n.text ? h("span", { text: n.text.replace(/^The administrators /, "") })
        : h("span", { class: n.coins > 0 || n.xp > 0 ? "plus" : "minus", text: (n.coins > 0 || n.xp > 0 ? "+" : "−") + amounts(n) }),
      " · " + ago(n.at) + " · " + (n.report_at ? "reported" + (n.resolution ? ", " + n.resolution : ", open") : n.seen_at ? "seen" : "not seen yet"))))) : null,
    u.log.length ? h("div", {}, h("h3", { text: "Admin actions" }), h("ul", {}, u.log.map((l) => h("li", { text: ago(l.at) + ": " + l.action })))) : null,
    h("div", { class: "result" }),
    actions].filter(Boolean));
}
function closeUser() {
  if ($("#detail").open) $("#detail").close();
}
// After the dialog closes (× button, Escape or a click outside it), the highlighted row gets the keyboard focus back.
$("#detail").addEventListener("close", () => {
  setTimeout(() => $("#users tbody tr.sel")?.focus({ preventScroll: true }), 0);   // after the browser's own focus return
});
$("#detail").addEventListener("click", (e) => { if (e.target === e.currentTarget) closeUser(); });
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
  try { await post("/api/delete", { id: u.id, confirm: typed }); state.selected = null; closeUser(); await refreshAll(); }
  catch (e) { showResult(h("p", { class: "error", text: e.message })); }
}

// Gift or deduct coins / XP. The player is told the next time they're on a menu page of the app.
function adjust(u) {
  const dlg = $("#adj"), coins = $("#adj-coins"), xp = $("#adj-xp"), reason = $("#adj-reason"), ok = $("#adj-ok");
  let dir = 1;
  $("#adj-title").textContent = "Gift or deduct · " + (u.username ? "@" + u.username : u.name);
  coins.value = xp.value = reason.value = "";
  $("#adj-error").textContent = "";
  const segs = dlg.querySelectorAll(".seg button");
  const update = () => {
    segs.forEach((b) => { const on = Number(b.dataset.dir) === dir; b.classList.toggle("on", on); b.setAttribute("aria-checked", on); });
    const n = { coins: Math.max(0, Math.floor(Number(coins.value) || 0)), xp: Math.max(0, Math.floor(Number(xp.value) || 0)) };
    ok.disabled = !n.coins && !n.xp;
    ok.textContent = dir > 0 ? "Send gift" : "Deduct";
    ok.className = "btn " + (dir > 0 ? "primary" : "danger solid");
    $("#adj-preview").textContent = ok.disabled ? "" : "They'll see: " + (dir > 0 ? "You received " + amounts(n) + " as a gift."
      : "The administrators subtracted " + amounts(n) + ".") + (reason.value.trim() ? " Message: \u201c" + reason.value.trim() + "\u201d" : "")
      + (dir < 0 ? " (They can report it as a mistake.)" : "");
    return n;
  };
  segs.forEach((b) => { b.onclick = () => { dir = Number(b.dataset.dir); update(); }; });
  coins.oninput = xp.oninput = reason.oninput = update;
  update();
  const close = () => dlg.close();
  $("#adj-cancel").onclick = close;
  dlg.oncancel = (e) => { e.preventDefault(); close(); };
  $("#adj-form").onsubmit = async (e) => {
    e.preventDefault();
    const n = update();
    if (ok.disabled) return;
    ok.disabled = true;
    try {
      const r = await post("/api/adjust", { id: u.id, coins: dir * n.coins, xp: dir * n.xp, reason: reason.value });
      close();
      await openUser(u.id); refreshAll();
      const partial = Math.abs(r.coins) !== n.coins || Math.abs(r.xp) !== n.xp;
      showResult(h("p", { text: (r.coins > 0 || r.xp > 0 ? "Sent " : "Deducted ") + amounts(r) + "." +
        (partial ? " They didn't have that much, so only what they had was taken." : "") + " They'll see it next time they're on a menu page." }));
    } catch (err) { $("#adj-error").textContent = err.message; ok.disabled = false; }
  };
  dlg.showModal();
  coins.focus();
}

// ---------------------------------------------------------------------------
// Progress and account forms, all in one dialog (#fd). Each fills the body, says what the player would be told
// (preview) and posts. "Tell the player" is the admin's choice each time; off by default.
// ---------------------------------------------------------------------------
function openForm({ u, title, body = [], okLabel, danger = false, tell = true, told, valid = () => true, send, expect = null }) {
  const dlg = $("#fd"), ok = $("#fd-ok"), tellOn = $("#fd-tell-on"), msg = $("#fd-msg");
  $("#fd-title").textContent = title;
  $("#fd-body").replaceChildren(...body);
  $("#fd-error").textContent = "";
  $("#fd-tell").hidden = !tell;
  tellOn.checked = false;
  msg.value = "";
  ok.textContent = okLabel;
  ok.className = "btn " + (danger ? "danger solid" : "primary");
  let confirmInput = null;
  if (expect) {
    confirmInput = h("input", { autocomplete: "off", spellcheck: "false" });
    $("#fd-body").append(h("label", {}, "Type " + expect + " to confirm", confirmInput));
  }
  const update = () => {
    $("#fd-msg-label").hidden = !tellOn.checked;
    const sentence = tell && tellOn.checked ? told() : "";
    $("#fd-preview").textContent = sentence ? "They'll see: " + sentence + (msg.value.trim() ? " Message: “" + msg.value.trim() + "”" : "") : "";
    ok.disabled = !valid() || (confirmInput && confirmInput.value.trim() !== expect);
  };
  dlg.oninput = dlg.onchange = update;
  update();
  const close = () => dlg.close();
  $("#fd-cancel").onclick = close;
  dlg.oncancel = (e) => { e.preventDefault(); close(); };
  $("#fd-form").onsubmit = async (e) => {
    e.preventDefault();
    update();
    if (ok.disabled) return;
    ok.disabled = true;
    try {
      const r = await send({ tell: tell && tellOn.checked, message: msg.value });
      close();
      await openUser(u.id); refreshAll();
      showResult(h("p", { text: r.done + (r.told ? " They'll be told next time they're on a menu page." : "") }));
    } catch (err) { $("#fd-error").textContent = err.message; ok.disabled = false; }
  };
  dlg.showModal();
  (dlg.querySelector(".fd-body input") || $("#fd-cancel")).focus();
}
const handleOf = (u) => u.username ? "@" + u.username : u.name;
const andList = (a) => a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];

const PARTS = [["words", "Word knowledge", "answers, mastered words, vocabulary size"], ["lessons", "Lessons", "answers and passed tests"],
  ["games", "Rating and game history", "rating back to 1000, games, personal bests"], ["xp", "XP and streak", "total, weekly and daily XP, day streak"],
  ["coins", "Coins", "to 0"], ["libraries", "Libraries", "the app asks for 2 free ones again"], ["saved", "Saved words", "all folders"]];
function resetProgress(u) {
  const boxes = PARTS.map(([id, name, hint]) => [id, name, h("input", { type: "checkbox", value: id })]);
  const allBox = h("input", { type: "checkbox" });
  allBox.onchange = () => boxes.forEach(([, , b]) => (b.checked = allBox.checked));
  const picked = () => boxes.filter(([, , b]) => b.checked);
  const body = [h("p", { class: "muted", text: "Pick what to reset. It can't be undone." }),
    h("label", { class: "check" }, allBox, h("b", { text: "Everything" })),
    ...boxes.map(([id, name, b], i) => h("label", { class: "check" }, b, h("span", {}, name, h("small", { class: "muted", text: PARTS[i][2] }))))];
  openForm({ u, title: "Reset progress · " + handleOf(u), body, okLabel: "Reset", danger: true, expect: "RESET",
    valid: () => { allBox.checked = picked().length === PARTS.length; return picked().length > 0; },
    told: () => picked().length === PARTS.length ? "The administrators reset all your progress."
      : "The administrators reset your " + andList(picked().map(([, name]) => name.toLowerCase().replace("xp", "XP"))) + ".",
    send: async (t) => { const r = await post("/api/reset", { id: u.id, parts: picked().map(([id]) => id), ...t });
      return { ...r, done: "Reset done." }; } });
}

function setValues(u) {
  const fields = [["rating", "Rating", u.rating], ["streak", "Day streak", u.streak], ["coins", "Coins", u.coins], ["xp", "Total XP", u.xp]];
  const inputs = fields.map(([key, label, now]) => [key, label, now, h("input", { type: "number", min: 0, step: 1, inputmode: "numeric", value: now })]);
  const changed = () => inputs.filter(([, , now, el]) => el.value !== "" && Number(el.value) !== now);
  const body = [h("p", { class: "muted", text: "Type the new values. Only the ones you change are saved. Total XP doesn't change this week's or today's ranks." }),
    h("div", { class: "row two" }, inputs.map(([, label, , el]) => h("label", {}, label, el)))];
  openForm({ u, title: "Set values · " + handleOf(u), body, okLabel: "Save",
    valid: () => changed().length > 0,
    told: () => "The administrators changed your " + andList(changed().map(([, label, , el]) => label.toLowerCase().replace("xp", "XP") + " to " + Number(el.value))) + ".",
    send: async (t) => {
      const values = Object.fromEntries(changed().map(([key, , , el]) => [key, Number(el.value)]));
      const r = await post("/api/set", { id: u.id, values, ...t });
      return { ...r, done: "Saved: " + r.changes.map((c) => c.field + " " + c.from + " → " + c.to).join(", ") + "." };
    } });
}

// Libraries: each one is given or taken on its own click (with the same "tell" choice for all of them).
async function manageLibraries(u) {
  let libs;
  try { libs = await get("/api/libraries?id=" + u.id); } catch (e) { return showResult(h("p", { class: "error", text: e.message })); }
  const box = h("div", { class: "libs" });
  const draw = () => {
    const byYear = {};
    libs.forEach((l) => (byYear["Year " + l.year + ", Semester " + l.semester] ||= []).push(l));
    box.replaceChildren(...Object.entries(byYear).flatMap(([y, ls]) => [h("p", { class: "yr", text: y }),
      ...ls.map((l) => h("div", { class: "lib" }, h("span", {}, l.name, l.owned ? h("span", { class: "muted", text: " · owned" }) : null),
        h("button", { type: "button", class: "btn" + (l.owned ? " danger" : ""), onclick: () => toggle(l) }, l.owned ? "Take" : "Give")))]));
  };
  let changedAny = false;
  async function toggle(l) {
    $("#fd-error").textContent = "";
    try {
      await post("/api/library", { id: u.id, subject: l.id, owned: !l.owned, tell: $("#fd-tell-on").checked, message: $("#fd-msg").value });
      l.owned = !l.owned; changedAny = true; draw();
    } catch (e) { $("#fd-error").textContent = e.message; }
  }
  draw();
  openForm({ u, title: "Libraries · " + handleOf(u), body: [h("p", { class: "muted", text: "Give a library for free or take one away. The price of their next library doesn't change. A player left with none picks 2 free ones again." }), box],
    okLabel: "Done",
    told: () => "one message for each library, like “The administrators gave you the " + (libs.find((l) => !l.owned) || libs[0]).name + " library.”",
    send: async () => ({ done: changedAny ? "Libraries updated." : "No change." }) });
  $("#fd-ok").className = "btn";
  // Closed with Cancel or Escape after a change: the details behind still need the new list.
  $("#fd").addEventListener("close", () => { if (changedAny) { openUser(u.id); refreshAll(); } }, { once: true });
}

// Store items and badges (REDESIGN 3.16): give for free, take away (refunding what they paid if ticked),
// or reset the look to the defaults. Like Libraries, each change happens at once.
async function manageLooks(u) {
  let data;
  const load = async () => { data = await get("/api/looks?id=" + u.id); };
  try { await load(); } catch (e) { return showResult(h("p", { class: "error", text: e.message })); }
  const head = h("p", { class: "muted" });
  const refund = h("input", { type: "checkbox" });
  const box = h("div", { class: "libs" });
  const KINDS = [["color", "Avatar colors"], ["icon", "Avatar icons"], ["frame", "Frames"], ["name", "Name colors"], ["nfx", "Name effects"], ["effect", "Win effects"]];
  const date = (t) => new Date(t).toLocaleDateString();
  const how = (x) => !x.at ? "" : (x.paid ? " · bought for " + x.paid + " on " : " · given on ") + date(x.at);
  const row = (label, note, owned, onclick) => h("div", { class: "lib" },
    h("span", {}, label, h("span", { class: "muted", text: note })),
    h("button", { type: "button", class: "btn" + (owned ? " danger" : ""), onclick }, owned ? "Take" : "Give"));
  const draw = () => {
    head.textContent = "Level " + data.level.level + " · " + data.coins.toLocaleString() + " coins. Free items aren't listed: everyone has them.";
    box.replaceChildren(
      ...KINDS.flatMap(([k, title]) => [h("p", { class: "yr", text: title }),
        ...data.items.filter((i) => i.kind === k).map((i) => row(i.label,
          (i.owned ? " · owned" + (i.inUse ? ", in use" : "") + how(i) : " · " + i.price + " coins"), i.owned, () => toggle(i.id, !i.owned)))]),
      h("p", { class: "yr", text: "Badges" }),
      ...data.badges.map((b) => row(b.label,
        (b.has ? " · has it" + (b.shown ? ", shown" : "") + how(b) : b.taken ? " · taken by an admin" : b.store ? " · Store, " + b.price + " coins" : " · milestone"),
        b.has, () => toggle(b.id, !b.has))));
  };
  let changedAny = false;
  async function toggle(id, owned) {
    $("#fd-error").textContent = "";
    try {
      await post("/api/looks/set", { id: u.id, item: id, owned, refund: refund.checked, tell: $("#fd-tell-on").checked, message: $("#fd-msg").value });
      changedAny = true; await load(); draw();
    } catch (e) { $("#fd-error").textContent = e.message; }
  }
  async function resetLook() {
    if (!confirm("Reset " + handleOf(u) + "'s look to the defaults? Their items stay theirs.")) return;
    $("#fd-error").textContent = "";
    try {
      await post("/api/looks/reset", { id: u.id, tell: $("#fd-tell-on").checked, message: $("#fd-msg").value });
      changedAny = true; await load(); draw();
    } catch (e) { $("#fd-error").textContent = e.message; }
  }
  draw();
  openForm({ u, title: "Store items · " + handleOf(u), okLabel: "Done",
    body: [head,
      h("label", { class: "check" }, refund, "When taking an item they bought, give back its price"),
      h("button", { type: "button", class: "btn", onclick: resetLook }, "Reset look to defaults"),
      box],
    told: () => "one message for each change, like “The administrators gave you the Gold ring.”",
    send: async () => ({ done: changedAny ? "Store items updated." : "No change." }) });
  $("#fd-ok").className = "btn";
  $("#fd").addEventListener("close", () => { if (changedAny) { openUser(u.id); refreshAll(); } }, { once: true });
}

function rename(u) {
  const name = h("input", { value: u.name, maxlength: 20 });
  const uname = u.guest ? null : h("input", { value: u.username, maxlength: 20, spellcheck: "false" });
  const nameChanged = () => name.value.replace(/\s+/g, " ").trim() !== u.name;
  const unameChanged = () => uname && uname.value.trim().toLowerCase().replace(/^@/, "") !== u.username;
  const body = [h("label", {}, "Name", name), uname ? h("label", {}, "Username (they sign in with it)", uname) : null].filter(Boolean);
  openForm({ u, title: "Rename · " + handleOf(u), body, okLabel: "Save",
    valid: () => nameChanged() || unameChanged(),
    told: () => {
      const said = [];
      if (nameChanged()) said.push("your name to " + name.value.replace(/\s+/g, " ").trim());
      if (unameChanged()) said.push("your username to @" + uname.value.trim().toLowerCase().replace(/^@/, ""));
      return "The administrators changed " + andList(said) + "." + (unameChanged() ? " Use the new username to sign in." : "");
    },
    send: async (t) => {
      const r = await post("/api/rename", { id: u.id, name: nameChanged() ? name.value : null, username: unameChanged() ? uname.value : null, ...t });
      return { ...r, done: "Saved." + (unameChanged() && !r.told ? " Tell them their new username: they sign in with it." : "") };
    } });
}

function block(u) {
  const reason = h("input", { maxlength: 200, autocomplete: "off", placeholder: "For example: cheating in games" });
  openForm({ u, title: "Block " + handleOf(u) + "?", tell: false, okLabel: "Block", danger: true,
    body: [h("p", { text: "They are signed out on every device, can't sign in, and are hidden from the rankings. Their data stays. You can unblock them later." }),
      h("label", {}, "Reason (shown when they try to sign in, optional)", reason)],
    send: async () => { await post("/api/block", { id: u.id, reason: reason.value }); return { done: "Blocked." }; } });
}
function unblock(u) {
  openForm({ u, title: "Unblock " + handleOf(u) + "?", okLabel: "Unblock",
    body: [h("p", { text: "They can sign in again and show in the rankings." })],
    told: () => "The administrators unblocked your account. Welcome back.",
    send: async (t) => { const r = await post("/api/unblock", { id: u.id, ...t }); return { ...r, done: "Unblocked." }; } });
}

// ---------------------------------------------------------------------------
// Reports: deductions and changes players say were a mistake
// ---------------------------------------------------------------------------
async function loadReports() {
  const rows = await get("/api/reports");
  const body = $("#reports tbody");
  body.replaceChildren(...rows.map((r) => h("tr", {},
    h("td", { text: ago(r.report_at) }),
    h("td", {}, h("b", { text: r.name }), h("span", { class: "handle", text: r.username ? "@" + r.username : "guest" })),
    r.text ? h("td", { class: "wrap", text: r.text.replace(/^The administrators /, "") }) : h("td", { class: "minus", text: "−" + amounts(r) }),
    h("td", { class: "wrap", text: r.reason || "—" }),
    h("td", { class: "wrap", text: r.report_text || "(no message)" }),
    h("td", {}, r.resolved_at ? h("span", { class: "status", text: r.resolution === "refunded" ? "Refunded" : r.text ? "Closed" : "Dismissed" }) : h("div", { class: "row" },
      r.text ? null : h("button", { class: "btn primary", onclick: () => resolveReport(r, true) }, "Refund"),
      h("button", { class: "btn", onclick: () => resolveReport(r, false) }, r.text ? "Close" : "Dismiss"))))));
  if (!rows.length) body.append(h("tr", {}, h("td", { colspan: 6, class: "muted", text: "No reports." })));
}
async function resolveReport(r, refund) {
  const sure = await ask({ title: refund ? "Refund " + amounts(r) + " to " + r.name + "?" : (r.text ? "Close " : "Dismiss ") + r.name + "'s report?",
    text: refund ? "They get it back and are told so." : "Nothing is given back. The report is closed.", okLabel: refund ? "Refund" : "Dismiss" });
  if (sure === null) return;
  try { await post("/api/report/resolve", { id: r.id, refund }); } catch (e) { alert(e.message); }
  loadReports(); loadOverview();
}

// ---------------------------------------------------------------------------
// Feedback: bug reports and suggestions from the app
// ---------------------------------------------------------------------------
async function loadFeedback() {
  const rows = await get("/api/feedback");
  const body = $("#feedback tbody");
  body.replaceChildren(...rows.map((f) => {
    const c = f.context || {};
    const where = [c.where, c.game, c.detail].filter(Boolean).join(" · ");
    const device = [c.device, c.screen].filter(Boolean).join(", ");
    const player = f.deleted
      ? h("td", {}, h("b", { text: f.name }), h("span", { class: "handle", text: "deleted" }))
      : h("td", {}, h("button", { class: "link", onclick: () => openUser(f.user_id) }, h("b", { text: f.name })),
        h("span", { class: "handle", text: f.username ? "@" + f.username : "guest" }));
    return h("tr", { class: f.done_at ? "done" : "" },
      h("td", { title: fmtDate(f.at), text: ago(f.at) }),
      player,
      h("td", {}, h("span", { class: "kind " + f.kind, text: f.kind === "idea" ? "Suggestion" : "Bug" })),
      h("td", { class: "wrap" }, h("div", { text: f.text }),
        f.reply ? h("div", { class: "reply small" }, h("span", { class: "muted", text: "Your reply · " + ago(f.reply_at) + ": " }), f.reply) : null),
      h("td", { class: "wrap small" }, h("div", { text: where || "—" }), device ? h("div", { class: "muted", text: device }) : null),
      h("td", {}, h("div", { class: "row" },
        f.done_at ? h("span", { class: "status", text: "Done" }) : h("button", { class: "btn", onclick: () => closeFeedback(f, true) }, "Done"),
        !f.reply && !f.deleted ? h("button", { class: "btn primary", onclick: () => replyFeedback(f) }, "Reply…") : null,
        f.done_at ? h("button", { class: "btn", onclick: () => closeFeedback(f, false) }, "Reopen") : null)));
  }));
  if (!rows.length) body.append(h("tr", {}, h("td", { colspan: 6, class: "muted", text: "No feedback yet." })));
}
async function closeFeedback(f, done) {
  try { await post("/api/feedback/close", { id: f.id, done }); } catch (e) { alert(e.message); }
  loadFeedback(); loadOverview();
}
function replyFeedback(f) {
  const dlg = $("#fb-dlg"), area = $("#fb-reply"), ok = $("#fb-ok");
  $("#fb-title").textContent = "Reply to " + f.name;
  $("#fb-quote").textContent = f.text;
  $("#fb-error").textContent = "";
  area.value = "";
  ok.disabled = true;
  area.oninput = () => { ok.disabled = !area.value.trim(); };
  const done = () => dlg.close();
  $("#fb-cancel").onclick = done;
  dlg.oncancel = (e) => { e.preventDefault(); done(); };
  $("#fb-form").onsubmit = async (e) => {
    e.preventDefault();
    if (ok.disabled) return;
    ok.disabled = true;
    try {
      await post("/api/feedback/close", { id: f.id, done: true, reply: area.value });
      done(); loadFeedback(); loadOverview();
    } catch (err) { $("#fb-error").textContent = err.message; ok.disabled = false; }
  };
  dlg.showModal();
  area.focus();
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
  for (const v of ["dash", "users", "reports", "feedback", "log"]) $("#" + v + "-view").hidden = b.dataset.view !== v;
  if (b.dataset.view === "log") loadLog();
  if (b.dataset.view === "users") loadUsers();
  if (b.dataset.view === "reports") loadReports();
  if (b.dataset.view === "feedback") loadFeedback();
  if (b.dataset.view === "dash") loadCharts();
}));
document.querySelectorAll("#dash-view .seg button").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll("#dash-view .seg button").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b); });
  onlineRange = b.dataset.range;
  drawCharts();
}));
let resizeTimer = 0;
addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(drawCharts, 120); });
document.querySelectorAll("#users-view .seg button").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll("#users-view .seg button").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b); });
  state.kind = b.dataset.kind;
  loadUsers();
}));
$("#q").addEventListener("input", (e) => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => { state.q = e.target.value.trim(); loadUsers(); }, 200);
});
$("#more").addEventListener("click", () => loadUsers(true));


Promise.all([refreshAll(), loadCharts()]).catch((e) => document.body.prepend(h("p", { class: "error", text: e.message })));
setInterval(() => {
  loadOverview().catch(() => {});
  if (!$("#dash-view").hidden) loadCharts().catch(() => {});
  if (!$("#feedback-view").hidden && !$("#fb-dlg").open) loadFeedback().catch(() => {});
}, 60000);
// New players appear without reloading the page (the list refreshes every 30 s while it is shown).
setInterval(() => { if (!$("#users-view").hidden && state.rows.length <= 50) loadUsers().catch(() => {}); }, 30000);
