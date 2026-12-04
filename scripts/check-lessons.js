// check-lessons.js - the automatic checks for lesson files: "pnpm check:lessons".
// Checks the template rules (server/lessons.js), that every piece of LaTeX renders with KaTeX, and runs every
// final-test problem (new numbers each attempt, server/template.js) many times to catch bad draws:
// options that come out the same, numbers that aren't finite, or math that doesn't render.
// Prints one line per lesson and exits with 1 if any lesson has a problem.
// Add --show to print a few sample draws of every problem.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

const katex = require("katex");
const T = require("../server/template");
const { loadAll } = require("../server/lessons");

const RUNS = 400;
const show = process.argv.includes("--show");

function mathProblems(texts) {
  const text = texts.join("\n").replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  const out = new Set();
  const display = [...text.matchAll(/\$\$([\s\S]+?)\$\$/g)].map((m) => [m[1], true]);
  const inline = [...text.replace(/\$\$[\s\S]+?\$\$/g, "").matchAll(/\$([^$\n]+?)\$/g)].map((m) => [m[1], false]);
  for (const [tex, d] of [...display, ...inline]) {
    try { katex.renderToString(tex, { displayMode: d, throwOnError: true }); }
    catch (e) { out.add("LaTeX: " + e.message.split("\n")[0]); }
  }
  return [...out];
}

const plain = (q) => [q.text, ...q.options, q.why];

const lessons = loadAll();
let bad = 0;
for (const l of lessons) {
  const problems = [...l.problems];
  if (!problems.length) {
    problems.push(...mathProblems([l.body, ...l.questions.flatMap(plain), ...l.test.filter((q) => !q.given).flatMap(plain)]));
    for (const q of l.test.filter((q) => q.given)) {
      const seen = new Set(), issues = new Set(), samples = [];
      for (let i = 0; i < RUNS; i++) {
        try {
          const x = T.instance(q);
          const key = x.text + "|" + x.options.join("|");
          if (!seen.has(key)) {
            seen.add(key);
            if (seen.size <= 25) for (const m of mathProblems(plain(x))) issues.add(m);
            if (samples.length < 3) samples.push(x);
          }
          if (/NaN|Infinity|undefined/.test(key)) issues.add("a draw printed NaN/Infinity/undefined");
        } catch (e) { issues.add(e.message); }
      }
      if (seen.size < 4) issues.add(`only ${seen.size} different versions; widen the ranges`);
      for (const m of issues) problems.push(`problem "${q.text.slice(0, 40)}…": ${m}`);
      if (show) {
        console.log(`  ~ ${q.text.slice(0, 70)}  (${seen.size} versions)`);
        for (const x of samples) console.log(`      ${x.text}\n        right: ${x.options[x.answer]} | wrong: ${x.options.filter((_, i) => i !== x.answer).join(" | ")}`);
      }
    }
  }
  if (problems.length) bad++;
  const nProb = l.test.filter((q) => q.given).length;
  console.log(`${problems.length ? "✗" : "✓"} ${l.id}  (${l.tier}, ${l.words ?? "?"} words, ${l.questions.length} check, test: ${nProb} problems + ${l.test.length - nProb} theory in pool)`);
  for (const p of problems) console.log("    - " + p);
}
console.log(`\n${lessons.length} lessons, ${bad} with problems.`);
process.exit(bad ? 1 : 0);
