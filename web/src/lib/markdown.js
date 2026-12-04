// markdown.js - turns lesson Markdown into HTML, with LaTeX math rendered by KaTeX.
// Math: $...$ inline, $$...$$ on its own line. Code (```...``` and `...`) is left alone, even if it has $ signs.
// Lesson files are written by the team, so the HTML is trusted.
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { Marked } from "marked";
import katex from "katex";

const marked = new Marked({ gfm: true, breaks: false });

// Placeholders use characters that never appear in lessons and that Markdown leaves untouched.
const CODE = (i) => `\u0001C${i}\u0001`, MATH = (i) => `\u0002M${i}\u0002`;

function tex(src, display) {
  try { return katex.renderToString(src, { displayMode: display, throwOnError: false, output: "htmlAndMathml" }); }
  catch { return `<code>${src}</code>`; }
}

export function renderMarkdown(md) {
  if (!md) return "";
  const code = [], math = [];
  let s = md.replace(/```[\s\S]*?```|`[^`\n]+`/g, (m) => { code.push(m); return CODE(code.length - 1); });
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => { math.push(tex(t.trim(), true)); return MATH(math.length - 1); });
  s = s.replace(/\$([^$\n]+?)\$/g, (_, t) => { math.push(tex(t, false)); return MATH(math.length - 1); });
  s = s.replace(/\u0001C(\d+)\u0001/g, (_, i) => code[i]);
  let html = marked.parse(s);
  html = html.replace(/\u0002M(\d+)\u0002/g, (_, i) => math[i]);
  return html;
}

// For one line (questions and options): Markdown without the surrounding paragraph.
export function renderInline(md) {
  return renderMarkdown(md).replace(/^<p>([\s\S]*)<\/p>\s*$/, "$1");
}
