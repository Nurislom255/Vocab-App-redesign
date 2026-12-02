// learn.js - Learn Subjects: flashcards with spaced repetition, and a practice quiz per library.
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { state, api, attempt, el, icon, coinChip, toast, refreshUser, plural } from "../core.js";

export async function learnView(main) {
  const lib = await api("/api/library");
  const mine = lib.subjects.filter((s) => s.unlocked);
  main.replaceChildren(el("div", { class: "page" },
    el("header", { class: "page-head" }, el("div", null, el("h1", null, "Learn subjects"),
      el("p", { class: "lead" }, "Flashcards bring back the words you miss sooner and the ones you know later. The practice quiz earns coins."))),
    el("div", { class: "lib-grid" }, mine.map((s) => el("article", { class: "lib-card" },
      el("div", { class: "lc-top" }, el("h3", null, s.name)),
      el("p", { class: "muted small" }, s.mastered + " of " + s.words + " mastered"),
      el("div", { class: "bar good" }, el("i", { style: { width: Math.max(2, (100 * s.mastered) / s.words) + "%" } })),
      el("div", { class: "row gap" },
        el("a", { class: "btn small primary", href: "#/cards/" + s.id }, icon("cards", 15), "Flashcards"),
        el("a", { class: "btn small", href: "#/quiz/" + s.id }, icon("bolt", 15), "Practice quiz"))))),
    lib.subjects.length > mine.length ? el("p", { class: "muted" }, "More libraries: ", el("a", { href: "#/library" }, "unlock them with coins"), ".") : null));
}

// ---------------------------------------------------------------------------
// Flashcards
// ---------------------------------------------------------------------------
export async function flashcardsView(main, subjectId) {
  const data = await api("/api/learn?subject=" + encodeURIComponent(subjectId));
  let i = 0, knew = 0, again = 0, flipped = false;
  const stage = el("div", { class: "fc-stage" });

  function onKey(e) {
    if (e.target.tagName === "INPUT") return;
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); }
    if (flipped && (e.key === "1" || e.key === "ArrowLeft")) answer(false);
    if (flipped && (e.key === "2" || e.key === "ArrowRight")) answer(true);
  }
  document.addEventListener("keydown", onKey);

  function flip() {
    flipped = !flipped;
    stage.querySelector(".fc")?.classList.toggle("flipped", flipped);
    draw(false);
  }
  async function answer(k) {
    const card = data.cards[i];
    const r = await attempt("/api/learn/review", { id: card.uuid, knew: k });
    if (!r) return;
    k ? knew++ : again++;
    i++; flipped = false;
    draw(true);
  }
  function draw(rebuild) {
    if (i >= data.cards.length) {
      stage.replaceChildren(el("div", { class: "panel center" },
        el("h2", null, data.cards.length ? "Session done" : "Nothing to review right now"),
        data.cards.length ? el("p", { class: "lead" }, "You knew " + knew + " and will see " + plural(again, "word") + " again soon.")
          : el("p", { class: "lead" }, "Every word in this library is scheduled for later. Come back tomorrow, or try the practice quiz."),
        el("div", { class: "row gap center" },
          el("a", { class: "btn primary", href: "#/quiz/" + subjectId }, "Practice quiz"),
          el("button", { class: "btn", onclick: () => flashcardsView(main, subjectId) }, "Another round"))));
      refreshUser();
      return;
    }
    const c = data.cards[i];
    if (rebuild || !stage.querySelector(".fc")) {
      stage.replaceChildren(
        el("div", { class: "fc-progress" }, el("span", null, (i + 1) + " / " + data.cards.length),
          el("div", { class: "bar good" }, el("i", { style: { width: (100 * i) / data.cards.length + "%" } })),
          el("span", { class: "muted small" }, c.box ? "Review" : "New")),
        el("button", { class: "fc", onclick: flip, "aria-label": "Flip card" },
          el("div", { class: "fc-inner" },
            el("div", { class: "fc-face front index-card" }, el("span", { class: "ic-subject" }, data.subject.name),
              el("span", { class: "fc-word" }, c.word), el("span", { class: "fc-pos" }, c.pos), el("span", { class: "muted small fc-hint" }, "Tap or press Space to flip")),
            el("div", { class: "fc-face back index-card" }, el("span", { class: "ic-subject" }, c.word + " · " + c.pos),
              el("p", { class: "fc-def" }, c.definitions[0]), c.examples[0] ? el("p", { class: "fc-ex" }, "“" + c.examples[0] + "”") : null))),
        el("div", { class: "fc-actions" }));
    }
    const actions = stage.querySelector(".fc-actions");
    actions.replaceChildren(...(flipped
      ? [el("button", { class: "btn again", onclick: () => answer(false) }, "Didn't know", el("kbd", null, "1")),
         el("button", { class: "btn primary", onclick: () => answer(true) }, "Knew it", el("kbd", null, "2"))]
      : [el("button", { class: "btn", onclick: flip }, "Show the meaning", el("kbd", null, "Space"))]));
  }
  main.replaceChildren(el("div", { class: "page narrow" },
    el("a", { class: "back", href: "#/learn" }, icon("back", 16), "Learn"),
    el("h1", null, data.subject.name),
    el("p", { class: "lead" }, data.dueCount + " due for review · " + data.newCount + " new · " + data.laterCount + " scheduled later"),
    stage));
  draw(true);
  return () => document.removeEventListener("keydown", onKey);
}

// ---------------------------------------------------------------------------
// Practice quiz (console-game rules: 15 s, coins, hints)
// ---------------------------------------------------------------------------
export async function quizView(main, subjectId) {
  const info = await api("/api/solo/start", { subject: subjectId });
  const box = el("div", { class: "quiz-box" });
  let shownAt = 0, tick = null, q = null;

  main.replaceChildren(el("div", { class: "page narrow" },
    el("a", { class: "back", href: "#/learn" }, icon("back", 16), "Learn"),
    el("h1", null, "Practice: " + info.subject),
    el("p", { class: "lead" }, "Answer within 15 s for 10 coins, within 5 s for 15. Hints cost coins."),
    box));

  async function next() {
    q = await attempt("/api/solo/next", {});
    if (!q) return;
    draw();
    requestAnimationFrame(() => { shownAt = performance.now(); });
    clearInterval(tick);
    tick = setInterval(() => {
      const left = Math.max(0, q.limitMs - (performance.now() - shownAt));
      const b = box.querySelector(".timer i");
      if (b) b.style.transform = "scaleX(" + left / q.limitMs + ")";
      box.querySelector(".timer")?.classList.toggle("hurry", left < 5000);
    }, 100);
  }

  function draw(result) {
    const opts = el("div", { class: "options" }, q.options.map((o) => {
      let cls = "option";
      if (o.removed) cls += " removed";
      if (result && o.id === result.answer) cls += " correct";
      if (result && o.id === result.choice && !result.correct) cls += " wrong";
      return el("button", { class: cls, disabled: !!result || o.removed, onclick: () => choose(o.id) }, o.text);
    }));
    box.replaceChildren(...[
      el("div", { class: "quiz-top" }, el("span", null, "Question " + q.number + " of " + q.total), coinChip(state.user.coins)),
      el("div", { class: "index-card question-card" }, el("span", { class: "ic-subject" }, "Which word matches this definition?"),
        el("p", { class: "qc-def" }, q.definition), q.letter ? el("p", { class: "qc-letter" }, "Starts with “" + q.letter + "”") : null),
      result ? null : el("div", { class: "timer" }, el("i")),
      opts,
      result ? el("div", { class: "result " + (result.correct ? "good" : "bad") },
          el("p", { class: "result-line" }, result.correct
            ? (result.coins ? "Correct in " + result.seconds + " s. +" + result.coins + " coins" : "Correct, but over 15 s, so no coins.")
            : "Not quite. It was " + result.card.word + "."),
          result.card.examples[0] ? el("p", { class: "muted" }, "“" + result.card.examples[0] + "”") : null,
          result.summary ? summary(result.summary) : el("button", { class: "btn primary", onclick: next }, "Next question", icon("arrow", 16)))
        : el("div", { class: "hints" },
          el("button", { class: "btn small", disabled: !!q.letter, onclick: () => hint("letter") }, "First letter", coinChip(3)),
          el("button", { class: "btn small", disabled: q.options.some((o) => o.removed), onclick: () => hint("half") }, "Remove two", coinChip(5)))].filter(Boolean));
  }

  async function hint(type) {
    const r = await attempt("/api/solo/hint", { type });
    if (!r) return;
    q = r;
    await refreshUser();
    draw();
  }

  async function choose(id) {
    const ms = Math.round(performance.now() - shownAt);
    clearInterval(tick);
    const r = await attempt("/api/solo/answer", { choice: id, ms });
    if (!r) return;
    r.choice = id;
    await refreshUser();
    draw(r);
  }

  function summary(s) {
    return el("div", { class: "panel center" },
      el("h2", null, s.correct + " of " + s.total + " right"),
      el("p", { class: "lead" }, "You earned ", coinChip(s.coins), " and " + s.xp + " XP." + (s.perfect ? " Perfect round bonus included!" : "")),
      el("div", { class: "row gap center" },
        el("button", { class: "btn primary", onclick: () => quizView(main, subjectId) }, "Play again"),
        el("a", { class: "btn", href: "#/cards/" + subjectId }, "Flashcards"),
        el("a", { class: "btn", href: "#/" }, "Home")));
  }

  next();
  return () => clearInterval(tick);
}
