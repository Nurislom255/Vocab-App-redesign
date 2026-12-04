<!-- Course.svelte - one course: its lessons grouped by syllabus week.
     A lesson counts as finished once its final test is passed; that is what the progress bar shows.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import { resource, go, plural, MAJORS, chooseMajor } from "../lib/app.svelte.js";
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
    go("#/play/quiz");
  }
</script>

<div class="page narrow">
  <a class="crumb" href="#/learn"><Icon name="back" size={16} />Learn</a>
  {#if course.error}
    <div class="card empty"><p>{course.error}</p><a class="btn" href="#/learn">Back to Learn</a></div>
  {:else}
    <header class="page-head">
      <h1>{course.data?.name ?? " "}</h1>
      <p class="muted">
        {#if course.data}Year {course.data.year}{all.length ? ` · ${passed} of ${plural(all.length, "lesson")} finished` : ""}{/if}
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
        <span class="e-icon"><Icon name="book" size={22} /></span>
        <p><b>No lessons here yet.</b><br /><span class="muted">Lessons for this course are being written. Meanwhile, practice its words with a Quiz.</span></p>
        <button class="btn primary" onclick={quiz}><Icon name="bolt" size={15} />Quiz this course</button>
      </div>
    {:else}
      <p class="muted small how">A lesson is finished when you pass its final test ({all[0].testSize} questions).</p>
      {#each course.data.weeks as w, wi (w.week)}
        <h3 class="section-title">Week {w.week}{w.topic ? " · " + w.topic : ""}</h3>
        <div class="lessons">
          {#each w.lessons as l, i (l.id)}
            <div class="lesson card pressable" class:passed={l.passed} in:fly={{ y: 10, duration: 380, delay: (wi * 3 + i) * 40, easing: cubicOut }}>
              <a class="open" href={href(l.id)} aria-label={"Open " + l.title}></a>
              <span class="l-icon"><Icon name="book" size={17} /></span>
              <div class="l-main">
                <span class="l-title">{l.title}</span>
                <span class="muted small">{TIER[l.tier] ?? l.tier} · {l.minutes} min{l.best != null ? ` · best ${l.best}/${l.testSize}` : ""}</span>
              </div>
              {#if l.passed}
                <span class="done" title="Test passed"><Icon name="check" size={16} stroke={2.6} /></span>
              {:else}
                <a class="btn small" href={href(l.id) + "/test"}>{l.best != null ? "Retake test" : "Take test"}</a>
              {/if}
            </div>
          {/each}
        </div>
      {/each}
      <button class="btn quiz" onclick={quiz}><Icon name="bolt" size={15} />Quiz this course</button>
    {/if}
  {/if}
</div>

<style>
  .crumb { display: inline-flex; align-items: center; gap: 0.2rem; color: var(--accent); font-weight: 500; margin: 0 0 0.9rem -0.25rem; }
  .top-bar { margin-top: 0.5rem; max-width: 320px; }
  .how { margin: -0.6rem 0 0 0.2rem; }
  .lessons { display: grid; gap: 0.6rem; }
  /* Each lesson is its own card, so the whole card lifts on hover. The link covers it; the test button sits above. */
  .lesson { position: relative; display: flex; align-items: center; gap: 0.9rem; padding: 0.85rem 1rem 0.85rem 1.1rem; }
  .open { position: absolute; inset: 0; border-radius: inherit; z-index: 0; }
  .lesson .btn { position: relative; z-index: 1; }
  .l-icon { width: 38px; height: 38px; border-radius: 11px; display: grid; place-items: center; flex: none; background: var(--accent-soft); color: var(--accent); }
  .lesson.passed .l-icon { background: var(--good-soft); color: var(--good-ink); }
  .l-main { flex: 1; display: grid; gap: 0.15rem; min-width: 0; }
  .l-title { font-weight: 590; }
  .done { width: 30px; height: 30px; border-radius: 50%; display: grid; place-items: center; flex: none; background: var(--good); color: #fff; margin-right: 0.2rem; }
  .empty { display: grid; justify-items: center; text-align: center; gap: 0.9rem; padding: 2rem 1.4rem; }
  .e-icon { width: 46px; height: 46px; border-radius: 13px; display: grid; place-items: center; background: var(--accent-soft); color: var(--accent); }
  .quiz { margin-top: 1.4rem; }
  .major { display: grid; gap: 1rem; padding: 1.3rem 1.4rem; }
  .major p { margin: 0; }
  .majors { display: flex; flex-wrap: wrap; gap: 0.6rem; }
</style>
