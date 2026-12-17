<!-- LessonTest.svelte - a lesson's final test: 10 theory and problem questions, one at a time, handed in at the end.
     Passing (8 of 10 by default, the server decides) finishes the lesson; it can be retaken any time.
     Leaving in the middle (close button, Escape or the back button) asks first, like the Quiz.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import GameFeedbackButton from "../components/GameFeedbackButton.svelte";
  import { onMount } from "svelte";
  import { fade, fly, scale } from "svelte/transition";
  import { cubicOut, backOut } from "svelte/easing";
  import "katex/dist/katex.min.css";
  import Icon from "../lib/Icon.svelte";
  import { api, refreshUser, invalidate, toast, go } from "../lib/app.svelte.js";
  import { renderInline } from "../lib/markdown.js";

  let { id } = $props();
  const course = id.split("/")[0];
  const lessonHash = "#/learn/" + id;

  let test = $state(null);
  let failed = $state(null);
  let choices = $state([]);
  let at = $state(0);
  let result = $state(null);
  let busy = $state(false);
  let dir = $state(1);                   // slide direction between questions

  async function begin() {
    test = null; result = null; at = 0; failed = null;
    try {
      test = await api("/api/lesson/test", { id });
      choices = test.questions.map(() => null);
    } catch (e) { failed = e.message; }
  }

  const q = $derived(test?.questions[at]);
  const answeredCount = $derived(choices.filter((c) => c != null).length);
  const last = $derived(test && at === test.questions.length - 1);

  function pick(i) { choices[at] = i; }
  function move(d) { dir = d; at = Math.max(0, Math.min(test.questions.length - 1, at + d)); }

  async function handIn() {
    if (busy) return;
    const skipped = choices.findIndex((c) => c == null);
    if (skipped >= 0) { dir = skipped < at ? -1 : 1; at = skipped; toast("Answer this one first."); return; }
    busy = true;
    try {
      result = await api("/api/lesson/test/submit", { id, choices });
      invalidate("/api/course", "/api/library");
      if (result.reward) refreshUser();
      scrollTo({ top: 0 });
    } catch (e) { toast(e.message, "error"); }
    busy = false;
  }

  // Leaving mid-test throws the answers away, so it asks first.
  let confirmLeave = $state(false);
  let stayBtn = $state();
  const inProgress = $derived(!!test && !result && answeredCount > 0);
  async function askLeave() {
    if (!inProgress) return go(lessonHash);
    confirmLeave = true;
    await Promise.resolve();
    stayBtn?.focus();
  }
  function leave() {
    confirmLeave = false;
    if (guarded) { guarded = false; location.replace(lessonHash); } else go(lessonHash);
  }
  function onBeforeUnload(e) { if (inProgress) { e.preventDefault(); e.returnValue = ""; } }

  // Back button guard, the same way as in the Quiz: an extra history entry with the same address.
  let guarded = false;
  $effect(() => {
    if (inProgress && !guarded) { history.pushState({ testGuard: true }, "", location.href); guarded = true; }
  });
  const testHash = location.hash;
  function onPopState() {
    if (!guarded || location.hash !== testHash) return;
    guarded = false;
    if (inProgress) { history.pushState({ testGuard: true }, "", location.href); guarded = true; askLeave(); }
    else history.back();
  }

  function onKey(e) {
    if (confirmLeave) { if (e.key === "Escape") confirmLeave = false; return; }
    if (e.key === "Escape") { askLeave(); return; }
    if (!test || result) return;
    if (/^[1-4]$/.test(e.key) && q && Number(e.key) <= q.options.length) pick(Number(e.key) - 1);
    else if (e.key === "ArrowRight" || (e.key === "Enter" && choices[at] != null)) { e.preventDefault(); last ? handIn() : move(1); }
    else if (e.key === "ArrowLeft") move(-1);
  }

  onMount(() => {
    addEventListener("keydown", onKey); addEventListener("beforeunload", onBeforeUnload); addEventListener("popstate", onPopState);
    begin();
    return () => { removeEventListener("keydown", onKey); removeEventListener("beforeunload", onBeforeUnload); removeEventListener("popstate", onPopState); };
  });
</script>

<div class="test">
  <div class="top glass">
    <button class="close" onclick={askLeave} aria-label="Leave the test"><Icon name="x" size={18} /></button>
    {#if test && !result}
      <div class="progress" style="grid-template-columns: repeat({test.questions.length}, 1fr)">
        {#each test.questions as _, i}
          <button class="seg" class:done={choices[i] != null} class:now={i === at} onclick={() => move(i - at)} aria-label={"Question " + (i + 1)}></button>
        {/each}
      </div>
      <span class="count">{at + 1}/{test.questions.length}</span>
    {:else}
      <span class="t-title">{test?.title ?? "Final test"}</span>
    {/if}
    <GameFeedbackButton game={"Final test" + (test ? ": " + test.title : "")} detail={test && !result ? "Question " + (at + 1) + " of " + test.questions.length : result ? "Results" : ""} />
  </div>

  {#if failed}
    <div class="card empty"><p>{failed}</p><a class="btn" href={lessonHash}>Back to the lesson</a></div>
  {:else if !test}
    <div class="sk" style="height: 9rem; margin-top: 2rem; border-radius: 24px"></div>
  {:else if !result}
    <p class="intro muted small">Final test · {test.title} · pass with {test.status.pass} of {test.questions.length}</p>
    {#key at}
      <div class="qcard" in:fly={{ x: 40 * dir, duration: 320, easing: cubicOut }}>
        <p class="q-text">{@html renderInline(q.text)}</p>
        <div class="options">
          {#each q.options as opt, i}
            <button class="option" class:on={choices[at] === i} onclick={() => pick(i)}>
              <span class="o-mark">{String.fromCharCode(65 + i)}</span>
              <span class="o-text">{@html renderInline(opt)}</span>
            </button>
          {/each}
        </div>
      </div>
    {/key}
    <div class="nav">
      <button class="btn" disabled={at === 0} onclick={() => move(-1)}><Icon name="back" size={16} />Back</button>
      {#if last}
        <button class="btn primary" disabled={busy || answeredCount < test.questions.length} onclick={handIn}>Hand in<Icon name="check" size={16} stroke={2.4} /></button>
      {:else}
        <button class="btn primary" disabled={choices[at] == null} onclick={() => move(1)}>Next<Icon name="arrow" size={16} /></button>
      {/if}
    </div>
  {:else}
    <div class="summary" in:scale={{ start: 0.94, duration: 450, easing: backOut }}>
      <div class="ring" class:pass={result.passed} style="--p: {result.score / result.size}">
        <b>{result.score}<small>/{result.size}</small></b>
      </div>
      <h1>{result.passed ? (result.firstPass ? "Lesson finished!" : "Passed") : "Not passed yet"}</h1>
      <p class="muted">
        {#if result.passed}You got {result.score} of {result.size} right.{#if result.status.best > result.score} Your best is {result.status.best}.{/if}
        {:else}You need {result.pass} of {result.size} to pass. Read the answers below, then try again.{/if}
      </p>
      {#if result.reward}
        <span class="reward" in:scale={{ start: 0.5, duration: 500, delay: 200, easing: backOut }}>+{result.reward.xp} XP · +{result.reward.coins} <Icon name="coin" size={14} /></span>
      {/if}
      <div class="actions">
        {#if result.passed && result.next}
          <a class="btn primary big" href={"#/learn/" + result.next.id}>Next lesson<Icon name="arrow" size={17} /></a>
        {:else if !result.passed}
          <button class="btn primary big" onclick={begin}><Icon name="quiz" size={17} />Try again</button>
        {/if}
        <a class="btn big" href={lessonHash}>Back to the lesson</a>
        <a class="btn big" href={"#/learn/" + course}>Course</a>
      </div>
    </div>

    <h3 class="section-title">Your answers</h3>
    {#each result.review as r, i}
      <section class="card review" class:bad={!r.correct} in:fly={{ y: 10, duration: 350, delay: 60 * i, easing: cubicOut }}>
        <p class="r-q"><span class="r-mark">{#if r.correct}<Icon name="check" size={14} stroke={2.6} />{:else}<Icon name="x" size={14} stroke={2.6} />{/if}</span>
          <span>{@html renderInline(r.text)}</span></p>
        {#if !r.correct}<p class="r-line small"><span class="muted">Your answer:</span> {@html renderInline(r.options[r.choice] ?? "—")}</p>{/if}
        <p class="r-line small"><span class="muted">Right answer:</span> {@html renderInline(r.options[r.answer])}</p>
        <p class="r-why small muted">{@html renderInline(r.why)}</p>
      </section>
    {/each}
  {/if}

  {#if confirmLeave}
    <div class="scrim" in:fade={{ duration: 200 }} out:fade={{ duration: 150 }} onclick={() => (confirmLeave = false)} aria-hidden="true"></div>
    <div class="dialog glass" role="alertdialog" aria-modal="true" aria-labelledby="leave-title"
      in:scale={{ start: 0.9, duration: 300, easing: backOut }} out:scale={{ start: 0.95, duration: 150 }}>
      <span class="d-icon"><Icon name="door" size={24} /></span>
      <h2 id="leave-title">Leave the test?</h2>
      <p class="muted">You've answered {answeredCount} of {test.questions.length}. If you leave, <b>these answers are lost</b> and the test doesn't count.</p>
      <div class="d-actions">
        <button class="btn primary big" bind:this={stayBtn} onclick={() => (confirmLeave = false)}>Keep going</button>
        <button class="btn big danger" onclick={leave}>Leave test</button>
      </div>
    </div>
  {/if}
</div>

<style>
  .test { min-height: 100dvh; max-width: 720px; margin: 0 auto; padding: 0 1.2rem 3rem; }
  .top { position: sticky; top: 10px; z-index: 5; display: flex; align-items: center; gap: 1rem; margin-top: 10px; padding: 0.5rem 1rem 0.5rem 0.5rem; border-radius: 999px; }
  .close { width: 38px; height: 38px; border-radius: 50%; border: 0; display: grid; place-items: center; color: var(--text-2); background: var(--fill); transition: transform 0.3s var(--spring); flex: none; }
  .close:hover { transform: rotate(90deg); color: var(--text); }
  .progress { flex: 1; display: grid; gap: 5px; }
  .seg { height: 6px; border-radius: 999px; border: 0; padding: 0; background: var(--fill-2); cursor: pointer; transition: background 0.3s var(--ease), transform 0.4s var(--spring); }
  .seg.done { background: var(--accent); }
  .seg.now { transform: scaleY(1.6); box-shadow: 0 0 0 1.5px color-mix(in srgb, var(--accent) 40%, transparent); }
  .count { font-weight: 650; font-variant-numeric: tabular-nums; color: var(--text-2); min-width: 3ch; text-align: right; }
  .t-title { font-weight: 600; flex: 1; }
  .intro { margin: 1.6rem 0 0.8rem 0.3rem; }
  .qcard { background: var(--surface); border-radius: 24px; padding: 1.4rem 1.4rem 1.5rem; box-shadow: var(--shadow-2); border: 0.5px solid var(--line); }
  .q-text { font-size: 1.15rem; font-weight: 600; line-height: 1.45; margin: 0 0 1.1rem; }
  .options { display: grid; gap: 0.55rem; }
  .option {
    display: flex; align-items: center; gap: 0.75rem; text-align: left; width: 100%; font: inherit; color: var(--text);
    padding: 0.8rem 0.95rem; border-radius: 14px; border: 0.5px solid var(--line); background: var(--fill); cursor: pointer;
    transition: background 0.2s, border-color 0.2s, transform 0.15s, box-shadow 0.2s;
  }
  .option:hover { border-color: var(--accent); }
  .option:active { transform: scale(0.99); }
  .option.on { border-color: var(--accent); background: var(--accent-soft); box-shadow: inset 0 0 0 1px var(--accent); }
  .o-mark { flex: none; width: 26px; height: 26px; border-radius: 8px; display: grid; place-items: center; font-size: 0.8rem; font-weight: 650; color: var(--text-2); background: var(--fill-2); transition: background 0.2s, color 0.2s; }
  .option.on .o-mark { background: var(--accent); color: #fff; }
  .o-text { flex: 1; min-width: 0; }
  .nav { display: flex; justify-content: space-between; margin-top: 1.1rem; }

  .summary { display: grid; justify-items: center; text-align: center; gap: 0.5rem; margin-top: 2.2rem; }
  .ring {
    --c: var(--bad); width: 128px; height: 128px; border-radius: 50%; display: grid; place-items: center; margin-bottom: 0.6rem;
    background: radial-gradient(closest-side, var(--bg) 82%, transparent 83%), conic-gradient(var(--c) calc(var(--p) * 360deg), var(--fill) 0);
  }
  .ring.pass { --c: var(--good); }
  .ring b { font-family: var(--display); font-size: 2.4rem; font-weight: 750; }
  .ring small { font-size: 1.1rem; color: var(--text-2); font-weight: 600; }
  .summary h1 { font-size: 1.7rem; }
  .reward { display: inline-flex; align-items: center; gap: 0.3rem; padding: 0.3rem 0.8rem; border-radius: 99px; background: var(--good); color: #fff; font-weight: 650; }
  .actions { display: grid; gap: 0.5rem; width: min(340px, 100%); margin-top: 0.9rem; }
  .review { padding: 0.9rem 1.1rem; margin-top: 0.6rem; display: grid; gap: 0.35rem; }
  .r-q { display: flex; gap: 0.6rem; font-weight: 560; margin: 0; line-height: 1.45; }
  .r-mark { flex: none; width: 22px; height: 22px; border-radius: 50%; display: grid; place-items: center; background: var(--good); color: #fff; margin-top: 0.05rem; }
  .review.bad .r-mark { background: var(--bad); }
  .r-line, .r-why { margin: 0 0 0 1.75rem; line-height: 1.45; }
  .empty { display: grid; justify-items: center; gap: 0.9rem; padding: 2rem; text-align: center; margin-top: 2rem; }

  .scrim { position: fixed; inset: 0; z-index: 50; background: rgba(0, 0, 0, 0.32); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
  .dialog {
    position: fixed; z-index: 51; left: 50%; top: 50%; translate: -50% -50%; width: min(380px, calc(100vw - 2rem));
    display: grid; justify-items: center; text-align: center; gap: 0.5rem; padding: 1.6rem 1.4rem 1.3rem; border-radius: 24px;
  }
  .d-icon { width: 52px; height: 52px; border-radius: 16px; display: grid; place-items: center; background: var(--bad-soft); color: var(--bad); margin-bottom: 0.3rem; }
  .dialog h2 { font-size: 1.3rem; }
  .dialog p { font-size: 0.95rem; line-height: 1.45; }
  .dialog p b { color: var(--bad-ink); font-weight: 650; }
  .d-actions { display: grid; gap: 0.5rem; width: 100%; margin-top: 0.7rem; }
</style>
