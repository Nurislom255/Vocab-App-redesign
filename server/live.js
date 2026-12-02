// live.js - one live stream (Server-Sent Events) per signed-in browser, plus connection-delay pings.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const crypto = require("crypto");

const streams = new Map();     // userId -> { res, pings: Map(id -> sentAt), rtts: [] }
let onDisconnect = () => {};

function open(userId, req, res) {
  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive",
    "X-Accel-Buffering": "no",
  });
  const old = streams.get(userId);
  if (old) old.res.end();                       // only the newest tab stays live
  const entry = { res, pings: new Map(), rtts: old ? old.rtts : [] };
  streams.set(userId, entry);
  send(userId, "hello", { t: Date.now() });
  req.on("close", () => {
    if (streams.get(userId) === entry) {
      streams.delete(userId);
      onDisconnect(userId);
    }
  });
}

// Sends an event and returns the time it was written (used as "question shown" on the server side).
function send(userId, event, data) {
  const s = streams.get(userId);
  if (!s) return null;
  s.res.write("event: " + event + "\ndata: " + JSON.stringify(data) + "\n\n");
  return Date.now();
}

function isOnline(userId) {
  return streams.has(userId);
}

// Round trip = server sends "ping" down the stream, browser answers with POST /api/pong.
// The server measures it itself, so a player can't report a fake value.
function pong(userId, id) {
  const s = streams.get(userId);
  if (!s || !s.pings.has(id)) return;
  const rtt = Date.now() - s.pings.get(id);
  s.pings.delete(id);
  s.rtts.push(rtt);
  if (s.rtts.length > 7) s.rtts.shift();
}

// Median of the last few pings; 300 ms until we have a measurement.
function rtt(userId) {
  const s = streams.get(userId);
  if (!s || !s.rtts.length) return 300;
  const sorted = [...s.rtts].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

setInterval(() => {
  for (const [userId, s] of streams) {
    const id = crypto.randomBytes(4).toString("hex");
    s.pings.set(id, Date.now());
    if (s.pings.size > 10) s.pings.delete(s.pings.keys().next().value);
    send(userId, "ping", { id });
  }
}, 4000);

module.exports = { open, send, isOnline, pong, rtt, setOnDisconnect: (fn) => { onDisconnect = fn; } };
