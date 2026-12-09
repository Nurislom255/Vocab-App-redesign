// template.js - problem questions with new numbers on every attempt.
//
// A problem in a lesson's "## Final test" has a "Given:" line. Every [[formula]] in its text, options and "Why"
// is worked out from the drawn values, so each attempt has different numbers and different right answers.
//
//   ### For $f(x) = [[a]]x^2$, what is $f'([[b]])$?
//   Given: a = 2..5; b = -4..4 not 0
//   Require: a != abs(b)                        (optional, any number of lines: draw again until true)
//   - [x] $[[2*a*b]]$
//   - [ ] $[[a*b^2]]$                           (each wrong option = a typical mistake)
//   - [ ] $[[2*a]]$
//   Why: $f'(x) = [[2*a]]x$, so $f'([[b]]) = [[2*a*b]]$.
//
// Values:   name = 2..9            whole numbers from 2 to 9
//           name = 0..20 step 5    0, 5, 10, 15 or 20
//           name = -4..4 not 0     skip some values
//           name = one of 2, 5, 10 / one of "sum", "product"
//           name = a*b + 1         worked out from earlier values
// Formulas: + - * / % ^, ( ), comparisons, and/or, abs sqrt round(x, digits) floor ceil min max gcd,
//           sin cos tan exp ln log10, the constants pi and e,
//           if(condition, a, b), pick(i, first, second, ...) (i counts from 0), "text" + value joins text.
// For tidy math:  frac(a, b)   a/b as a reduced LaTeX fraction: frac(4, 6) -> \dfrac{2}{3}, frac(6, 3) -> 2
//                 co(a)        a coefficient: co(1) -> "", co(-1) -> "-", co(3) -> 3   (for $[[co(a)]]x^2$)
//                 cofrac(a, b) the same for a fraction: cofrac(1, 3) -> \dfrac{1}{3}, cofrac(3, 3) -> ""
// A bracket right before a fill-in is fine: $[[[a]], [[b]]]$ gives [2, 5].
// [[+x]] writes the sign with a space ("+ 3" or "- 3"), for terms like $x [[+b]]$.
// Numbers print as whole numbers, or with up to 3 decimals.
// No JavaScript is ever run from a lesson file: formulas go through the small parser below.
// Drafted with help from Claude (AI); reviewed and modified by the team.
"use strict";

// ---------------------------------------------------------------------------
// Formula parser and evaluator
// ---------------------------------------------------------------------------
const FUNCS = {
  abs: Math.abs, sqrt: Math.sqrt, floor: Math.floor, ceil: Math.ceil, min: Math.min, max: Math.max,
  round: (x, d = 0) => { const f = 10 ** d; return Math.round(x * f) / f; },
  gcd: (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; },
  sin: Math.sin, cos: Math.cos, tan: Math.tan, exp: Math.exp, ln: Math.log, log10: Math.log10,
  frac: (a, b) => fracTex(a, b),
  co: (a) => (a === 1 ? "" : a === -1 ? "-" : format(a)),
  cofrac: (a, b) => { const f = fracTex(a, b); return f === "1" ? "" : f === "-1" ? "-" : f; },
};
const CONSTS = { pi: Math.PI, e: Math.E };

function fracTex(a, b) {
  if (!Number.isInteger(a) || !Number.isInteger(b) || b === 0) throw new Error(`frac needs whole numbers, got ${a}, ${b}`);
  const g = FUNCS.gcd(a, b) || 1;
  let n = a / g, d = b / g;
  if (d < 0) { n = -n; d = -d; }
  if (d === 1) return String(n);
  return (n < 0 ? "-" : "") + `\\dfrac{${Math.abs(n)}}{${d}}`;
}

function tokenize(src) {
  const out = [], re = /\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|([A-Za-z_]\w*)|(<=|>=|==|!=|[-+*/%^(),<>]))/y;
  let m;
  re.lastIndex = 0;
  while (re.lastIndex < src.length) {
    const at = re.lastIndex;
    if (!(m = re.exec(src))) {
      if (/^\s*$/.test(src.slice(at))) break;
      throw new Error(`can't read "${src.slice(at).trim()}" in [${src}]`);
    }
    if (m[1]) out.push({ t: "num", v: Number(m[1]) });
    else if (m[2]) out.push({ t: "str", v: m[2].slice(1, -1) });
    else if (m[3]) out.push({ t: "name", v: m[3] });
    else out.push({ t: "op", v: m[4] });
  }
  return out;
}

function evaluate(src, vars) {
  const toks = tokenize(String(src));
  let i = 0;
  const peek = () => toks[i], isOp = (v) => toks[i] && toks[i].t === "op" && toks[i].v === v;
  const isWord = (v) => toks[i] && toks[i].t === "name" && toks[i].v === v;
  const expect = (v) => { if (!isOp(v)) throw new Error(`expected "${v}" in [${src}]`); i++; };

  function or() { let a = and(); while (isWord("or")) { i++; const b = and(); a = a || b; } return a; }
  function and() { let a = cmp(); while (isWord("and")) { i++; const b = cmp(); a = a && b; } return a; }
  function cmp() {
    const a = add();
    for (const op of ["<=", ">=", "==", "!=", "<", ">"]) if (isOp(op)) {
      i++; const b = add();
      return { "<=": a <= b, ">=": a >= b, "==": Math.abs(a - b) < 1e-9, "!=": Math.abs(a - b) >= 1e-9, "<": a < b, ">": a > b }[op];
    }
    return a;
  }
  function add() {
    let a = mul();
    while (isOp("+") || isOp("-")) { const op = toks[i++].v, b = mul(); a = op === "+" ? a + b : a - b; }
    return a;
  }
  function mul() {
    let a = unary();
    while (isOp("*") || isOp("/") || isOp("%")) {
      const op = toks[i++].v, b = unary();
      a = op === "*" ? a * b : op === "/" ? a / b : ((a % b) + b) % b;
    }
    return a;
  }
  function unary() { if (isOp("-")) { i++; return -unary(); } if (isOp("+")) { i++; return unary(); } return pow(); }
  function pow() { const a = atom(); if (isOp("^")) { i++; return a ** unary(); } return a; }
  function args() {
    expect("(");
    const list = [];
    if (!isOp(")")) { list.push(or()); while (isOp(",")) { i++; list.push(or()); } }
    expect(")");
    return list;
  }
  function atom() {
    const t = peek();
    if (!t) throw new Error(`unfinished formula [${src}]`);
    if (t.t === "num" || t.t === "str") { i++; return t.v; }
    if (isOp("(")) { i++; const v = or(); expect(")"); return v; }
    if (t.t === "name") {
      i++;
      if (isOp("(")) {
        const a = args();
        if (t.v === "pick") { if (!(a[0] >= 0 && a[0] < a.length - 1)) throw new Error(`pick index out of range in [${src}]`); return a[1 + Math.floor(a[0])]; }
        if (t.v === "if") return a[0] ? a[1] : a[2];
        if (!FUNCS[t.v]) throw new Error(`unknown function "${t.v}" in [${src}]`);
        return FUNCS[t.v](...a);
      }
      if (!(t.v in vars)) { if (t.v in CONSTS) return CONSTS[t.v]; throw new Error(`unknown value "${t.v}" in [${src}]`); }
      return vars[t.v];
    }
    throw new Error(`unexpected "${t.v}" in [${src}]`);
  }
  const v = or();
  if (i < toks.length) throw new Error(`unexpected "${toks[i].v}" in [${src}]`);
  return v;
}

// ---------------------------------------------------------------------------
// Drawing values and filling in a question
// ---------------------------------------------------------------------------
function parseGiven(line) {
  return line.split(";").map((part) => part.trim()).filter(Boolean).map((part) => {
    const m = part.match(/^([A-Za-z_]\w*)\s*=\s*(.+)$/);
    if (!m) throw new Error(`can't read "${part}" (use name = ...)`);
    const [, name, spec] = m;
    const range = spec.match(/^(-?\d+)\s*\.\.\s*(-?\d+)(?:\s+step\s+(\d+))?(?:\s+not\s+(.+))?$/);
    if (range) {
      const [lo, hi, step] = [Number(range[1]), Number(range[2]), Number(range[3] || 1)];
      const not = range[4] ? range[4].split(",").map((x) => Number(x.trim())) : [];
      const values = [];
      for (let v = lo; v <= hi; v += step) if (!not.includes(v)) values.push(v);
      if (!values.length) throw new Error(`"${part}" has no values`);
      return { name, values };
    }
    const one = spec.match(/^one of\s+(.+)$/);
    if (one) return { name, choices: one[1] };
    return { name, formula: spec };
  });
}

function splitTopLevel(s) {
  const out = [];
  let depth = 0, cur = "", inStr = false;
  for (const ch of s) {
    if (ch === '"') inStr = !inStr;
    if (!inStr && ch === "(") depth++;
    if (!inStr && ch === ")") depth--;
    if (!inStr && depth === 0 && ch === ",") { out.push(cur); cur = ""; } else cur += ch;
  }
  out.push(cur);
  return out.map((x) => x.trim());
}

function draw(given) {
  const vars = {};
  for (const g of given) {
    if (g.values) vars[g.name] = g.values[Math.floor(Math.random() * g.values.length)];
    else if (g.choices) { const c = splitTopLevel(g.choices); vars[g.name] = evaluate(c[Math.floor(Math.random() * c.length)], vars); }
    else vars[g.name] = evaluate(g.formula, vars);
  }
  return vars;
}

function format(v) {
  if (typeof v === "string") return v;
  if (typeof v === "boolean") return v ? "true" : "false";
  if (!Number.isFinite(v)) throw new Error("a formula gave " + v);
  const r = Math.round(v * 1000) / 1000;
  return Object.is(r, -0) ? "0" : String(r);
}

function fill(text, vars) {
  return text.replace(/\[\[(?!\[)(\+?)([\s\S]+?)\]\]/g, (_, signed, src) => {
    const v = evaluate(src, vars);
    if (!signed) return format(v);
    return (v < 0 ? "- " : "+ ") + format(Math.abs(v));
  });
}

// One question with fresh numbers. Draws again (up to 300 times) until every "Require:" holds
// and all options come out different.
function instance(q, tries = 300) {
  const given = parseGiven(q.given);
  let lastError = "options came out the same";
  for (let t = 0; t < tries; t++) {
    const vars = draw(given);
    if (!q.require.every((r) => evaluate(r, vars))) { lastError = "no draw met Require"; continue; }
    const options = q.options.map((o) => fill(o, vars));
    const norm = options.map((o) => o.replace(/\s+/g, ""));
    if (new Set(norm).size !== norm.length) continue;
    return { text: fill(q.text, vars), options, answer: q.answer, why: fill(q.why, vars), vars };
  }
  throw new Error(lastError);
}

module.exports = { evaluate, parseGiven, instance, fill, format };
