// live.js - live streams (Server-Sent Events) per player, plus connection-delay pings.
// A player can have several tabs open; every tab gets the same events.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const crypto = require("crypto");

const players = new Map();     // userId -> { conns: Set(res), pings: Map(id -> sentAt), rtts: [] }
const onDisconnect = [];   // listeners, called with the userId when their last tab closes

function open(userId, req, res) {
  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive",
    "X-Accel-Buffering": "no",
  });
  let p = players.get(userId);
  if (!p) { p = { conns: new Set(), pings: new Map(), rtts: [] }; players.set(userId, p); }
  p.conns.add(res);
  res.write("event: hello\ndata: {}\n\n");
  req.on("close", () => {
    p.conns.delete(res);
    if (!p.conns.size && players.get(userId) === p) {
      players.delete(userId);
      onDisconnect.forEach((fn) => fn(userId));
    }
  });
}

// Sends an event to every open tab and returns the time it was written (used as "question shown").
function send(userId, event, data) {
  const p = players.get(userId);
  if (!p || !p.conns.size) return null;
  const msg = "event: " + event + "\ndata: " + JSON.stringify(data) + "\n\n";
  for (const res of p.conns) res.write(msg);
  return Date.now();
}

function isOnline(userId) {
  return players.has(userId);
}

// Round trip = server sends "ping" down the stream, browser answers with POST /api/pong.
function pong(userId, id) {
  const p = players.get(userId);
  if (!p || !p.pings.has(id)) return;
  p.rtts.push(Date.now() - p.pings.get(id));
  p.pings.delete(id);
  if (p.rtts.length > 7) p.rtts.shift();
}

// Median of the last few pings; 300 ms until we have a measurement.
function rtt(userId) {
  const p = players.get(userId);
  if (!p || !p.rtts.length) return 300;
  const sorted = [...p.rtts].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

setInterval(() => {
  for (const [userId, p] of players) {
    const id = crypto.randomBytes(4).toString("hex");
    p.pings.set(id, Date.now());
    if (p.pings.size > 10) p.pings.delete(p.pings.keys().next().value);
    send(userId, "ping", { id });
  }
}, 4000).unref();

module.exports = { open, send, isOnline, onlineCount: () => players.size, pong, rtt, setOnDisconnect: (fn) => { onDisconnect.push(fn); } };
