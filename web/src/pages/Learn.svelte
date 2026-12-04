<!-- Learn.svelte - your courses and the ones you can unlock, in one list.
     Lessons and flashcards arrive with the new course content; for now each course opens a Quiz.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import { resource, attempt, refreshUser, invalidate, toast, go } from "../lib/app.svelte.js";
  import { quizPrefs, saveQuizPrefs } from "../lib/quizPrefs.svelte.js";

  let lib = $state(resource("/api/library"));
  const mine = $derived(lib.data ? lib.data.subjects.filter((s) => s.unlocked) : []);
  const locked = $derived(lib.data ? lib.data.subjects.filter((s) => !s.unlocked) : []);

  function quiz(id) {
    quizPrefs.from = "courses"; quizPrefs.courses = [id]; saveQuizPrefs();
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

<div class="page">
  <header class="page-head">
    <h1>Learn</h1>
    <p class="muted">Your courses, and the ones you can unlock with coins.</p>
  </header>

  <div class="notice card">
    <span class="n-icon"><Icon name="sparkle" size={20} /></span>
    <div><b>Lessons are on the way.</b> <span class="muted">Short lessons for every course come with the new course content. For now, practice each course with a Quiz.</span></div>
  </div>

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
          <span class="c-icon"><Icon name="book" size={19} /></span>
          <div class="c-main">
            <span class="c-name">{s.name}</span>
            <div class="row c-prog"><div class="bar" style="flex: 1"><i style="width: {Math.max(2, (100 * s.mastered) / s.words)}%"></i></div><span class="muted small">{s.mastered}/{s.words}</span></div>
          </div>
          <button class="btn small" onclick={() => quiz(s.id)}><Icon name="bolt" size={15} />Quiz</button>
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

<style>
  .notice { display: flex; gap: 0.9rem; align-items: flex-start; padding: 1rem 1.2rem; }
  .n-icon { width: 38px; height: 38px; border-radius: 11px; display: grid; place-items: center; flex: none; color: #fff; background: linear-gradient(140deg, #bf5af2, #5e5ce6); }
  .saved { display: flex; align-items: center; gap: 0.9rem; padding: 0.9rem 1.2rem; margin-top: 0.8rem; color: var(--text); }
  .s-icon { width: 36px; height: 36px; border-radius: 10px; display: grid; place-items: center; flex: none; color: #fff; background: linear-gradient(140deg, #ff9f0a, #ff375f); }
  .go { color: var(--text-3); }
  .list { padding: 0.3rem 0; }
  .item { display: flex; align-items: center; gap: 0.9rem; padding: 0.8rem 1.2rem; }
  .item + .item { border-top: 0.5px solid var(--line); }
  .c-icon { width: 36px; height: 36px; border-radius: 10px; display: grid; place-items: center; background: var(--accent-soft); color: var(--accent); flex: none; }
  .c-icon.lock { background: var(--fill); color: var(--text-3); }
  .c-main { flex: 1; display: grid; gap: 0.25rem; min-width: 0; }
  .c-name { font-weight: 560; }
  .c-prog { gap: 0.6rem; flex-wrap: nowrap; }
</style>
