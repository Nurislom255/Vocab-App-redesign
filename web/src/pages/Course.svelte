<!-- Course.svelte - one course: its lessons grouped by syllabus week.
     A lesson counts as finished once its final test is passed; that is what the progress bar shows.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import { resource, go, plural, MAJORS, chooseMajor, courseWhen } from "../lib/app.svelte.js";
  import { quizPrefs, saveQuizPrefs, quizFrom } from "../lib/quizPrefs.svelte.js";

  let { id } = $props();
  const path = "/api/course?id=" + encodeURIComponent(id);
  let course = $state(resource(path));
  let picking = $state(false);
  async function pickMajor(m) {
    picking = true;
    if (await chooseMajor(m)) course = resource(path);
    picking = false;
  }
  const all = $derived(course.data && !course.data.needsMajor ? course.data.weeks.flatMap((w) => w.lessons) : []);
  const passed = $derived(all.filter((l) => l.passed).length);
  const href = (lessonId) => "#/learn/" + lessonId;
  import("./Lesson.svelte");   // warm up the lesson screen (and its math renderer) while the list shows
  const TIER = { short: "Quick lesson", full: "Quick lesson", hard: "Full lesson" };

  function quiz() {
    quizPrefs.from = "courses"; quizPrefs.courses = [id]; saveQuizPrefs();
    quizFrom("#/learn/" + id, course.data?.name ?? "Course");
    go("#/play/quiz/go");
  }
</script>

<div class="page narrow">
  <a class="crumb" href="#/learn"><Icon name="back" size={16} />Learn</a>
  {#if course.error}
    <div class="card empty"><p>{course.error}</p><a class="btn" href="#/learn">Back to Learn</a></div>
  {:else}
    <header class="page-head">
      {#if course.data}<span class="when">{courseWhen(course.data)}</span>{/if}
      <h1>{course.data?.name ?? " "}</h1>
      <p class="muted">
        {#if course.data && all.length}{passed} of {plural(all.length, "lesson")} finished{/if}
      </p>
      {#if all.length}<div class="bar top-bar"><i style="width: {(100 * passed) / all.length}%"></i></div>{/if}
    </header>

    {#if course.data?.needsMajor}
      <div class="card major" in:fly={{ y: 10, duration: 380, easing: cubicOut }}>
        <p><b>Which major are you in?</b><br /><span class="muted">{course.data.name} is taught differently in each major. We'll show the lessons and week numbers of yours. You can change it later in Settings.</span></p>
        <div class="majors">
          {#each MAJORS as [m, label]}
            <button class="btn" disabled={picking} onclick={() => pickMajor(m)}>{label}</button>
          {/each}
        </div>
      </div>
    {:else if course.loading && !course.data}
      {#each Array(3) as _}<div class="sk" style="height: 68px; margin-bottom: 0.6rem; border-radius: 18px"></div>{/each}
    {:else if !all.length}
      <div class="card empty">
        <span class="tile t-blue"><Icon name="book" size={22} /></span>
        <p><b>No lessons here yet.</b><br /><span class="muted">Lessons for this course are being written. Meanwhile, practice its words with a Quiz.</span></p>
        <div class="practice">
          <button class="btn primary" onclick={quiz}><Icon name="quiz" size={15} />Quiz this course</button>
          <a class="btn" href={"#/flashcards/course/" + id}><Icon name="layers" size={15} />Flashcards</a>
        </div>
      </div>
    {:else}
      <p class="muted small how">A lesson is finished when you pass its final test ({all[0].testSize} questions).</p>
      <!-- All lessons in one list; each week starts with its label inside the list. -->
      <div class="group">
      {#each course.data.weeks as w (w.week)}
        <div class="week">Week {w.week}{w.topic ? " · " + w.topic : ""}</div>
          {#each w.lessons as l, i (l.id)}
            <div class="g-row lesson" class:passed={l.passed}>
              <a class="open" href={href(l.id)} aria-label={"Open " + l.title}></a>
              <span class="tile sm {l.passed ? 't-green' : 't-blue'}"><Icon name={l.passed ? "check" : "book"} size={17} /></span>
              <div class="l-main">
                <span class="l-title">{l.title}</span>
                <span class="muted small">{TIER[l.tier] ?? l.tier} · {l.minutes} min{l.best != null ? ` · best ${l.best}/${l.testSize}` : ""}</span>
              </div>
              {#if l.passed}
                <span class="done small">Passed</span>
              {:else}
                <a class="btn small" href={href(l.id) + "/test"}>{l.best != null ? "Retake test" : "Take test"}</a>
              {/if}
            </div>
          {/each}
      {/each}
      </div>
      <div class="practice quiz">
        <button class="btn glass-pill" onclick={quiz}><Icon name="quiz" size={15} />Quiz this course</button>
        <a class="btn glass-pill" href={"#/flashcards/course/" + id}><Icon name="layers" size={15} />Flashcards</a>
      </div>
      <p class="muted small how">Quiz tests you on the course's words. Flashcards let you flip through them at your own pace.</p>
    {/if}
  {/if}
</div>

<style>
  .crumb { display: inline-flex; align-items: center; gap: 0.2rem; color: var(--accent); font-weight: 500; margin: 0 0 0.9rem -0.25rem; }
  .top-bar { margin-top: 0.5rem; max-width: 320px; }
  .how { margin: -0.6rem 0 0.8rem 0.2rem; }
  /* A week's lessons are rows in one list. The link covers the row; the test button sits above it. */
  .week { padding: 0.75rem 1.1rem 0.35rem; font-size: 0.75rem; font-weight: 650; letter-spacing: 0.04em; text-transform: uppercase; color: var(--text-3); }
  .week:not(:first-child) { border-top: 0.5px solid var(--line); margin-top: 0.2rem; padding-top: 0.9rem; }
  .week + .g-row { border-top: 0; }
  .lesson { transition: background-color 0.15s; }
  .lesson:hover { background: color-mix(in srgb, var(--fill) 60%, transparent); }
  .open { position: absolute; inset: 0; border-radius: inherit; z-index: 0; }
  .lesson .btn { position: relative; z-index: 1; }
  .l-main { flex: 1; display: grid; gap: 0.15rem; min-width: 0; }
  .l-title { font-weight: 590; }
  .done { flex: none; font-weight: 600; color: var(--good-ink); margin-right: 0.3rem; }
  .empty { display: grid; justify-items: center; text-align: center; gap: 0.9rem; padding: 2rem 1.4rem; }
  .quiz { margin-top: 1.4rem; }
  .practice { display: flex; flex-wrap: wrap; gap: 0.6rem; }
  .practice + .how { margin-top: 0.6rem; }
  .major { display: grid; gap: 1rem; padding: 1.3rem 1.4rem; }
  .major p { margin: 0; }
  .majors { display: flex; flex-wrap: wrap; gap: 0.6rem; }
</style>
