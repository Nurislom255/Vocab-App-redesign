<!-- MnemonicsGame.svelte - Mnemonics (REDESIGN 3.6): waiting for random players, the friends room, the study time,
     the recall and the results. Everything follows the room state the server sends down the live stream.
     Study: the words as cards on wide screens, a list on phones; examples on request. "I'm ready" starts recall early.
     Others show as a "still studying" row of chips.
     Recall: a meaning, and the studied words to pick from (4 or 5); 12 s each; keys 1-5 pick too. Right / wrong
     shows briefly before the next question, whose time only starts when it appears.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { onMount, onDestroy } from "svelte";
  import { fly, fade, scale, slide } from "svelte/transition";
  import { backOut, cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import { go } from "../lib/app.svelte.js";
  import {
    mnemonics, connect, disconnect, startMnemonics, leaveMnemonics, skipWaiting, startRoom, playAgainTogether,
    doneStudying, answerQuestion,
  } from "../lib/mnemonics.svelte.js";

  const room = $derived(mnemonics.room);
  const meId = $derived(room ? room.me : null);
  const me = $derived(room ? room.players.find((p) => p.id === room.me) : null);
  const others = $derived(room ? room.players.filter((p) => p.id !== room.me) : []);
  const solo = $derived(room && room.kind === "solo");
  const stage = $derived(room && room.phase === "play" && me ? me.stage : null);
  const inGame = $derived(room && (room.phase === "ready" || room.phase === "play") && me && me.stage !== "done");

  // ---- Clock (only while this page is open) ----
  let now = $state(performance.now());
  let raf = 0;
  const tick = () => { now = performance.now(); sync(); raf = requestAnimationFrame(tick); };
  const secondsLeft = $derived(Math.ceil(Math.max(0, mnemonics.deadline - now) / 1000));
  const studyLeft = $derived(Math.max(0, mnemonics.studyEnds - now));
  let queueAt = $state(performance.now());
  $effect(() => { if (mnemonics.queue) queueAt = performance.now(); });
  const waitLeft = $derived(mnemonics.queue ? Math.max(0, Math.ceil((mnemonics.queue.startsInMs - (now - queueAt)) / 1000)) : 0);

  // ---- Study ----
  // Wide screens: 4 columns (3 on mid-size screens) on a 12-part grid, so the last row always fills the width:
  // 13 words = 3 rows of 4 + 1 full-width card; 10 words = 2 rows of 4 + 2 half-width cards. Phones: a list.
  let cols = $state(4);
  onMount(() => {
    const wide = matchMedia("(min-width: 980px)"), mid = matchMedia("(min-width: 701px)");
    const set = () => (cols = wide.matches ? 4 : mid.matches ? 3 : 1);
    set(); wide.addEventListener("change", set); mid.addEventListener("change", set);
    return () => { wide.removeEventListener("change", set); mid.removeEventListener("change", set); };
  });
  function span(i, n) {
    const rest = n % cols;
    return rest && i >= n - rest ? 12 / rest : 12 / cols;
  }
  let open = $state({});            // word id -> examples shown
  let readyBusy = $state(false);
  async function imReady() {
    if (readyBusy) return;
    readyBusy = true;
    await doneStudying();
    readyBusy = false;
  }

  // ---- Recall ----
  // shown: the question on screen. It stays a moment after it's answered (fb = the right / wrong), and the next one
  // takes its place when its time starts.
  let shown = $state(null);
  let fb = $state(null);
  let fbAt = 0;
  let busy = $state(false);
  function sync() {
    const r = mnemonics.room;
    if (!r || r.phase !== "play") { if (shown) { shown = null; fb = null; } return; }
    if (shown && !fb && r.last && r.last.seq === shown.seq) { fb = r.last; fbAt = performance.now(); }
    const q = r.question;
    if (q && (!shown || q.seq !== shown.seq) && performance.now() >= mnemonics.qShownAt - 30) { shown = q; fb = null; }
    else if (!q && shown && fb && performance.now() - fbAt > 900) { shown = null; fb = null; }
  }
  const qLeft = $derived(shown && !fb ? Math.max(0, mnemonics.qDeadline - now) : 0);
  async function pick(o) {
    if (busy || fb || !shown) return;
    const seq = shown.seq;
    busy = true;
    const r = await answerQuestion(seq, o.id);
    busy = false;
    if (r.error || !shown || shown.seq !== seq) return;
    fb = { seq, picked: o.id, rightId: r.rightId, right: r.right, points: r.points };
    fbAt = performance.now();
  }

  // ---- Leaving ----
  let confirmLeave = $state(false);
  let stayBtn = $state();
  async function askLeave() {
    if (inGame) { confirmLeave = true; await Promise.resolve(); stayBtn?.focus(); return; }
    leave();
  }
  async function leave() {
    confirmLeave = false;
    await leaveMnemonics();
    go("#/play/mnemonics");
  }
  function onBeforeUnload(e) { if (inGame) { e.preventDefault(); e.returnValue = ""; } }
  function onKey(e) {
    if (confirmLeave) { if (e.key === "Escape") confirmLeave = false; return; }
    if (e.key === "Escape") return askLeave();
    if (stage === "recall" && shown && !fb && /^[1-9]$/.test(e.key)) {
      const o = shown.options[Number(e.key) - 1];
      if (o) pick(o);
    }
  }

  // ---- After the game ----
  const setup = $derived(mnemonics.lastSetup || (room ? { opponents: room.kind, mode: room.mode, words: room.words } : null));
  async function playAgain() {
    const s = setup;
    await leaveMnemonics();
    await startMnemonics(s.opponents, s.mode || room?.mode, s.opponents === "random" ? null : s.words || room?.words);
  }
  const ordinal = (n) => n + (n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th");
  const tone = (l) => (l ? "lv " + l[0].toLowerCase() : "lv");
  const secs = (ms) => (ms / 1000).toFixed(1) + " s";
  const stageText = (p) => (p.left ? "left" : p.stage === "study" ? "still studying" : p.stage === "recall" ? p.answered + " of " + room.total : "done");

  onMount(() => {
    connect();
    raf = requestAnimationFrame(tick);
    addEventListener("keydown", onKey); addEventListener("beforeunload", onBeforeUnload);
  });
  onDestroy(() => {
    cancelAnimationFrame(raf);
    disconnect();
    removeEventListener("keydown", onKey); removeEventListener("beforeunload", onBeforeUnload);
  });
</script>

<div class="mn-page">
  {#if !mnemonics.loaded}
    <div class="center-screen"><div class="spinner"></div></div>

  {:else if !room && mnemonics.queue}
    <!-- Matchmaking -->
    <div class="center-screen" in:fade>
      <span class="big-icon"><Icon name="brain" size={34} /></span>
      <h1>Finding players</h1>
      <p class="muted">Looking for players at your level in {mnemonics.lastSetup && mnemonics.lastSetup.mode === "advanced" ? "Advanced" : "Standard"}. The range widens the longer you wait.</p>
      <div class="found" aria-label="{mnemonics.queue.found} of 4 players">
        {#each Array(4) as _, i}<span class:on={i < mnemonics.queue.found}>{#if i < mnemonics.queue.found}<Icon name="user" size={16} />{/if}</span>{/each}
      </div>
      <p class="muted small">{mnemonics.queue.found} of 4 found · bots fill the empty seats in {waitLeft}s</p>
      <div class="actions">
        <button class="btn primary big" onclick={skipWaiting}>Skip<small>{mnemonics.queue.found > 1 ? "start with who's here" : "play against bots"}</small></button>
        <button class="btn big" onclick={leave}>Cancel</button>
      </div>
    </div>

  {:else if !room}
    <div class="center-screen" in:fade>
      <h1>You're not in a game</h1>
      <p class="muted">The game may have ended while you were away.</p>
      <a class="btn primary big" href="#/play/mnemonics">Set up a game</a>
    </div>

  {:else if room.phase === "lobby"}
    <!-- Friends room -->
    <div class="lobby" in:fade>
      <button class="close" onclick={leave} aria-label="Leave the room"><Icon name="x" size={20} stroke={2.2} /></button>
      <p class="muted small">Room code · {room.modeName}</p>
      <h1 class="code">{room.code}</h1>
      <p class="muted">Friends join from Play → Mnemonics → Friends with this code.</p>
      <div class="seats">
        {#each Array(4) as _, i}
          {@const p = room.players[i]}
          <div class="seat-row card" class:empty={!p}>
            {#if p}
              <span class="avatar" class:me={p.id === meId}>{p.name[0]}</span>
              <span class="grow">{p.id === meId ? p.name + " (you)" : p.name}</span>
              {#if p.id === room.hostId}<span class="pill">Host</span>{/if}
            {:else}
              <span class="avatar ghost"><Icon name="bot" size={14} /></span><span class="grow muted">Open seat · a bot plays here if nobody joins</span>
            {/if}
          </div>
        {/each}
      </div>
      <p class="muted small">{room.modeName} · {room.total} words · Words: {room.words.label}</p>
      {#if room.hostId === meId}
        <button class="btn primary big" onclick={startRoom}>Start<Icon name="arrow" size={18} stroke={2.2} /></button>
      {:else}
        <p class="muted">Waiting for the host to start…</p>
      {/if}
      {#if room.replay}<p class="replay-note small">You've mastered almost all of these words, so this game gives you no coins or XP.</p>{/if}
    </div>

  {:else if room.phase === "ended"}
    <!-- Results -->
    {@const mine = room.results.find((r) => r.id === meId)}
    <div class="results" in:scale={{ start: 0.94, duration: 450, easing: backOut }}>
      <span class="trophy" class:first={mine && (solo ? mine.correct === room.total : mine.place === 1)}><Icon name={solo ? "brain" : "trophy"} size={34} /></span>
      {#if solo}
        <h1>{mine ? mine.correct + " of " + room.total + " recalled" : "Done"}</h1>
        <p class="muted">{room.modeName} · {mine ? "answered in " + secs(mine.timeMs) : ""}</p>
      {:else}
        <h1>{mine ? (mine.place === 1 ? "You win!" : "You placed " + ordinal(mine.place)) : "Game over"}</h1>
        <p class="muted">{room.modeName} · {room.kind === "bots" ? "Against bots" : room.kind === "friends" ? "With friends" : "Random players"} · {room.words.label}</p>
        <ol class="final">
          {#each room.results as r, i (r.id)}
            <li class:me={r.id === meId} in:fly={{ y: 14, duration: 380, delay: 120 + i * 80, easing: cubicOut }}>
              <span class="place">{r.place}</span><span class="grow">{r.id === meId ? "You" : r.name}{#if r.left}<small class="muted"> left</small>{/if}</span>
              <span class="muted small">{r.correct}/{room.total} · {secs(r.timeMs)}</span><b>{r.score}</b>
            </li>
          {/each}
        </ol>
        <p class="muted small">Most right answers wins; on a tie, the lower total time.</p>
      {/if}
      {#if mine}
        <div class="sum-stats">
          <div><b>{mine.score}</b><span>points</span></div>
          {#if mine.xp !== undefined}
            <div><b>+{mine.xp}</b><span>XP</span></div>
            <div><b class="coin"><Icon name="coin" size={20} />{mine.coins}</b><span>coins</span></div>
          {/if}
          {#if mine.ratingChange}<div><b class:up={mine.ratingChange > 0}>{mine.ratingChange > 0 ? "+" : ""}{mine.ratingChange}</b><span>rating</span></div>{/if}
        </div>
        {#if mine.personalBest}<p class="best-note"><Icon name="star" size={16} />New personal best! +20 XP</p>{/if}
        {#if room.levelAdjusted}<p class="muted small level-note">Players here have different levels, so points were adjusted to each player's level.</p>{/if}
        {#if mine.replay}<p class="replay-note small">No coins or XP: you had already mastered almost all of {room.words.label}. Pick other words for rewards.</p>{/if}
      {/if}
      {#if room.review}
        <ul class="review">
          {#each room.review as r, i}
            <li class={r.result} in:fly={{ y: 10, duration: 300, delay: 200 + i * 40 }}>
              <span class="mark">{#if r.result === "right"}<Icon name="check" size={14} stroke={3} />{:else if r.result === "missed"}–{:else}<Icon name="x" size={14} stroke={3} />{/if}</span>
              <span class="r-main">
                <b lang="en">{r.word}</b>{#if r.level}<span class={tone(r.level)}>{r.level}</span>{/if}
                <span class="muted">{r.meaning}</span>
                {#if r.picked}<span class="r-pick">You picked <i lang="en">{r.picked}</i></span>{:else if r.result === "timeout"}<span class="r-pick">Time ran out</span>{/if}
              </span>
              {#if r.points}<span class="r-pts">+{r.points}</span>{/if}
            </li>
          {/each}
        </ul>
      {/if}
      <div class="actions">
        {#if room.kind === "friends"}
          {#if room.hostId === meId}<button class="btn primary big" onclick={playAgainTogether}>Play again together</button>
          {:else}<p class="muted small">Waiting for the host to play again…</p>{/if}
        {:else}
          <button class="btn primary big" onclick={playAgain}><Icon name="brain" size={18} />Play again</button>
        {/if}
        <button class="btn big" onclick={async () => { await leaveMnemonics(); go("#/play/mnemonics"); }}>Change game</button>
        <button class="btn big" onclick={async () => { await leaveMnemonics(); go("#/"); }}><Icon name="home" size={18} />Home</button>
      </div>
    </div>

  {:else}
    <!-- The game -->
    {@const studying = room.phase === "ready" || stage === "study"}
    <header class="top glass">
      <button class="close" onclick={askLeave} aria-label="Leave the game"><Icon name="x" size={20} stroke={2.2} /></button>
      <div class="title">
        <b>{room.modeName}</b>
        <span class="muted small">{studying ? room.total + " words to study" : stage === "recall" && shown ? "Question " + shown.n + " of " + room.total : me ? me.correct + " of " + room.total + " right" : ""}</span>
      </div>
      {#if studying}
        <div class="clock" class:low={room.phase === "play" && studyLeft <= 10000}>
          <div class="t-bar"><i style="width:{room.phase === 'play' ? Math.min(100, (studyLeft / room.studyMs) * 100) : 100}%"></i></div>
          <span><Icon name="clock" size={15} />{room.phase === "play" ? Math.ceil(studyLeft / 1000) : room.studyMs / 1000}s</span>
        </div>
      {:else}
        <div class="clock" class:low={shown && !fb && qLeft <= 4000}>
          <div class="t-bar"><i style="width:{shown ? Math.min(100, (fb ? 0 : qLeft / room.questionMs) * 100) : 0}%"></i></div>
          <span><Icon name="clock" size={15} />{shown && !fb ? Math.ceil(qLeft / 1000) : 0}s</span>
        </div>
      {/if}
      <span class="my-score"><b>{me ? me.score : 0}</b> XP</span>
    </header>

    {#if !solo}
      <!-- Others: still studying, recalling (with progress) or done. -->
      <div class="chips">
        {#each others as p (p.id)}
          <span class="pchip {p.left ? 'gone' : 'st-' + p.stage}">
            <span class="avatar">{p.name[0]}{#if p.stage === "done" && !p.left}<span class="done-badge"><Icon name="check" size={10} stroke={3} /></span>{/if}</span>
            <span class="c-name">{p.name}</span>
            <span class="c-state">{#if p.stage === "study" && !p.left}<span class="dots"><i></i><i></i><i></i></span>{/if}{stageText(p)}</span>
          </span>
        {/each}
      </div>
    {/if}

    {#if room.phase === "ready"}
      <div class="ready" in:fade>
        {#key secondsLeft}<b in:scale={{ start: 1.6, duration: 400, easing: backOut }}>{Math.max(1, secondsLeft)}</b>{/key}
        <p class="muted">Get ready: {room.total} words, {room.studyMs / 1000} seconds to study them.</p>
      </div>

    {:else if stage === "study" && room.study}
      <p class="hint muted small">Study these. Then you'll see each meaning and pick its word. Recall starts by itself when the time is up.</p>
      <div class="study">
        {#each room.study as w, i (w.id)}
          <article class="s-card" class:full={span(i, room.study.length) === 12 && cols > 1} style="grid-column: span {span(i, room.study.length)}" in:fly={{ y: 12, duration: 360, delay: i * 35, easing: cubicOut }}>
            <div class="s-head">
              <b class="s-word" lang="en">{w.word}</b>
              {#if w.level}<span class="s-lv {tone(w.level)}">{w.level}</span>{/if}
            </div>
            {#if w.pos}<span class="s-pos">{w.pos}</span>{/if}
            <p class="s-def">{w.definition}</p>
            {#if w.examples.length}
              <button class="s-ex-btn" onclick={() => (open = { ...open, [w.id]: !open[w.id] })} aria-expanded={!!open[w.id]}>
                <Icon name="chevron" size={14} />{open[w.id] ? "Hide examples" : "Examples"}
              </button>
              {#if open[w.id]}
                <ul class="s-ex" transition:slide={{ duration: 220 }}>
                  {#each w.examples as ex}<li lang="en">{ex}</li>{/each}
                </ul>
              {/if}
            {/if}
          </article>
        {/each}
      </div>
      <button class="btn primary big ready-btn" onclick={imReady} disabled={readyBusy}>I'm ready<Icon name="arrow" size={18} stroke={2.2} /></button>

    {:else if stage === "recall" && shown}
      {#key shown.seq}
        <div class="recall" in:fly={{ x: 40, duration: 320, easing: cubicOut }}>
          <p class="q-label muted small">Which word means…</p>
          <div class="q-def card">{shown.definition}</div>
          <div class="opts" class:five={shown.options.length === 5}>
            {#each shown.options as o, i (o.id)}
              <button class="opt" lang="en" onclick={() => pick(o)} disabled={!!fb}
                class:right={fb && o.id === fb.rightId} class:wrong={fb && o.id === fb.picked && !fb.right} class:dim={fb && o.id !== fb.rightId && o.id !== fb.picked}>
                <span class="key">{i + 1}</span>{o.word}
              </button>
            {/each}
          </div>
          <p class="fb" class:good={fb && fb.right} class:bad={fb && !fb.right}>
            {#if fb}{fb.right ? "Right! +" + fb.points : fb.picked ? "Not that one." : "Time's up."}{:else}&nbsp;{/if}
          </p>
        </div>
      {/key}

    {:else}
      <div class="ready" in:fade>
        <span class="tile xl t-green"><Icon name="check" size={30} stroke={2.6} /></span>
        <h2>Done: {me ? me.correct : 0} of {room.total}</h2>
        <p class="muted">Waiting for the others…</p>
      </div>
    {/if}
  {/if}

  {#if confirmLeave}
    <div class="scrim" in:fade={{ duration: 200 }} out:fade={{ duration: 150 }} onclick={() => (confirmLeave = false)} aria-hidden="true"></div>
    <div class="dialog glass" role="alertdialog" aria-modal="true" aria-labelledby="leave-title"
      in:scale={{ start: 0.9, duration: 300, easing: backOut }} out:scale={{ start: 0.95, duration: 150 }}>
      <span class="d-icon"><Icon name="door" size={24} /></span>
      <h2 id="leave-title">Leave this game?</h2>
      <p class="muted">If you leave, <b>you get no XP or coins</b> for this game.</p>
      <div class="d-actions">
        <button class="btn primary big" bind:this={stayBtn} onclick={() => (confirmLeave = false)}>Keep playing</button>
        <button class="btn big danger" onclick={leave}>Leave game</button>
      </div>
    </div>
  {/if}
</div>

<style>
  .mn-page { min-height: 100dvh; padding: 0 1rem 2rem; max-width: 1100px; margin: 0 auto; }
  .grow { flex: 1; min-width: 0; }
  .center-screen { min-height: 90dvh; display: grid; place-content: center; justify-items: center; text-align: center; gap: 0.8rem; padding: 2rem 0; }
  .actions { display: grid; gap: 0.55rem; width: min(360px, 90vw); margin-top: 0.6rem; }
  .actions .btn { width: 100%; justify-content: center; }
  .actions .btn small { font-weight: 500; opacity: 0.8; margin-left: 0.4rem; }
  .spinner { width: 34px; height: 34px; border-radius: 50%; border: 3px solid var(--fill); border-top-color: var(--accent); animation: spin 0.8s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .big-icon { width: 72px; height: 72px; border-radius: 20px; display: grid; place-items: center; background: color-mix(in srgb, var(--c-purple) 15%, transparent); color: var(--c-purple); }
  .found { display: flex; gap: 0.5rem; }
  .found span { width: 38px; height: 38px; border-radius: 50%; border: 2px dashed var(--line-2); display: grid; place-items: center; transition: all 0.4s var(--spring); }
  .found span.on { border: 2px solid var(--accent); background: var(--accent-soft); color: var(--accent); transform: scale(1.06); }

  /* Friends room */
  .replay-note { max-width: 30rem; padding: 0.55rem 0.9rem; border-radius: 12px; background: var(--fill); color: var(--text-2); text-align: center; }
  .lobby { max-width: 460px; margin: 0 auto; padding: 3rem 0 2rem; display: grid; justify-items: center; text-align: center; gap: 0.7rem; position: relative; }
  .lobby .close { position: absolute; left: 0; top: 1rem; }
  .code { font-size: 3.6rem; letter-spacing: 0.25em; margin-right: -0.25em; font-variant-numeric: tabular-nums; }
  .seats { display: grid; gap: 0.5rem; width: 100%; margin: 0.6rem 0; }
  .seat-row { display: flex; align-items: center; gap: 0.7rem; padding: 0.7rem 0.9rem; text-align: left; }
  .seat-row.empty { background: transparent; box-shadow: none; outline: 1.5px dashed var(--line-2); outline-offset: -1.5px; }
  .avatar { width: 32px; height: 32px; border-radius: 50%; background: var(--fill); color: var(--text); display: grid; place-items: center; font-weight: 650; font-size: 0.85rem; position: relative; flex: none; }
  .avatar.me { background: var(--accent); color: #fff; }
  .avatar.ghost { color: var(--text-3); }

  /* Results */
  .results { max-width: 600px; margin: 0 auto; padding: 2.5rem 0 1rem; display: grid; justify-items: center; text-align: center; gap: 0.8rem; }
  .trophy { width: 72px; height: 72px; border-radius: 20px; display: grid; place-items: center; background: var(--fill); color: var(--text-2); }
  .trophy.first { background: color-mix(in srgb, var(--c-gold) 16%, transparent); color: var(--c-gold); }
  .final { list-style: none; padding: 0; margin: 0.4rem 0; display: grid; gap: 0.4rem; width: min(420px, 92vw); }
  .final li { display: flex; align-items: center; gap: 0.7rem; padding: 0.65rem 0.9rem; border-radius: 14px; background: var(--surface); box-shadow: var(--shadow-1); text-align: left; }
  .final li.me { outline: 2px solid var(--accent); }
  .final b { font-family: var(--display); font-size: 1.1rem; min-width: 2.5rem; text-align: right; }
  .place { width: 1.6rem; font-weight: 700; color: var(--text-2); }
  .sum-stats { display: flex; gap: 0.6rem; flex-wrap: wrap; justify-content: center; }
  .sum-stats div { display: grid; min-width: 88px; background: var(--surface); border-radius: 16px; padding: 0.7rem; box-shadow: var(--shadow-1); }
  .sum-stats b { font-size: 1.3rem; font-family: var(--display); display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; }
  .sum-stats b.up { color: var(--good-ink); }
  .sum-stats span { font-size: 0.8rem; color: var(--text-2); }
  .review { list-style: none; padding: 0; margin: 0.6rem 0 0; display: grid; gap: 0.35rem; width: 100%; text-align: left; }
  .review li { display: grid; grid-template-columns: 22px 1fr auto; gap: 0.6rem; align-items: start; padding: 0.6rem 0.8rem; border-radius: 12px; background: var(--surface); font-size: 0.9rem; }
  .r-main { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.2rem 0.5rem; min-width: 0; }
  .r-main .muted { flex-basis: 100%; line-height: 1.4; }
  .review b { font-family: var(--serif); font-weight: 600; }
  .r-pick { flex-basis: 100%; font-size: 0.8rem; color: var(--bad-ink); }
  .r-pts { font-weight: 650; color: var(--good-ink); font-variant-numeric: tabular-nums; }
  .review .mark { display: grid; place-items: center; width: 20px; height: 20px; border-radius: 50%; font-weight: 700; color: var(--text-3); }
  .review .right .mark { background: var(--good-soft); color: var(--good-ink); }
  .review .wrong .mark, .review .timeout .mark { background: var(--bad-soft); color: var(--bad); }

  /* Top bar */
  .top { position: sticky; top: 10px; z-index: 20; display: flex; align-items: center; gap: 0.9rem; margin: 10px auto 0; max-width: 760px; padding: 0.45rem 1rem 0.45rem 0.45rem; border-radius: 999px; }
  .close { width: 38px; height: 38px; border-radius: 50%; border: 0; display: grid; place-items: center; color: var(--text-2); background: var(--fill); transition: transform 0.3s var(--spring); flex: none; }
  .close:hover { transform: rotate(90deg); color: var(--text); }
  .title { display: grid; line-height: 1.15; white-space: nowrap; }
  .clock { flex: 1; display: flex; align-items: center; gap: 0.6rem; min-width: 0; }
  .t-bar { flex: 1; height: 6px; border-radius: 999px; background: var(--fill); overflow: hidden; }
  .t-bar i { display: block; height: 100%; background: var(--good); border-radius: inherit; transition: background 0.3s; }
  .clock span { display: inline-flex; align-items: center; gap: 0.3rem; font: 650 1.05rem/1 var(--display); font-variant-numeric: tabular-nums; min-width: 3.4rem; }
  .clock.low .t-bar i { background: var(--bad); }
  .clock.low span { color: var(--bad); }
  .my-score { display: inline-flex; align-items: baseline; gap: 0.25rem; font-size: 0.8rem; font-weight: 600; line-height: 1; color: var(--text-2); white-space: nowrap; }
  .my-score b { color: var(--text); font: 650 1.05rem/1 var(--display); font-variant-numeric: tabular-nums; }

  /* Others */
  .chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.45rem; max-width: 760px; margin: 0.8rem auto 0; }
  .pchip { display: inline-flex; align-items: center; gap: 0.45rem; padding: 0.3rem 0.75rem 0.3rem 0.3rem; border-radius: 999px; background: var(--surface); box-shadow: var(--shadow-1); font-size: 0.82rem; transition: opacity 0.3s; }
  .pchip.gone { opacity: 0.45; }
  .pchip .avatar { width: 26px; height: 26px; font-size: 0.75rem; }
  .pchip.st-done .avatar { background: var(--good-soft); color: var(--good-ink); }
  .c-name { font-weight: 600; max-width: 9rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .c-state { color: var(--text-2); display: inline-flex; align-items: center; gap: 0.3rem; font-variant-numeric: tabular-nums; }
  .dots { display: inline-flex; gap: 2px; }
  .dots i { width: 4px; height: 4px; border-radius: 50%; background: currentColor; animation: blink 1.2s infinite; }
  .dots i:nth-child(2) { animation-delay: 0.2s; }
  .dots i:nth-child(3) { animation-delay: 0.4s; }
  @keyframes blink { 0%, 80%, 100% { opacity: 0.25; } 40% { opacity: 1; } }
  .done-badge { position: absolute; right: -4px; bottom: -3px; width: 15px; height: 15px; border-radius: 50%; display: grid; place-items: center; background: var(--good); color: #fff; }

  .ready { min-height: 60dvh; display: grid; place-content: center; justify-items: center; gap: 0.6rem; text-align: center; }
  .ready b { font-family: var(--display); font-size: 5rem; line-height: 1; color: var(--accent); }
  .hint { text-align: center; margin: 1rem 0 0.8rem; }

  /* Study: cards on wide screens */
  .study { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 0.75rem; padding-bottom: 5.5rem; }
  .s-card { display: flex; flex-direction: column; gap: 0.35rem; min-width: 0; padding: 1rem 1.15rem 0.9rem; border-radius: 18px; background: var(--surface); box-shadow: var(--shadow-1); }
  .s-card.full { text-align: center; align-items: center; }
  .s-card.full .s-head { justify-content: center; }
  .s-card.full .s-def { max-width: 46rem; }
  .s-card.full .s-ex-btn { align-self: center; }
  .s-head { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; }
  .s-head .s-lv { font-size: 0.74rem; letter-spacing: 0.03em; padding: 0.28em 0.65em; border-radius: 8px; line-height: 1.2; }
  .s-word { font-family: var(--serif); font-size: 1.3rem; font-weight: 650; overflow-wrap: anywhere; }
  .s-pos { font-size: 0.78rem; font-style: italic; color: var(--text-3); margin-top: -0.2rem; }
  .s-def { margin: 0.1rem 0 0; font-size: 0.95rem; line-height: 1.45; color: var(--text-2); }
  .s-ex-btn { align-self: flex-start; display: inline-flex; align-items: center; gap: 0.25rem; margin-top: auto; padding: 0.2rem 0.1rem; border: 0; background: none; color: var(--accent); font-size: 0.82rem; font-weight: 600; }
  .s-ex-btn[aria-expanded="true"] :global(svg) { transform: rotate(90deg); }
  .s-ex-btn :global(svg) { transition: transform 0.2s; }
  .s-ex { margin: 0; padding-left: 1.1rem; display: grid; gap: 0.3rem; font-size: 0.88rem; line-height: 1.4; font-style: italic; color: var(--text-2); }
  /* A plain button floating at the bottom, no bar behind it. */
  .ready-btn { position: fixed; left: 50%; translate: -50% 0; bottom: calc(1.2rem + env(safe-area-inset-bottom)); z-index: 20; box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35); }

  /* Recall */
  .recall { max-width: 640px; margin: 1.6rem auto 0; display: grid; gap: 0.9rem; }
  .q-label { text-align: center; margin: 0; }
  .q-def { padding: 1.4rem 1.5rem; font-size: 1.2rem; line-height: 1.45; text-align: center; font-weight: 520; min-height: 6.5rem; display: grid; place-items: center; }
  .opts { display: grid; grid-template-columns: 1fr 1fr; gap: 0.55rem; }
  .opts.five .opt:last-child { grid-column: 1 / -1; }
  .opt {
    position: relative; display: flex; align-items: center; justify-content: center; gap: 0.6rem; min-height: 56px; padding: 0.7rem 2.6rem;
    border: 2px solid transparent; border-radius: 16px; background: var(--surface); box-shadow: var(--shadow-1); color: var(--text);
    font-family: var(--serif); font-size: 1.15rem; font-weight: 600; transition: transform 0.25s var(--spring), border-color 0.2s, background 0.25s, opacity 0.25s;
  }
  .opt:hover:enabled { transform: translateY(-1px); border-color: var(--line-2); }
  .opt:active:enabled { transform: scale(0.98); }
  .opt:disabled { cursor: default; }
  .key { position: absolute; left: 0.8rem; width: 22px; height: 22px; border-radius: 7px; display: grid; place-items: center; background: var(--fill); color: var(--text-3); font: 650 0.75rem var(--sans); }
  .opt.right { border-color: var(--good); background: var(--good-soft); color: var(--good-ink); animation: pop 0.45s var(--spring); }
  .opt.wrong { border-color: var(--bad); background: var(--bad-soft); color: var(--bad-ink); animation: shake 0.45s; }
  .opt.dim { opacity: 0.45; }
  @keyframes pop { 40% { transform: scale(1.04); } }
  @keyframes shake { 20%, 60% { transform: translateX(-5px); } 40%, 80% { transform: translateX(5px); } }
  .fb { text-align: center; margin: 0.2rem 0 0; font-weight: 650; min-height: 1.4em; }
  .fb.good { color: var(--good-ink); }
  .fb.bad { color: var(--bad-ink); }

  .lv { font: 700 0.7rem var(--sans); border-radius: 5px; padding: 0.1em 0.45em; background: #e6f1fb; color: #0c447c; flex: none; font-style: normal; }
  .lv.a { background: #e3f6e8; color: #1f7a37; }
  .lv.c { background: #fdf0dc; color: #8a4b00; }

  /* Leave dialog */
  .scrim { position: fixed; inset: 0; z-index: 50; background: rgba(0, 0, 0, 0.32); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
  .dialog { position: fixed; z-index: 51; left: 50%; top: 50%; translate: -50% -50%; width: min(380px, calc(100vw - 2rem)); display: grid; justify-items: center; text-align: center; gap: 0.5rem; padding: 1.6rem 1.4rem 1.3rem; border-radius: 24px; }
  .d-icon { width: 52px; height: 52px; border-radius: 16px; display: grid; place-items: center; background: var(--bad-soft); color: var(--bad); margin-bottom: 0.3rem; }
  .dialog h2 { font-size: 1.3rem; }
  .dialog p { font-size: 0.95rem; line-height: 1.45; }
  .dialog p b { color: var(--bad-ink); font-weight: 650; }
  .d-actions { display: grid; gap: 0.5rem; width: 100%; margin-top: 0.7rem; }

  /* Phones: the words as one list; options stack. */
  @media (max-width: 700px) {
    .mn-page { padding: 0 0.6rem 1.5rem; }
    .top { gap: 0.55rem; padding-right: 0.7rem; }
    .title .small { display: none; }
    .study { grid-template-columns: 1fr; gap: 0.55rem; }
    .study .s-card { grid-column: auto !important; padding: 0.85rem 1rem 0.75rem; gap: 0.25rem; border-radius: 16px; }
    .s-word { font-size: 1.15rem; }
    .s-def { font-size: 0.92rem; }
    .recall { margin-top: 1.1rem; }
    .q-def { font-size: 1.05rem; padding: 1.1rem; min-height: 5.5rem; }
    .opts { grid-template-columns: 1fr; }
    .opt { min-height: 52px; font-size: 1.08rem; }
    .code { font-size: 2.8rem; }
  }
  .best-note { display: flex; align-items: center; justify-content: center; gap: 0.4rem; margin: 0.6rem 0 0; font-weight: 600; color: var(--accent); }
  .level-note { text-align: center; margin: 0.4rem 0 0; }
</style>
