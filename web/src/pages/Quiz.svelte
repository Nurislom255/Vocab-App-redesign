<!-- Quiz.svelte - the running quiz. Each question shows a word (pick its meaning) or a meaning (pick the word).
     Everything is counted in XP (one currency): harder words give more, a fast answer adds a bonus,
     and a hint (remove a wrong option, up to twice) costs 10 XP at once. A ring shows the 12-second bonus.
     After answering, the word can be saved to a folder. Keys: 1–4 pick an answer, H removes an option, Enter goes on.
     Leaving in the middle (the close button, Escape or the back button) asks first, because the quiz then doesn't count.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import GameFeedbackButton from "../components/GameFeedbackButton.svelte";
  import { onMount, onDestroy } from "svelte";
  import { fly, scale, fade } from "svelte/transition";
  import { backOut, cubicOut } from "svelte/easing";
  import { Tween } from "svelte/motion";
  import Icon from "../lib/Icon.svelte";
  import PencilCursor from "../components/PencilCursor.svelte";
  import SaveButton from "../components/SaveButton.svelte";
  import { api, attempt, refreshUser, invalidate, go, session, rememberGame } from "../lib/app.svelte.js";
  import { quizPrefs, quizDefaults, quizOrigin } from "../lib/quizPrefs.svelte.js";

  // review: the words due for review (from Home) instead of the Quiz settings.
  let { useDefaults = false, review = false } = $props();
  let phase = $state("loading");   // loading | question | result | summary | error
  let title = $state("");
  let q = $state(null);
  let result = $state(null);
  let picked = $state(null);
  let error = $state("");
  let elapsed = $state(0);
  let shownAt = 0, raf = 0;
  const score = new Tween(0, { duration: 700, easing: cubicOut });
  const BONUS_MS = 12000;

  async function start() {
    phase = "loading";
    try {
      const body = review ? { from: "review" } : useDefaults ? quizDefaults() : { ...quizPrefs };
      const r = await api("/api/quiz/start", body);
      if (!review && !useDefaults) rememberGame("quiz");   // the quick "Play now" quiz and reviews don't replace the last game
      title = r.title;
      score.set(0, { duration: 0 });
      await next();
    } catch (e) { error = e.message; phase = "error"; }
  }

  async function next() {
    const r = await attempt("/api/quiz/next", {});
    if (!r) return;
    q = r; result = null; picked = null; phase = "question";
    shownAt = performance.now(); elapsed = 0;
    cancelAnimationFrame(raf);
    const tick = () => { elapsed = performance.now() - shownAt; if (phase === "question") raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
  }

  async function choose(id) {
    if (phase !== "question" || picked) return;
    picked = id;
    const ms = Math.round(performance.now() - shownAt);
    const r = await attempt("/api/quiz/answer", { choice: id, ms });
    if (!r) { picked = null; return; }
    result = r; phase = "result";
    cancelAnimationFrame(raf);
    score.target = r.score;
    if (r.summary) { invalidate("/api/dashboard", "/api/leaderboard"); refreshUser(); }
  }

  let charge = $state(0);          // bumps to float a "−10" by the score
  let hinting = false;
  async function hint() {
    if (hinting || picked || !q || q.hints >= q.maxHints) return;
    hinting = true;
    const r = await attempt("/api/quiz/hint", {});
    hinting = false;
    if (!r) return;
    q = r; charge++;
    score.target = r.score;
  }

  // Leaving mid-quiz throws the quiz away, so it asks first.
  let confirmLeave = $state(false);
  let stayBtn = $state();
  const inProgress = $derived((phase === "question" || phase === "result") && !(result && result.summary));
  async function askLeave() {
    if (!inProgress) return go(quizOrigin.hash);
    confirmLeave = true;
    await Promise.resolve();
    stayBtn?.focus();
  }
  function leave() {
    confirmLeave = false;
    // Replace the back-button guard entry (if any) so it doesn't linger in the history.
    if (guarded) { guarded = false; location.replace(quizOrigin.hash); } else go(quizOrigin.hash);
  }
  function onBeforeUnload(e) { if (inProgress) { e.preventDefault(); e.returnValue = ""; } }

  // The browser's back button: while a quiz runs, an extra history entry with the same address sits on top.
  // Pressing back only removes that entry (the page doesn't change), so we put it back and ask first.
  let guarded = false;
  $effect(() => {
    if (inProgress && !guarded) { history.pushState({ quizGuard: true }, "", location.href); guarded = true; }
  });
  const quizHash = location.hash;
  function onPopState() {
    // Clicking a link also fires popstate. Only a back press returns to this same address.
    if (!guarded || location.hash !== quizHash) return;
    guarded = false;
    if (inProgress) {
      history.pushState({ quizGuard: true }, "", location.href);
      guarded = true;
      askLeave();
    } else history.back();     // the quiz is over: carry on to the page back was meant to reach
  }

  function onKey(e) {
    if (confirmLeave) { if (e.key === "Escape") confirmLeave = false; return; }
    if (e.key === "Escape") { askLeave(); return; }
    if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
    if (phase === "question" && (e.key === "h" || e.key === "H")) hint();
    else if (phase === "question" && q && /^[1-4]$/.test(e.key)) {
      const o = q.options[Number(e.key) - 1];
      if (o && !o.removed) choose(o.id);
    } else if (phase === "result" && e.key === "Enter") {
      e.preventDefault();
      result.summary ? (phase = "summary") : next();
    }
  }

  onMount(() => {
    addEventListener("keydown", onKey); addEventListener("beforeunload", onBeforeUnload); addEventListener("popstate", onPopState);
    start();
  });
  onDestroy(() => {
    removeEventListener("keydown", onKey); removeEventListener("beforeunload", onBeforeUnload); removeEventListener("popstate", onPopState);
    cancelAnimationFrame(raf);
  });

  const bonusLeft = $derived(Math.max(0, 1 - elapsed / BONUS_MS));
  const R = 15, C = 2 * Math.PI * R;
  const levelTone = (lv) => !lv ? "" : lv[0] === "A" ? "good" : lv[0] === "B" ? "accent" : "gold";
</script>

<PencilCursor />
<div class="quiz">
  <header class="top glass">
    <button class="close" onclick={askLeave} aria-label="Leave the quiz"><Icon name="x" size={20} stroke={2.2} /></button>
    <div class="progress" aria-label="Question {q ? q.number : 0} of 10">
      {#each Array(q ? q.total : 10) as _, i}
        <span class="seg" class:done={q && (i < q.number - 1 || (i === q.number - 1 && phase !== "question"))} class:now={q && i === q.number - 1 && phase === "question"}></span>
      {/each}
    </div>
    <span class="score-pill" class:neg={score.current < -0.5}><b>{Math.round(score.current)}</b> XP
      {#key charge}{#if charge}<span class="charge" aria-hidden="true">−{q?.hintCost}</span>{/if}{/key}
    </span>
    <GameFeedbackButton game="Quiz" detail={q ? "Question " + q.number + " of " + q.total + ": " + q.prompt : ""} />
  </header>

  {#if phase === "loading"}
    <div class="body"><div class="sk" style="height: 180px; border-radius: 24px"></div>
      <div class="opts">{#each Array(4) as _}<div class="sk" style="height: 64px"></div>{/each}</div></div>

  {:else if phase === "error"}
    <div class="body center" in:fade>
      <h2>Couldn't start the quiz</h2>
      <p class="muted">{error}</p>
      <a class="btn primary" href="#/play/quiz">Choose different words</a>
    </div>

  {:else if phase === "summary"}
    <div class="body center summary" in:scale={{ start: 0.92, duration: 500, easing: backOut }}>
      <span class="trophy"><Icon name="trophy" size={34} /></span>
      <p class="muted">{title}</p>
      <h1 class="big-score">+{result.summary.xp}<small>XP earned</small></h1>
      {#if result.summary.raw < 0}<p class="muted small debt">Hints cost {-result.summary.raw} XP more than you won, so this quiz gives no XP.</p>{/if}
      <div class="sum-stats">
        <div><b>{result.summary.correct}/{result.summary.total}</b><span>correct</span></div>
        <div><b class="coin"><Icon name="coin" size={20} />{result.summary.coins}</b><span>coins</span></div>
      </div>
      <div class="actions">
        {#if review}
          <a class="btn primary big" href="#/"><Icon name="home" size={18} />Back to Home</a>
        {:else}
        <button class="btn primary big" onclick={start}><Icon name="quiz" size={18} />Play again</button>
        <a class="btn big" href="#/play/quiz"><Icon name="target" size={18} />Choose different words</a>
        {/if}
        {#if review}{:else if quizOrigin.hash === "#/play"}<a class="btn big" href="#/"><Icon name="home" size={18} />Home</a>
        {:else}<a class="btn big" href={quizOrigin.hash}><Icon name="back" size={18} />Back to {quizOrigin.label}</a>{/if}
      </div>
    </div>

  {:else if q}
    {#key q.id}
      <div class="body" in:fly={{ x: 40, duration: 420, easing: cubicOut }}>
        <section class="qcard">
          <div class="qmeta">
            <span class="pill {levelTone(q.level)}">{q.level || "Course"}</span>
            <span class="pill">{q.pos}</span>
            <span class="worth">worth <b>{q.points}</b> XP
              <svg width="34" height="34" viewBox="0 0 34 34" class="bonus" class:gone={bonusLeft === 0} aria-label="Bonus time left">
                <circle cx="17" cy="17" r={R} class="b-bg" />
                <circle cx="17" cy="17" r={R} class="b-fg" stroke-dasharray={C} stroke-dashoffset={C * (1 - bonusLeft)} transform="rotate(-90 17 17)" />
                <text x="17" y="21" text-anchor="middle">+{q.bonus}</text>
              </svg>
            </span>
          </div>
          <p class="ask">{q.dir === "word" ? "What does this word mean?" : "Which word has this meaning?"}</p>
          {#if q.dir === "word"}<p class="word">{q.prompt}</p>{:else}<p class="def">{q.prompt}</p>{/if}
        </section>

        <div class="opts" class:long={q.dir === "word"}>
          {#each q.options as o, i (o.id)}
            {@const isAnswer = result && o.id === result.answer}
 {@const isWrong = result && picked === o.id && !result.correct}
            <button class="opt" class:meaning={q.dir === "word"} class:picked={picked === o.id && !result} class:right={isAnswer} class:wrong={isWrong}
              class:removed={o.removed} disabled={!!picked || o.removed} onclick={() => choose(o.id)}
              in:fly={{ y: 16, duration: 380, delay: 60 + i * 50, easing: cubicOut }}>
              <span class="key">{i + 1}</span><span class="txt">{o.text}</span>
              {#if isAnswer}<span class="mark" in:scale={{ duration: 400, easing: backOut }}><Icon name="check" size={18} stroke={2.6} /></span>{/if}
              {#if isWrong}<span class="mark" in:scale={{ duration: 400, easing: backOut }}><Icon name="x" size={18} stroke={2.6} /></span>{/if}
            </button>
          {/each}
        </div>

        {#if phase === "question"}
          {@const left = q.maxHints - q.hints}
          <div class="tools" out:fade={{ duration: 120 }}>
            <button class="lifeline" onclick={hint} disabled={left === 0 || !!picked} title="Remove a wrong option (H)">
              <span class="ll-icon"><Icon name="wand" size={18} stroke={2} /></span>
              <span class="ll-text"><b>Remove an option</b><small>{left === 0 ? "No more this question" : "Costs " + q.hintCost + " XP right away"}</small></span>
              <span class="ll-cost">−{q.hintCost}</span>
              <span class="pips" aria-label="{left} left">{#each Array(q.maxHints) as _, i}<i class:used={i >= left}></i>{/each}</span>
            </button>
          </div>
        {:else if result}
          <div class="feedback {result.correct ? 'good' : 'bad'}" in:fly={{ y: 24, duration: 450, easing: backOut }}>
            <div class="fb-main">
              {#if result.correct}
                <b>Correct</b>
                <span class="gain" in:scale={{ start: 0.5, duration: 500, easing: backOut }}>+{result.points} XP{#if result.bonus} <small>+{result.bonus} bonus</small>{/if}</span>
              {:else}
                <b>Not quite</b>
              {/if}
              {#if result.hintCost}<span class="spent">−{result.hintCost} for hints</span>{/if}
            </div>
            <div class="fb-word">
              <p><span class="w">{result.card.word}</span> <span class="muted small">{result.card.pos}</span></p>
              <p class="d">{result.meaning || result.card.definitions[0]}</p>
              {#if result.card.examples && result.card.examples[0]}<p class="ex">“{result.card.examples[0]}”</p>{/if}
            </div>
            <div class="fb-actions">
              <SaveButton word={result.answer} savedIn={result.saved} />
              <button class="btn primary next" onclick={() => (result.summary ? (phase = "summary") : next())}>
                {result.summary ? "See results" : "Next"}<Icon name="arrow" size={18} stroke={2.2} />
              </button>
            </div>
          </div>
        {/if}
      </div>
    {/key}
  {/if}

  {#if confirmLeave}
    <div class="scrim" in:fade={{ duration: 200 }} out:fade={{ duration: 150 }} onclick={() => (confirmLeave = false)} aria-hidden="true"></div>
    <div class="dialog glass" role="alertdialog" aria-modal="true" aria-labelledby="leave-title" aria-describedby="leave-text"
      in:scale={{ start: 0.9, duration: 300, easing: backOut }} out:scale={{ start: 0.95, duration: 150 }}>
      <span class="d-icon"><Icon name="door" size={24} /></span>
      <h2 id="leave-title">Leave this quiz?</h2>
      <p id="leave-text" class="muted">You're on question {q?.number} of {q?.total} with {Math.round(score.current)} XP.
        If you leave now, this quiz won't count: <b>no XP or coins</b>.</p>
      <div class="d-actions">
        <button class="btn primary big" bind:this={stayBtn} onclick={() => (confirmLeave = false)}>Keep playing</button>
        <button class="btn big danger" onclick={leave}>Leave quiz</button>
      </div>
    </div>
  {/if}
</div>

<style>
  .quiz { min-height: 100dvh; max-width: 760px; margin: 0 auto; padding: 0 1.2rem 2rem; display: flex; flex-direction: column; }
  .top { position: sticky; top: 10px; z-index: 5; display: flex; align-items: center; gap: 1rem; margin-top: 10px; padding: 0.5rem 1rem 0.5rem 0.5rem; border-radius: 999px; }
  .close { width: 38px; height: 38px; border-radius: 50%; border: 0; display: grid; place-items: center; color: var(--text-2); background: var(--fill); transition: transform 0.3s var(--spring); flex: none; }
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
  .close:hover { transform: rotate(90deg); color: var(--text); }
  .progress { flex: 1; display: grid; grid-template-columns: repeat(10, 1fr); gap: 5px; }
  .seg { height: 6px; border-radius: 999px; background: var(--fill); transition: background 0.4s var(--ease), transform 0.4s var(--spring); }
  .seg.done { background: var(--accent); }
  .seg.now { background: color-mix(in srgb, var(--accent) 45%, var(--fill)); transform: scaleY(1.35); }
  .score-pill { font-size: 0.85rem; color: var(--text-2); font-variant-numeric: tabular-nums; flex: none; }
  .score-pill b { color: var(--text); font-size: 1.1rem; font-family: var(--display); }

  .body { display: grid; gap: 1.1rem; padding-top: 1rem; }
  .body.center { justify-items: center; text-align: center; padding-top: 3rem; gap: 0.9rem; }

  .qcard { background: var(--surface); border-radius: 24px; padding: 1.4rem 1.5rem 1.7rem; box-shadow: var(--shadow-2); border: 0.5px solid var(--line); }
  .qmeta { display: flex; align-items: center; gap: 0.4rem; margin-bottom: 1rem; }
  .worth { margin-left: auto; display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; color: var(--text-2); }
  .worth b { color: var(--text); }
  .bonus { transition: opacity 0.4s; }
  .bonus.gone { opacity: 0.3; }
  .b-bg { fill: none; stroke: var(--fill); stroke-width: 3.5; }
  .b-fg { fill: none; stroke: var(--gold); stroke-width: 3.5; stroke-linecap: round; }
  .bonus text { font-size: 10px; font-weight: 700; fill: var(--gold-ink); }
  .ask { font-size: 0.82rem; color: var(--text-2); margin-bottom: 0.45rem; }
  .def { font-family: var(--serif); font-size: clamp(1.25rem, 3vw, 1.6rem); line-height: 1.4; letter-spacing: -0.01em; }
  .word { font-family: var(--display); font-size: clamp(2rem, 6vw, 2.8rem); font-weight: 700; letter-spacing: -0.03em; line-height: 1.1; overflow-wrap: anywhere; }

  .opts { display: grid; grid-template-columns: 1fr 1fr; gap: 0.7rem; }
  .opt {
    position: relative; display: flex; align-items: center; gap: 0.8rem; text-align: left; border: 0; border-radius: 18px;
    padding: 1.05rem 1.1rem; background: var(--surface); box-shadow: var(--shadow-1); outline: 2px solid transparent;
    font-size: 1.08rem; font-weight: 560; transition: transform 0.35s var(--spring), outline-color 0.2s, background 0.3s, opacity 0.3s, box-shadow 0.25s;
  }
  .opt:hover:enabled { transform: translateY(-2px); box-shadow: var(--shadow-2); }
  .opt:active:enabled { transform: scale(0.97); transition-duration: 0.08s; }
  .opt:disabled { cursor: default; }
  .key { width: 26px; height: 26px; border-radius: 8px; background: var(--fill); color: var(--text-2); display: grid; place-items: center; font-size: 0.78rem; font-weight: 650; flex: none; }
  .txt { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  .opt.picked { outline-color: var(--accent); }
  .opt.right { background: var(--good); color: #fff; animation: pop 0.45s var(--spring); }
  .opt.right .key { background: rgba(255, 255, 255, 0.25); color: #fff; }
  .opt.wrong { background: var(--bad); color: #fff; animation: shake 0.45s; }
  .opt.wrong .key { background: rgba(255, 255, 255, 0.25); color: #fff; }
  .opts.long { grid-template-columns: 1fr; }
  .opt.meaning { font-family: var(--serif); font-weight: 450; font-size: 1.02rem; line-height: 1.35; align-items: flex-start; }
  .opt.meaning .key { margin-top: 0.05rem; font-family: var(--sans, inherit); }
  .opt.removed { animation: vanish 0.5s var(--ease) forwards; box-shadow: none; }
  @keyframes vanish {
    0% { opacity: 1; filter: blur(0); transform: scale(1); }
    35% { opacity: 0.6; filter: blur(2px); transform: scale(0.97); }
    100% { opacity: 0.28; filter: blur(0); transform: scale(0.98); background: transparent; outline: 1.5px dashed var(--fill-2); outline-offset: -1.5px; }
  }
  .opt.removed .txt { text-decoration: line-through; text-decoration-color: var(--text-3); }
  .mark { width: 28px; height: 28px; border-radius: 50%; background: rgba(255, 255, 255, 0.25); display: grid; place-items: center; }
  @keyframes pop { 40% { transform: scale(1.04); } }
  @keyframes shake { 20%, 60% { transform: translateX(-6px); } 40%, 80% { transform: translateX(6px); } }

  .tools { display: flex; justify-content: center; }
  .lifeline {
    display: flex; align-items: center; gap: 0.75rem; border: 0; text-align: left; color: var(--text);
    padding: 0.55rem 0.9rem 0.55rem 0.55rem; border-radius: 999px; background: var(--surface); box-shadow: var(--shadow-1);
    outline: 0.5px solid var(--line); transition: transform 0.35s var(--spring), box-shadow 0.25s, opacity 0.3s;
  }
  .lifeline:hover:enabled { transform: translateY(-2px); box-shadow: var(--shadow-2); }
  .lifeline:hover:enabled .ll-icon { transform: rotate(-14deg) scale(1.08); }
  .lifeline:active:enabled { transform: scale(0.96); transition-duration: 0.08s; }
  .lifeline:disabled { opacity: 0.5; cursor: default; }
  .ll-icon { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; flex: none;
    background: color-mix(in srgb, var(--c-purple) 15%, transparent); color: var(--c-purple); transition: transform 0.4s var(--spring); }
  .ll-text { display: grid; line-height: 1.2; }
  .ll-text b { font-size: 0.92rem; font-weight: 620; }
  .ll-text small { font-size: 0.74rem; color: var(--text-2); }
  .ll-cost { font-family: var(--display); font-weight: 750; color: var(--bad-ink); background: var(--bad-soft); border-radius: 999px; padding: 0.2rem 0.55rem; font-size: 0.85rem; }
  .pips { display: flex; gap: 4px; }
  .pips i { width: 7px; height: 7px; border-radius: 50%; background: #7d7aff; transition: background 0.3s, transform 0.4s var(--spring); }
  .pips i.used { background: var(--fill-2); transform: scale(0.75); }
  .score-pill { position: relative; }
  .charge { position: absolute; right: 0; top: -0.2rem; font-family: var(--display); font-weight: 750; color: var(--bad-ink); pointer-events: none; animation: rise 1s var(--ease) forwards; }
  @keyframes rise { 0% { opacity: 0; transform: translateY(6px) scale(0.8); } 20% { opacity: 1; transform: translateY(0) scale(1.1); } 100% { opacity: 0; transform: translateY(-18px) scale(1); } }

  .feedback { border-radius: 20px; padding: 1rem 1.2rem; display: grid; gap: 0.6rem; }
  .feedback.good { background: var(--good-soft); }
  .feedback.bad { background: var(--bad-soft); }
  .fb-main { display: flex; align-items: baseline; gap: 0.6rem; flex-wrap: wrap; }
  .feedback.good b { color: var(--good-ink); }
  .feedback.bad b { color: var(--bad-ink); }
  .gain { font-family: var(--display); font-weight: 750; font-size: 1.3rem; color: var(--good-ink); }
  .gain small { font-size: 0.8rem; color: var(--gold-ink); }
  .spent { font-size: 0.82rem; font-weight: 600; color: var(--bad-ink); }
  .fb-word { display: grid; gap: 0.2rem; }
  .fb-word .w { font-family: var(--display); font-weight: 700; font-size: 1.15rem; }
  .fb-word .d { font-family: var(--serif); font-size: 1rem; line-height: 1.4; }
  .ex { font-family: var(--serif); font-style: italic; color: var(--text-2); font-size: 0.95rem; }
  .fb-actions { display: flex; justify-content: space-between; align-items: center; gap: 0.6rem; margin-top: 0.2rem; }

  .trophy { width: 72px; height: 72px; border-radius: 20px; display: grid; place-items: center; background: color-mix(in srgb, var(--c-gold) 16%, transparent); color: var(--c-gold); }
  .big-score { font-size: 4.5rem; line-height: 1; display: grid; font-variant-numeric: tabular-nums; }
  .debt { max-width: 340px; margin: -0.2rem 0 0; }
  .score-pill.neg b { color: var(--bad-ink); }
  .big-score small { font-size: 1rem; font-weight: 500; color: var(--text-2); letter-spacing: 0; }
  .sum-stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); width: min(360px, 100%); gap: 0.6rem; margin: 0.6rem 0 1rem; }
  .sum-stats div { display: grid; background: var(--surface); border-radius: 16px; padding: 0.8rem; box-shadow: var(--shadow-1); }
  .sum-stats b { font-size: 1.35rem; font-family: var(--display); display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; }
  .sum-stats span { font-size: 0.8rem; color: var(--text-2); }
  .actions { display: grid; gap: 0.6rem; width: min(360px, 100%); }
  .actions .btn { width: 100%; justify-content: center; }

  @media (max-width: 760px) {
    .quiz { padding: 0 0.9rem 1.5rem; }
    .opts { grid-template-columns: 1fr; gap: 0.55rem; }
    .opt { padding: 0.9rem 1rem; }
    .qcard { padding: 1.1rem 1.15rem 1.3rem; }
    .lifeline { width: 100%; }
    .ll-text { flex: 1; }
    .big-score { font-size: 3.6rem; }
  }
</style>
