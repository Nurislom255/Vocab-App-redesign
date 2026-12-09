// dev.js - starts the API server (:3000) and the Vite dev server (:5173) together.
// Open http://localhost:5173 while developing. Ctrl+C stops both.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";
const { spawn } = require("child_process");
const path = require("path");

const root = path.join(__dirname, "..");
const vite = path.join(root, "node_modules", "vite", "bin", "vite.js");
const procs = [
  spawn(process.execPath, ["--no-warnings", "--watch", "server.js"], { cwd: root, stdio: "inherit" }),
  spawn(process.execPath, [vite], { cwd: root, stdio: "inherit" }),
];
const stop = () => { procs.forEach((p) => p.kill()); process.exit(0); };
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
procs.forEach((p) => p.on("exit", (code) => { if (code) stop(); }));
