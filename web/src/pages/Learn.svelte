<!-- Learn.svelte - your courses and the ones you can unlock, in one list.
     #/learn/<course> shows a course's lessons; #/learn/<course>/<lesson> shows one lesson.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import RulesInfo from "../components/RulesInfo.svelte";
  import { resource, attempt, refreshUser, invalidate, toast, go } from "../lib/app.svelte.js";
  import { quizPrefs, saveQuizPrefs, quizFrom } from "../lib/quizPrefs.svelte.js";
  import Course from "./Course.svelte";
  // The lesson screen carries the math renderer (KaTeX), so it loads only when a lesson opens.
  const loadLesson = () => import("./Lesson.svelte");
  const loadTest = () => import("./LessonTest.svelte");

  let { args = [] } = $props();

  let lib = $state(resource("/api/library"));
  const mine = $derived(lib.data ? lib.data.subjects.filter((s) => s.unlocked) : []);
  const locked = $derived(lib.data ? lib.data.subjects.filter((s) => !s.unlocked) : []);

  function quiz(id) {
    quizPrefs.from = "courses"; quizPrefs.courses = [id]; saveQuizPrefs();
    quizFrom("#/learn", "Learn");
    go("#/play/quiz");
  }
  async function unlock(s) {
    const r = await attempt("/api/unlock", { subject: s.id });
    if (!r) return;
    toast("Unlocked " + s.name);
    invalidate("/api/library", "/api/quiz/options", "/api/dashboard");
    await refreshUser();
    lib = resource("/api/library");
  }
</script>

{#if args[0] && args[1] && args[2] === "test"}
  {#await loadTest()}
    <div class="page narrow"><div class="sk" style="height: 9rem; margin-top: 4rem"></div></div>
  {:then { default: LessonTest }}
    <LessonTest id={args[0] + "/" + args[1]} />
  {/await}
{:else if args[0] && args[1]}
  {#await loadLesson()}
    <div class="page narrow"><div class="sk" style="height: 2.4rem; width: 60%; margin-top: 2.4rem"></div></div>
  {:then { default: Lesson }}
    <Lesson id={args[0] + "/" + args[1]} />
  {/await}
{:else if args[0]}
  <Course id={args[0]} />
{:else}
<div class="page">
  <header class="page-head">
    <h1>Learn <RulesInfo id="learn" title="How Learn works">
      <h3>Courses</h3>
      <ul>
        <li>You start with <b>2 free</b> first-year courses. Others unlock with coins: the first costs <b>100</b>, and each one after that <b>50 more</b>.</li>
        <li>Each course has its course words (used in the Quiz and games) and weekly <b>lessons</b>.</li>
      </ul>
      <h3>Lessons</h3>
      <ul>
        <li>Questions inside a lesson give <b>10 XP and 2 coins</b> for a right first answer. Only your first answer counts.</li>
        <li>Each lesson ends with a <b>final test</b> of 10 questions; its problems get new numbers every time. Pass with <b>8 right</b>.</li>
        <li>The first pass gives <b>50 XP and 10 coins</b> and counts toward the course's progress.</li>
      </ul>
      <h3>Saved words</h3>
      <ul><li>Press <b>Save</b> under an answer in any game to keep a word. It goes to the folder you picked last.</li></ul>
    </RulesInfo></h1>
    <p class="muted">Your courses, and the ones you can unlock with coins.</p>
  </header>

  <a class="saved card pressable" href="#/saved">
    <span class="s-icon"><Icon name="bookmark-fill" size={19} /></span>
    <div class="c-main"><span class="c-name">Saved words</span><span class="muted small">Words you saved while playing, in your folders</span></div>
    <span class="go"><Icon name="chevron" size={18} /></span>
  </a>

  <h3 class="section-title">Your courses</h3>
  <div class="list card">
    {#if lib.loading && !lib.data}
      {#each Array(3) as _}<div class="item"><div class="sk" style="height: 44px; flex: 1"></div></div>{/each}
    {:else}
      {#each mine as s, i (s.id)}
        <div class="item" in:fly={{ y: 10, duration: 380, delay: i * 40, easing: cubicOut }}>
          <a class="open" href={"#/learn/" + s.id} aria-label={"Open " + s.name}></a>
          <span class="c-icon"><Icon name="book" size={19} /></span>
          <div class="c-main">
            <span class="c-name">{s.name}</span>
            {#if s.lessons}
              <div class="row c-prog"><div class="bar" style="flex: 1"><i style="width: {(100 * s.lessonsPassed) / s.lessons}%"></i></div><span class="muted small">{s.lessonsPassed}/{s.lessons} lessons</span></div>
            {:else}<span class="muted small">Lessons coming soon · {s.words} words to practise</span>{/if}
          </div>
          <button class="btn small" onclick={() => quiz(s.id)}><Icon name="quiz" size={15} />Quiz</button>
        </div>
      {/each}
    {/if}
  </div>

  {#if locked.length}
    <h3 class="section-title">Unlock more · next one costs {lib.data.price} coins · you have {lib.data.coins}</h3>
    <div class="list card">
      {#each locked as s, i (s.id)}
        <div class="item" in:fly={{ y: 10, duration: 380, delay: i * 30, easing: cubicOut }}>
          <span class="c-icon lock"><Icon name="lock" size={18} /></span>
          <div class="c-main"><span class="c-name">{s.name}</span><span class="muted small">Year {s.year} · {s.words} words{s.elective ? " · elective" : ""}</span></div>
          <button class="btn small" class:primary={lib.data.coins >= lib.data.price} onclick={() => unlock(s)}>
            <Icon name="coin" size={16} />{lib.data.price}
          </button>
        </div>
      {/each}
    </div>
  {/if}
</div>
{/if}

<style>
  .saved { display: flex; align-items: center; gap: 0.9rem; padding: 0.9rem 1.2rem; margin-top: 0.8rem; color: var(--text); }
  .s-icon { width: 36px; height: 36px; border-radius: 10px; display: grid; place-items: center; flex: none; color: #fff; background: linear-gradient(140deg, #ff9f0a, #ff375f); }
  .go { color: var(--text-3); }
  /* Rows sit inside the card's padding with their own rounded corners, so a hovered row's highlight
     stays inside the card. Separators are inset lines that hide next to a highlighted row. */
  .list { padding: 0.4rem; }
  .item { position: relative; display: flex; align-items: center; gap: 0.9rem; padding: 0.75rem 0.8rem; border-radius: 14px; transition: background 0.2s var(--ease); }
  .item + .item::before { content: ""; position: absolute; top: 0; left: 3.9rem; right: 0.8rem; border-top: 0.5px solid var(--line); transition: opacity 0.2s; }
  /* The whole course row opens the course; the Quiz button sits above the link. */
  .open { position: absolute; inset: 0; z-index: 0; border-radius: inherit; }
  .item:has(.open):hover { background: var(--fill); }
  .item:has(.open):hover::before, .item:has(.open):hover + .item::before { opacity: 0; }
  .item .btn { position: relative; z-index: 1; }
  .c-icon { width: 36px; height: 36px; border-radius: 10px; display: grid; place-items: center; background: var(--accent-soft); color: var(--accent); flex: none; }
  .c-icon.lock { background: var(--fill); color: var(--text-3); }
  .c-main { flex: 1; display: grid; gap: 0.25rem; min-width: 0; }
  .c-name { font-weight: 560; }
  .c-prog { gap: 0.6rem; flex-wrap: nowrap; }
</style>
