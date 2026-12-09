<!-- MatchingBoard.svelte - Matching (REDESIGN 3.5): waiting for random players, the friends room, the board and
     the results. Everything follows the room state the server sends down the live stream.
     The board: words on the left, meanings on the right, in rows of equal height. On phones the two columns slide:
     words fill the screen with the meanings peeking at the edge; picking one side slides to the other.
     Pick a word, then its meaning (or the meaning first). Right: both turn green and are crossed out, in place.
     Wrong: no points lost, but the word is locked (red, crossed out); the meaning stays. Others' progress shows live along the top.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { onMount, onDestroy } from "svelte";
  import { fly, fade, scale } from "svelte/transition";
  import { backOut, cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import PencilCursor from "../components/PencilCursor.svelte";
  import { go } from "../lib/app.svelte.js";
  import {
    matching, connect, disconnect, startMatching, leaveMatching, skipWaiting, startRoom, playAgainTogether, tryPair,
  } from "../lib/matching.svelte.js";

  const room = $derived(matching.room);
  const meId = $derived(room ? room.me : null);
  const me = $derived(room ? room.players.find((p) => p.id === room.me) : null);
  const others = $derived(room ? room.players.filter((p) => p.id !== room.me) : []);
  const solo = $derived(room && room.kind === "solo");
  const inGame = $derived(room && (room.phase === "ready" || room.phase === "play") && me && !me.done);
  const board = $derived(room ? room.board : null);

  // A clock for the timer, only while this page is open.
  let now = $state(performance.now());
  let raf = 0;
  const tick = () => { now = performance.now(); raf = requestAnimationFrame(tick); };
  const timeLeft = $derived(Math.max(0, matching.deadline - now));
  const secondsLeft = $derived(Math.ceil(timeLeft / 1000));
  let queueAt = $state(performance.now());
  $effect(() => { if (matching.queue) queueAt = performance.now(); });
  const waitLeft = $derived(matching.queue ? Math.max(0, Math.ceil((matching.queue.startsInMs - (now - queueAt)) / 1000)) : 0);

  // ---- Picking ----
  let word = $state(null);          // picked word id
  let meaning = $state(null);       // picked meaning id (when the meaning was picked first)
  let flash = $state({});           // id -> "right" | "wrong", for a short animation
  let busy = $state(false);
  $effect(() => { if (!room || room.phase !== "play") { word = null; meaning = null; } });

  // Phones show one column at a time ("words" or "meanings"); the other peeks at the edge.
  let narrow = $state(false);
  let view = $state("words");
  onMount(() => {
    const mq = matchMedia("(max-width: 700px)");
    const set = () => (narrow = mq.matches);
    set(); mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  });
  // On a phone, a tap on the peeking column only slides it into view, so a stray tap never answers.
  function pickWord(w) {
    if (busy || w.state !== "open" || room.phase !== "play") return;
    if (narrow && view !== "words") { view = "words"; return; }
    if (meaning) return send(w.id, meaning);
    word = word === w.id ? null : w.id;
    if (narrow && word) view = "meanings";
  }
  function pickMeaning(m) {
    if (busy || m.matched || room.phase !== "play") return;
    if (narrow && view !== "meanings") { view = "meanings"; return; }
    if (word) return send(word, m.id);
    meaning = meaning === m.id ? null : m.id;
    if (narrow && meaning) view = "words";
  }
  // The slide is a transform; the box itself must never scroll sideways (focus can try to), or the columns shift.
  let viewportEl = $state();
  $effect(() => { view; if (viewportEl) viewportEl.scrollLeft = 0; });
  // Swipe left or right to slide between the columns.
  let swipe = null;
  function swipeStart(e) { swipe = { x: e.clientX, y: e.clientY }; }
  function swipeEnd(e) {
    if (!swipe || !narrow) return;
    const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) view = dx < 0 ? "meanings" : "words";
  }
  async function send(w, m) {
    busy = true;
    const r = await tryPair(w, m);
    busy = false;
    word = null; meaning = null;
    if (narrow) view = "words";
    if (r.error) return;
    flash = { ...flash, [w]: r.right ? "right" : "wrong", [m]: r.right ? "right" : "wrong" };
    setTimeout(() => { const f = { ...flash }; delete f[w]; delete f[m]; flash = f; }, 700);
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
    await leaveMatching();
    go("#/play/matching");
  }
  function onBeforeUnload(e) { if (inGame) { e.preventDefault(); e.returnValue = ""; } }
  function onKey(e) {
    if (confirmLeave) { if (e.key === "Escape") confirmLeave = false; return; }
    if (e.key === "Escape") { if (word || meaning) { word = null; meaning = null; } else askLeave(); }
  }

  // ---- After the game ----
  const setup = $derived(matching.lastSetup || (room ? { opponents: room.kind, words: room.words } : null));
  async function playAgain() {
    const s = setup;
    await leaveMatching();
    await startMatching(s.opponents, s.opponents === "random" ? null : s.words || room?.words);
  }
  const ordinal = (n) => n + (n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th");
  const tone = (l) => (l ? "lv " + l[0].toLowerCase() : "lv");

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

<PencilCursor />
<div class="match-page">
  {#if !matching.loaded}
    <div class="center-screen"><div class="spinner"></div></div>

  {:else if !room && matching.queue}
    <!-- Matchmaking -->
    <div class="center-screen" in:fade>
      <span class="big-icon"><Icon name="match" size={34} /></span>
      <h1>Finding players</h1>
      <p class="muted">Looking for players at your level. The range widens the longer you wait.</p>
      <div class="found" aria-label="{matching.queue.found} of 4 players">
        {#each Array(4) as _, i}<span class:on={i < matching.queue.found}>{#if i < matching.queue.found}<Icon name="user" size={16} />{/if}</span>{/each}
      </div>
      <p class="muted small">{matching.queue.found} of 4 found · bots fill the empty seats in {waitLeft}s</p>
      <div class="actions">
        <button class="btn primary big" onclick={skipWaiting}>Skip<small>{matching.queue.found > 1 ? "start with who's here" : "play against bots"}</small></button>
        <button class="btn big" onclick={leave}>Cancel</button>
      </div>
    </div>

  {:else if !room}
    <div class="center-screen" in:fade>
      <h1>You're not in a game</h1>
      <p class="muted">The game may have ended while you were away.</p>
      <a class="btn primary big" href="#/play/matching">Set up a game</a>
    </div>

  {:else if room.phase === "lobby"}
    <!-- Friends room -->
    <div class="lobby" in:fade>
      <button class="close" onclick={leave} aria-label="Leave the room"><Icon name="x" size={20} stroke={2.2} /></button>
      <p class="muted small">Room code</p>
      <h1 class="code">{room.code}</h1>
      <p class="muted">Friends join from Play → Matching → Friends with this code.</p>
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
      <p class="muted small">Words: {room.words.label}</p>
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
      <span class="trophy" class:first={mine && (solo ? mine.matched === room.pairs : mine.place === 1)}><Icon name={solo ? "match" : "trophy"} size={34} /></span>
      {#if solo}
        <h1>{mine ? mine.matched + " of " + room.pairs + " matched" : "Done"}</h1>
        <p class="muted">{mine && mine.bonus ? "Finished with " + mine.bonus + " s to spare." : mine && mine.matched >= 7 ? "Time ran out." : "Match 7 or more to earn the time bonus."}</p>
      {:else}
        <h1>{mine ? (mine.place === 1 ? "You win!" : "You placed " + ordinal(mine.place)) : "Game over"}</h1>
        <p class="muted">{room.kind === "bots" ? "Against bots" : room.kind === "friends" ? "With friends" : "Random players"} · {room.words.label}</p>
        <ol class="final">
          {#each room.results as r, i (r.id)}
            <li class:me={r.id === meId} in:fly={{ y: 14, duration: 380, delay: 120 + i * 80, easing: cubicOut }}>
              <span class="place">{r.place}</span><span class="grow">{r.id === meId ? "You" : r.name}{#if r.left}<small class="muted"> left</small>{/if}</span>
              <span class="muted small">{r.matched}/{room.pairs}{r.bonus ? " · +" + r.bonus + " s" : ""}</span><b>{r.score}</b>
            </li>
          {/each}
        </ol>
      {/if}
      {#if mine}
        <div class="sum-stats">
          <div><b>{mine.score}</b><span>score</span></div>
          {#if mine.xp !== undefined}
            <div><b>+{mine.xp}</b><span>XP</span></div>
            <div><b class="coin"><Icon name="coin" size={20} />{mine.coins}</b><span>coins</span></div>
          {/if}
          {#if mine.ratingChange}<div><b class:up={mine.ratingChange > 0}>{mine.ratingChange > 0 ? "+" : ""}{mine.ratingChange}</b><span>rating</span></div>{/if}
        </div>
        {#if mine.personalBest}<p class="best-note"><Icon name="star" size={16} />New personal best! +20 XP</p>{/if}
        {#if room.levelAdjusted}<p class="muted small level-note">Players here have different levels, so points were adjusted to each player's level.</p>{/if}
        <p class="muted small">{mine.matched} matched · {mine.wrong} wrong{mine.bonus ? " · +" + mine.bonus + " time bonus" : ""}</p>
        {#if mine.replay}<p class="replay-note small">No coins or XP: you had already mastered almost all of {room.words.label}. Pick other words for rewards.</p>{/if}
      {/if}
      {#if room.review}
        <ul class="review">
          {#each room.review as r, i}
            <li class={r.result} in:fly={{ y: 10, duration: 300, delay: 200 + i * 40 }}>
              <span class="mark">{#if r.result === "matched"}<Icon name="check" size={14} stroke={3} />{:else if r.result === "wrong"}<Icon name="x" size={14} stroke={3} />{:else}–{/if}</span>
              <b lang="en">{r.word}</b><span class="muted">{r.meaning}</span>
            </li>
          {/each}
        </ul>
      {/if}
      <div class="actions">
        {#if room.kind === "friends"}
          {#if room.hostId === meId}<button class="btn primary big" onclick={playAgainTogether}>Play again together</button>
          {:else}<p class="muted small">Waiting for the host to play again…</p>{/if}
        {:else}
          <button class="btn primary big" onclick={playAgain}><Icon name="match" size={18} />Play again</button>
        {/if}
        <button class="btn big" onclick={async () => { await leaveMatching(); go("#/play/matching"); }}>Change game</button>
        <button class="btn big" onclick={async () => { await leaveMatching(); go("#/"); }}><Icon name="home" size={18} />Home</button>
      </div>
    </div>

  {:else}
    <!-- The game -->
    <header class="top glass">
      <button class="close" onclick={askLeave} aria-label="Leave the game"><Icon name="x" size={20} stroke={2.2} /></button>
      <div class="title">
        <b>Matching</b>
        <span class="muted small">{me ? me.matched : 0} of {room.pairs} matched</span>
      </div>
      <div class="clock" class:low={room.phase === "play" && secondsLeft <= 15}>
        <div class="bar"><i style="width:{room.phase === 'play' ? Math.min(100, (timeLeft / room.limitMs) * 100) : 100}%"></i></div>
        <span><Icon name="clock" size={15} />{room.phase === "play" ? secondsLeft : 90}s</span>
      </div>
      <span class="my-score"><b>{me ? me.score : 0}</b> XP</span>
    </header>

    {#if !solo}
      <div class="rivals">
        {#each others as p (p.id)}
          <div class="rival" class:gone={p.left}>
            <span class="avatar">{p.name[0]}{#if p.done}<span class="done-badge"><Icon name="check" size={10} stroke={3} /></span>{/if}</span>
            <div class="r-text">
              <span class="r-name">{p.name}{#if p.left} · left{/if}</span>
              <div class="r-bar"><i style="width:{(p.matched / room.pairs) * 100}%"></i></div>
            </div>
            <span class="r-score">{p.score}</span>
          </div>
        {/each}
      </div>
    {/if}

    {#if room.phase === "ready"}
      <div class="ready" in:fade>
        {#key secondsLeft}<b in:scale={{ start: 1.6, duration: 400, easing: backOut }}>{Math.max(1, secondsLeft)}</b>{/key}
        <p class="muted">Get ready. {solo ? "Match 10 words in 90 seconds." : "Same 10 words for everyone."}</p>
      </div>
    {:else if board}
      <p class="hint muted small">
        {#if me && me.done}You're done. Waiting for the others…
        {:else if word}Now pick its meaning.
        {:else if meaning}Now pick the word.
        {:else}Pick a word, then its meaning. A wrong try locks the word.{/if}
      </p>
      {#if narrow}
        <div class="tabs" role="tablist">
          <span class="tab-lens" style="transform: translateX({view === 'words' ? 0 : 100}%)"></span>
          <button role="tab" aria-selected={view === "words"} class:on={view === "words"} onclick={() => (view = "words")}>Words</button>
          <button role="tab" aria-selected={view === "meanings"} class:on={view === "meanings"} onclick={() => (view = "meanings")}>Meanings</button>
        </div>
      {/if}
      <div class="viewport v-{view}" bind:this={viewportEl} onscroll={() => (viewportEl.scrollLeft = 0)} onpointerdown={swipeStart} onpointerup={swipeEnd} onpointercancel={() => (swipe = null)}>
        <div class="board" class:finished={me && me.done}>
          {#each board.words as w, i (w.id)}
            {@const m = board.meanings[i]}
            <button class="word {w.state}" class:picked={word === w.id} class:flash-right={flash[w.id] === "right"} class:flash-wrong={flash[w.id] === "wrong"}
              disabled={w.state !== "open" || (me && me.done)} onclick={() => pickWord(w)} aria-pressed={word === w.id}>
              <span class="w-text" lang="en">{w.word}</span>
              {#if w.state === "matched"}<span class="w-tag"><Icon name="check" size={15} stroke={2.6} /></span>
              {:else if w.state === "locked"}<span class="w-tag"><Icon name="lock" size={14} /></span>
              {:else if w.level}<span class="w-tag {tone(w.level)}">{w.level}</span>{/if}
            </button>
            {#if m}
              <button class="meaning" class:matched={m.matched} class:picked={meaning === m.id} class:flash-right={flash[m.id] === "right"} class:flash-wrong={flash[m.id] === "wrong"}
                disabled={m.matched || (me && me.done)} onclick={() => pickMeaning(m)} aria-pressed={meaning === m.id}>
                {m.text}
              </button>
            {/if}
          {/each}
        </div>
      </div>
    {/if}
  {/if}

  {#if confirmLeave}
    <div class="scrim" in:fade={{ duration: 200 }} out:fade={{ duration: 150 }} onclick={() => (confirmLeave = false)} aria-hidden="true"></div>
    <div class="dialog glass" role="alertdialog" aria-modal="true" aria-labelledby="leave-title"
      in:scale={{ start: 0.9, duration: 300, easing: backOut }} out:scale={{ start: 0.95, duration: 150 }}>
      <span class="d-icon"><Icon name="door" size={24} /></span>
      <h2 id="leave-title">Leave this game?</h2>
      <p class="muted">You've matched {me ? me.matched : 0} of {room.pairs}. If you leave, <b>you get no XP or coins</b> for this game.</p>
      <div class="d-actions">
        <button class="btn primary big" bind:this={stayBtn} onclick={() => (confirmLeave = false)}>Keep playing</button>
        <button class="btn big danger" onclick={leave}>Leave game</button>
      </div>
    </div>
  {/if}
</div>

<style>
  .match-page { min-height: 100dvh; padding: 0 1rem 2rem; max-width: 1100px; margin: 0 auto; }
  .grow { flex: 1; min-width: 0; }
  .center-screen { min-height: 90dvh; display: grid; place-content: center; justify-items: center; text-align: center; gap: 0.8rem; padding: 2rem 0; }
  .actions { display: grid; gap: 0.55rem; width: min(360px, 90vw); margin-top: 0.6rem; }
  .actions .btn { width: 100%; justify-content: center; }
  .actions .btn small { font-weight: 500; opacity: 0.8; margin-left: 0.4rem; }
  .spinner { width: 34px; height: 34px; border-radius: 50%; border: 3px solid var(--fill); border-top-color: var(--accent); animation: spin 0.8s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  .big-icon { width: 72px; height: 72px; border-radius: 20px; display: grid; place-items: center; background: color-mix(in srgb, var(--c-green) 15%, transparent); color: var(--c-green); }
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
  .results { max-width: 560px; margin: 0 auto; padding: 2.5rem 0 1rem; display: grid; justify-items: center; text-align: center; gap: 0.8rem; }
  .trophy { width: 72px; height: 72px; border-radius: 20px; display: grid; place-items: center; background: var(--fill); color: var(--text-2); }
  .trophy.first { background: color-mix(in srgb, var(--c-gold) 16%, transparent); color: var(--c-gold); }
  .final { list-style: none; padding: 0; margin: 0.4rem 0; display: grid; gap: 0.4rem; width: min(400px, 92vw); }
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
  .review li { display: grid; grid-template-columns: 22px auto 1fr; gap: 0.6rem; align-items: baseline; padding: 0.55rem 0.8rem; border-radius: 12px; background: var(--surface); font-size: 0.9rem; }
  .review b { font-family: var(--serif); font-weight: 600; }
  .review .mark { display: grid; place-items: center; width: 20px; height: 20px; border-radius: 50%; align-self: center; font-weight: 700; color: var(--text-3); }
  .review .matched .mark { background: var(--good-soft); color: var(--good-ink); }
  .review .wrong .mark { background: var(--bad-soft); color: var(--bad); }

  /* Top bar */
  .top { position: sticky; top: 10px; z-index: 20; display: flex; align-items: center; gap: 0.9rem; margin: 10px auto 0; max-width: 760px; padding: 0.45rem 1rem 0.45rem 0.45rem; border-radius: 999px; }
  .close { width: 38px; height: 38px; border-radius: 50%; border: 0; display: grid; place-items: center; color: var(--text-2); background: var(--fill); transition: transform 0.3s var(--spring); flex: none; }
  .close:hover { transform: rotate(90deg); color: var(--text); }
  .title { display: grid; line-height: 1.15; }
  .clock { flex: 1; display: flex; align-items: center; gap: 0.6rem; min-width: 0; }
  .clock .bar { flex: 1; height: 6px; border-radius: 999px; background: var(--fill); overflow: hidden; }
  .clock .bar i { display: block; height: 100%; background: var(--good); border-radius: inherit; transition: background 0.3s; }
  /* The seconds and the XP use the same size and line, so they sit level in the bar. */
  .clock span { display: inline-flex; align-items: center; gap: 0.3rem; font: 650 1.05rem/1 var(--display); font-variant-numeric: tabular-nums; min-width: 3.4rem; }
  .clock.low .bar i { background: var(--bad); }
  .clock.low span { color: var(--bad); }
  .my-score { display: inline-flex; align-items: baseline; gap: 0.25rem; font-size: 0.8rem; font-weight: 600; line-height: 1; color: var(--text-2); white-space: nowrap; }
  .my-score b { color: var(--text); font: 650 1.05rem/1 var(--display); font-variant-numeric: tabular-nums; }

  /* Others' progress */
  .rivals { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.5rem; max-width: 760px; margin: 0.8rem auto 0; }
  .rival { display: flex; align-items: center; gap: 0.5rem; padding: 0.45rem 0.6rem; border-radius: 14px; background: var(--surface); box-shadow: var(--shadow-1); transition: opacity 0.3s; }
  .rival.gone { opacity: 0.45; }
  .rival .avatar { width: 28px; height: 28px; font-size: 0.78rem; }
  .done-badge { position: absolute; right: -4px; bottom: -3px; width: 15px; height: 15px; border-radius: 50%; display: grid; place-items: center; background: var(--good); color: #fff; }
  .r-text { flex: 1; min-width: 0; display: grid; gap: 0.25rem; }
  .r-name { font-size: 0.8rem; font-weight: 560; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .r-bar { height: 5px; border-radius: 999px; background: var(--fill); overflow: hidden; }
  .r-bar i { display: block; height: 100%; background: var(--good); border-radius: inherit; transition: width 0.5s var(--spring); }
  .r-score { font-family: var(--display); font-weight: 700; font-size: 0.95rem; font-variant-numeric: tabular-nums; }

  .ready { min-height: 60dvh; display: grid; place-content: center; justify-items: center; gap: 0.6rem; text-align: center; }
  .ready b { font-family: var(--display); font-size: 5rem; line-height: 1; color: var(--accent); }

  /* The board */
  .hint { text-align: center; margin: 1rem 0 0.7rem; min-height: 1.3em; }
  /* One grid, so a word and the meaning beside it always share a row height. */
  .board { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.6fr); gap: 0.5rem 1rem; align-items: stretch; }
  .board.finished { opacity: 0.6; pointer-events: none; }
  .word, .meaning {
    border: 2px solid transparent; background: var(--surface); color: var(--text); box-shadow: var(--shadow-1); border-radius: 14px;
    transition: transform 0.25s var(--spring), border-color 0.2s, background 0.25s, color 0.25s, opacity 0.3s;
  }
  .word { position: relative; display: grid; place-items: center; text-align: center; padding: 0.6rem 2.8rem; min-height: 48px; font-family: var(--serif); font-size: 1.08rem; font-weight: 600; }
  .w-text { min-width: 0; overflow-wrap: anywhere; }
  .w-tag { position: absolute; right: 0.75rem; top: 50%; translate: 0 -50%; display: grid; place-items: center; }
  .meaning { display: flex; align-items: center; text-align: left; padding: 0.65rem 0.9rem; font-size: 0.95rem; line-height: 1.4; }
  .word:hover:enabled, .meaning:hover:enabled { transform: translateY(-1px); }
  .word:active:enabled, .meaning:active:enabled { transform: scale(0.98); }
  .word.picked, .meaning.picked { border-color: var(--accent); background: var(--accent-soft); }
  /* Matched pairs stay in place, green and crossed out; a locked word is red and crossed out. */
  .word.matched, .meaning.matched { background: var(--good-soft); color: var(--good-ink); box-shadow: none; }
  .word.locked { background: var(--bad-soft); color: var(--bad-ink); box-shadow: none; }
  .word.matched .w-text, .word.locked .w-text, .meaning.matched { text-decoration: line-through; text-decoration-thickness: 1.5px; }
  .word:disabled, .meaning:disabled { cursor: default; }
  .flash-right { border-color: var(--good) !important; background: var(--good-soft) !important; animation: pop 0.45s var(--spring); }
  .flash-wrong { border-color: var(--bad) !important; background: var(--bad-soft) !important; animation: shake 0.45s; }
  @keyframes pop { 40% { transform: scale(1.04); } }
  @keyframes shake { 20%, 60% { transform: translateX(-5px); } 40%, 80% { transform: translateX(5px); } }
  .lv { font: 700 0.7rem var(--sans); border-radius: 5px; padding: 0.05em 0.4em; background: #e6f1fb; color: #0c447c; flex: none; }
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

  /* Phones: words in a grid above the meanings; others' progress as compact chips. */
  @media (max-width: 700px) {
    .match-page { padding: 0 0.6rem 1.5rem; }
    .top { gap: 0.55rem; padding-right: 0.7rem; }
    .title .small { display: none; }
    .rivals { gap: 0.35rem; }
    .rival { padding: 0.35rem 0.45rem; gap: 0.35rem; }
    .rival .avatar { display: none; }
    .r-name { font-size: 0.72rem; }
    /* Two columns, each almost a screen wide; the board slides so one fills the screen and the other peeks
       48px at the edge. Shift = half the board minus the peek and half the gap. */
    .tabs { position: relative; display: grid; grid-template-columns: 1fr 1fr; padding: 3px; border-radius: 12px; background: var(--fill); margin: 0 auto 0.6rem; max-width: 320px; }
    .tabs button { position: relative; z-index: 1; border: 0; background: none; padding: 0.4rem; font-weight: 600; font-size: 0.88rem; color: var(--text-2); }
    .tabs button.on { color: var(--text); }
    .tab-lens { position: absolute; top: 3px; bottom: 3px; left: 3px; width: calc(50% - 3px); border-radius: 9px; background: var(--surface); box-shadow: var(--shadow-1); transition: transform 0.3s var(--spring); }
    .viewport { overflow-x: clip; margin: 0 -0.6rem; padding: 2px 0.6rem 4px; touch-action: pan-y; }
    .board { width: calc(200% - 96px - 8px); grid-template-columns: 1fr 1fr; gap: 0.45rem 8px; transition: transform 0.32s cubic-bezier(0.2, 0.8, 0.2, 1); }
    .v-meanings .board { transform: translateX(calc(-50% + 52px)); }
    .v-words .meaning, .v-meanings .word { opacity: 0.4; }
    .word { padding: 0.5rem 2.6rem; min-height: 46px; font-size: 1.05rem; }
    .meaning { font-size: 0.92rem; padding: 0.55rem 0.8rem; }
    .code { font-size: 2.8rem; }
  }
  .best-note { display: flex; align-items: center; justify-content: center; gap: 0.4rem; margin: 0.6rem 0 0; font-weight: 600; color: var(--accent); }
  .level-note { text-align: center; margin: 0.4rem 0 0; }
</style>
