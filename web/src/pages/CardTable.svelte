<!-- CardTable.svelte - Card challenge: waiting for random players, the friends room, the table and the results.
     Everything on this page follows the room state the server sends down the live stream.
     Table (REDESIGN 4): you sit at the bottom; opponents' face-down cards are visible (left and right players' fans
     are vertical on wide screens). On phones the opponents sit in a row at the top with their score under their
     cards, and your cards stay at the bottom. When you have to answer, your hand slides down so the options are
     fully visible. With a mouse, hovering lifts a card and a click throws it; on touch screens the first tap lifts
     the card and the second throws it. Wide screens get a scoreboard on the right that reorders as scores change.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { onMount, onDestroy } from "svelte";
  import { fly, fade, scale } from "svelte/transition";
  import { flip } from "svelte/animate";
  import { backOut, cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import PencilCursor from "../components/PencilCursor.svelte";
  import { go, session } from "../lib/app.svelte.js";
  import {
    cards, connect, disconnect, startGame, leaveGame, skipWaiting, startRoom, playAgainTogether, setRoomMode, throwCard, answer,
  } from "../lib/cards.svelte.js";

  const room = $derived(cards.room);
  const meId = $derived(room ? room.me : null);
  const me = $derived(room ? room.players.find((p) => p.id === room.me) : null);
  const q = $derived(room ? room.question : null);
  const classic = $derived(room && room.mode === "classic");
  const inGame = $derived(room && !["lobby", "ended"].includes(room.phase));
  const byId = (id) => room.players.find((p) => p.id === id);

  // Opponents clockwise from you: left, across, right.
  const others = $derived.by(() => {
    if (!room) return [];
    const n = room.players.length, m = room.players.findIndex((p) => p.id === room.me);
    return Array.from({ length: n - 1 }, (_, k) => room.players[(m + 1 + k) % n]);
  });
  const standings = $derived(room ? [...room.players].sort((a, b) => b.score - a.score) : []);

  // A clock for the timers, only while this page is open.
  let now = $state(performance.now());
  let raf = 0;
  const tick = () => { now = performance.now(); raf = requestAnimationFrame(tick); };
  const timeLeft = $derived(Math.max(0, cards.deadline - now));
  const waitLeft = $derived(cards.queue ? Math.max(0, Math.ceil((cards.queue.startsInMs - (now - queueAt)) / 1000)) : 0);
  let queueAt = $state(performance.now());
  $effect(() => { if (cards.queue) queueAt = performance.now(); });

  // ---- Throwing ----
  const canHover = typeof matchMedia !== "undefined" && matchMedia("(hover: hover) and (pointer: fine)").matches;
  const myTurn = $derived(room && room.phase === "throw" && room.turnId === meId);
  let lifted = $state(null);       // a lifted card (touch: first tap)
  let twinFirst = $state(null);    // a Twin card waiting for its partner
  let duelCard = $state(null);     // a Duel card waiting for an opponent
  let busy = $state(false);
  $effect(() => { if (!myTurn) { lifted = null; twinFirst = null; duelCard = null; } });

  function tapCard(c) {
    if (!myTurn || busy) return;
    if (twinFirst) {
      if (c.id === twinFirst) { twinFirst = null; lifted = null; return; }
      return send({ card: twinFirst, second: c.id });
    }
    if (duelCard) { const same = c.id === duelCard; duelCard = null; lifted = null; if (same) return; }
    if (!canHover && lifted !== c.id) { lifted = c.id; return; }
    if (c.power && c.power.id === "twin" && room.hand.length > 1) { twinFirst = c.id; lifted = c.id; return; }
    if (c.power && c.power.id === "duel") { duelCard = c.id; lifted = c.id; return; }
    send({ card: c.id });
  }
  async function send(body) {
    busy = true;
    await throwCard(body);
    busy = false;
    lifted = null; twinFirst = null; duelCard = null;
  }

  // ---- Answering ----
  let picked = $state(null);
  let pickedFor = null;
  $effect(() => { if (q && q.id !== pickedFor) { pickedFor = q.id; picked = q.myAnswer; } });
  const canAnswer = $derived(q && room.phase === "question" && q.iAnswer && !q.myAnswer && !picked);
  // While a word is on the table your hand can't be played, so it slides down to make room (also when you threw it).
  const answering = $derived(!!q && (room.phase === "question" || room.phase === "reveal"));
  async function choose(id) {
    if (!canAnswer) return;
    picked = id;
    const r = await answer(id);
    if (!r) picked = null;
  }

  // ---- Scoreboard pop-up (screens without the scoreboard column) ----
  let showBoard = $state(false);
  const myRank = $derived(standings.findIndex((p) => p.id === meId) + 1);
  $effect(() => { if (!inGame) showBoard = false; });

  // ---- Leaving ----
  let confirmLeave = $state(false);
  let stayBtn = $state();
  async function askLeave() {
    if (inGame) { confirmLeave = true; await Promise.resolve(); stayBtn?.focus(); return; }
    await leave();
  }
  async function leave() {
    confirmLeave = false;
    await leaveGame();
    go("#/play/cards");
  }
  function onBeforeUnload(e) { if (inGame) { e.preventDefault(); e.returnValue = ""; } }
  function onKey(e) {
    if (confirmLeave) { if (e.key === "Escape") confirmLeave = false; return; }
    if (e.key === "Escape") { if (showBoard) showBoard = false; else askLeave(); return; }
    if (e.target.tagName === "INPUT") return;
    if (canAnswer && /^[1-4]$/.test(e.key)) { const o = q.options[Number(e.key) - 1]; if (o) choose(o.id); }
  }

  // ---- After the game ----
  const setup = $derived(cards.lastSetup || (room ? { mode: room.mode, opponents: room.kind, words: room.words } : null));
  async function playAgain() {
    const s = setup;
    await leaveGame();
    await startGame(s.mode, s.opponents, s.opponents === "random" ? null : s.words);
  }
  async function changeGame() { await leaveGame(); go("#/play/cards"); }

  onMount(() => {
    connect();
    raf = requestAnimationFrame(tick);
    addEventListener("keydown", onKey); addEventListener("beforeunload", onBeforeUnload);
  });
  onDestroy(() => {
    cancelAnimationFrame(raf);
    removeEventListener("keydown", onKey); removeEventListener("beforeunload", onBeforeUnload);
    disconnect();
  });

  const ordinal = (n) => n + (n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th");
  const tone = (lv) => (!lv ? "" : lv[0] === "A" ? "a" : lv[0] === "B" ? "b" : "c");
  const pts = (id) => (q && q.points ? q.points[id] || 0 : 0);
  const result = (id) => (q && q.results ? q.results.find((r) => r.id === id) : null);
  // Hand fan: spread, tilt and arc for card i of n (the sizes come from CSS).
  function fanStyle(i, n) {
    const d = i - (n - 1) / 2;
    return `--x:${d}; --r:${d * 6}deg; --a:${Math.abs(d)}; z-index:${i + 1};`;
  }
</script>

{#snippet backs(n, side)}
  <div class="fan {side}" aria-label="{n} cards">
    {#each Array(n) as _, i (i)}
      <span class="back" style="--d:{i - (n - 1) / 2}" in:fly={{ y: -30, duration: 400, delay: i * 70, easing: backOut }}><i>V</i></span>
    {/each}
  </div>
{/snippet}

{#snippet scoreRows()}
  <p class="b-title">Scoreboard</p>
  {#each standings as p, i (p.id)}
    <div class="b-row" class:me={p.id === meId} animate:flip={{ duration: 550, easing: cubicOut }}>
      <span class="b-rank">{i + 1}</span><span class="grow">{p.id === meId ? "You" : p.name}{#if p.left}<small class="muted"> left</small>{/if}</span>
      <b>{p.score}</b>
      {#if room.phase === "reveal" && pts(p.id)}{#key q.id}<span class="pop" class:neg={pts(p.id) < 0}>{pts(p.id) > 0 ? "+" : ""}{pts(p.id)}</span>{/key}{/if}
    </div>
  {/each}
  {#if room.log.length}<div class="log">{#each room.log.slice(-3) as line}<p>{line}</p>{/each}</div>{/if}
{/snippet}

{#snippet seatLabel(p)}
  {@const r = room.phase === "reveal" ? result(p.id) : null}
  <div class="who" class:turn={room.turnId === p.id && (room.phase === "throw" || room.phase === "question" || room.phase === "reveal")} class:gone={p.left}>
    <span class="avatar" class:me={p.id === meId}>{p.name[0]}
      {#if room.phase === "question" && p.answering && p.answered}<span class="status done" in:scale={{ duration: 300, easing: backOut }}><Icon name="check" size={11} stroke={3} /></span>{/if}
      {#if r}<span class="status {r.correct ? 'good' : 'bad'}" in:scale={{ duration: 300, easing: backOut }}><Icon name={r.correct ? "check" : "x"} size={11} stroke={3} /></span>{/if}
    </span>
    <span class="name">{p.id === meId ? "You" : p.name}{#if p.left}<small> left</small>{/if}</span>
    <span class="seat-score">{p.score}</span>
    {#if room.phase === "reveal" && pts(p.id)}{#key q.id}<span class="pop" class:neg={pts(p.id) < 0}>{pts(p.id) > 0 ? "+" : ""}{pts(p.id)}</span>{/key}{/if}
  </div>
{/snippet}

<PencilCursor />
<div class="cards-page">
  {#if !cards.loaded}
    <div class="center-screen"><div class="spinner"></div></div>

  {:else if !room && cards.queue}
    <!-- Matchmaking -->
    <div class="center-screen" in:fade>
      <div class="searching" aria-hidden="true">{#each Array(4) as _, i}<span class="back big" style="--k:{i}"><i>V</i></span>{/each}</div>
      <h1>Finding players</h1>
      <p class="muted">Looking for players at your level. The range widens the longer you wait.</p>
      <div class="found" aria-label="{cards.queue.found} of 4 players">
        {#each Array(4) as _, i}<span class:on={i < cards.queue.found}>{#if i < cards.queue.found}<Icon name="user" size={16} />{/if}</span>{/each}
      </div>
      <p class="muted small">{cards.queue.found} of 4 found · bots fill the empty seats in {waitLeft}s</p>
      <div class="actions">
        <button class="btn primary big" onclick={skipWaiting}>Skip<small>{cards.queue.found > 1 ? "start with who's here" : "play against bots"}</small></button>
        <button class="btn big" onclick={leave}>Cancel</button>
      </div>
    </div>

  {:else if !room}
    <div class="center-screen" in:fade>
      <h1>You're not in a game</h1>
      <p class="muted">The game may have ended while you were away.</p>
      <a class="btn primary big" href="#/play/cards">Set up a game</a>
    </div>

  {:else if room.phase === "lobby"}
    <!-- Friends room -->
    <div class="lobby" in:fade>
      <button class="close" onclick={leave} aria-label="Leave the room"><Icon name="x" size={20} stroke={2.2} /></button>
      <p class="muted small">Room code</p>
      <h1 class="code">{room.code}</h1>
      <p class="muted">Friends join from Play → Card challenge → Friends with this code.</p>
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
      {#if room.hostId === meId}
        <div class="segmented">
          <button class:on={room.mode === "classic"} onclick={() => setRoomMode("classic")}>Classic</button>
          <button class:on={room.mode === "blitz"} onclick={() => setRoomMode("blitz")}>Blitz</button>
        </div>
        <p class="muted small">Words: {room.words.label}</p>
        <button class="btn primary big" onclick={startRoom}>Start {room.modeName}<Icon name="arrow" size={18} stroke={2.2} /></button>
      {:else}
        <p class="muted">{room.modeName} · {room.words.label} · waiting for the host to start…</p>
      {/if}
      {#if room.replay}<p class="replay-note small">You've mastered almost all of these words, so this game gives you no coins or XP.</p>{/if}
    </div>

  {:else if room.phase === "ended"}
    <!-- Results -->
    {@const mine = room.results.find((r) => r.id === meId)}
    <div class="center-screen results" in:scale={{ start: 0.94, duration: 450, easing: backOut }}>
      <span class="trophy" class:first={mine && mine.place === 1}><Icon name="trophy" size={34} /></span>
      <h1>{mine ? (mine.place === 1 ? "You win!" : "You placed " + ordinal(mine.place)) : "Game over"}</h1>
      <p class="muted">{room.modeName} · {room.kind === "bots" ? "against bots" : room.kind === "friends" ? "with friends" : "random players"}</p>
      <ol class="final">
        {#each room.results as r, i (r.id)}
          <li class:me={r.id === meId} in:fly={{ y: 14, duration: 380, delay: 120 + i * 80, easing: cubicOut }}>
            <span class="place">{r.place}</span><span class="grow">{r.id === meId ? "You" : r.name}{#if r.left}<small class="muted"> left</small>{/if}</span>
            <span class="muted small">{r.correct} right</span><b>{r.score}</b>
          </li>
        {/each}
      </ol>
      {#if mine && mine.xp !== undefined}
        <div class="sum-stats">
          <div><b>+{mine.xp}</b><span>XP</span></div>
          <div><b class="coin"><Icon name="coin" size={20} />{mine.coins}</b><span>coins</span></div>
          {#if mine.ratingChange}<div><b class:up={mine.ratingChange > 0}>{mine.ratingChange > 0 ? "+" : ""}{mine.ratingChange}</b><span>rating</span></div>{/if}
        </div>
        {#if mine.personalBest}<p class="best-note"><Icon name="star" size={16} />New personal best! +20 XP</p>{/if}
        {#if room.levelAdjusted}<p class="muted small level-note">Players here have different levels, so points were adjusted to each player's level.</p>{/if}
        {#if mine.replay}<p class="replay-note small">No coins or XP: you had already mastered almost all of {room.words.label}. Pick other words for rewards.</p>{/if}
      {/if}
      <div class="actions">
        {#if room.kind === "friends"}
          {#if room.hostId === meId}<button class="btn primary big" onclick={playAgainTogether}>Play again together</button>
          {:else}<p class="muted small">Waiting for the host to play again…</p>{/if}
        {:else}
          <button class="btn primary big" onclick={playAgain}><Icon name="cards" size={18} />Play again</button>
        {/if}
        <button class="btn big" onclick={changeGame}>Change game</button>
        <button class="btn big" onclick={async () => { await leaveGame(); go("#/"); }}><Icon name="home" size={18} />Home</button>
      </div>
    </div>

  {:else}
    <!-- The table -->
    <header class="top glass">
      <button class="close" onclick={askLeave} aria-label="Leave the game"><Icon name="x" size={20} stroke={2.2} /></button>
      <div class="title">
        <b>{room.modeName}</b>
        <span class="muted small">{classic ? "Round " + room.round + " of " + room.rounds : "Word " + Math.max(1, room.questionNo) + " of 4"}</span>
      </div>
      <div class="rounds" aria-hidden="true">
        {#if classic}{#each Array(room.rounds) as _, i}<i class:done={i < room.round - 1} class:now={i === room.round - 1}></i>{/each}
        {:else}{#each Array(4) as _, i}<i class:done={i < room.questionNo - 1 || (i === room.questionNo - 1 && room.phase === "reveal")} class:now={i === room.questionNo - 1 && room.phase === "question"}></i>{/each}{/if}
      </div>
      <span class="my-score"><b>{me ? me.score : 0}</b> XP</span>
      <button class="score-btn" class:open={showBoard} onclick={() => (showBoard = !showBoard)} aria-expanded={showBoard} aria-label="Scoreboard, you are number {myRank}">
        <Icon name="trophy" size={16} />#{myRank}
      </button>
    </header>
    {#if showBoard}
      <div class="pop-scrim" onclick={() => (showBoard = false)} aria-hidden="true" in:fade={{ duration: 150 }} out:fade={{ duration: 120 }}></div>
      <div class="board-pop glass" role="dialog" aria-label="Scoreboard" in:scale={{ start: 0.9, duration: 260, easing: backOut }} out:scale={{ start: 0.95, duration: 140 }}>
        {@render scoreRows()}
      </div>
    {/if}

    <div class="arena">
      <div class="felt" class:blitz={!classic} class:asking={answering}>
        {#each others as p, i (p.id)}
          <div class="seat s{i}" class:picking={!!duelCard}>
            {#if classic}{@render backs(p.cards, i === 0 ? "left" : i === 2 ? "right" : "top")}{/if}
            {@render seatLabel(p)}
          </div>
        {/each}

        <div class="center">
          {#if room.phase === "deal" || room.phase === "roundEnd"}
            {#key room.phase + room.round}
              <div class="banner" in:scale={{ start: 0.8, duration: 450, easing: backOut }}>
                {#if room.phase === "deal"}
                  <b>{classic ? "Round " + room.round : "Blitz"}</b><span>{classic ? "New cards dealt: 3 words and 1 power card each." : "4 words, 10 seconds each."}</span>
                {:else}
                  <b>Round {room.round} done</b><span>{standings[0].id === meId ? "You're in the lead." : (standings[0].name + " leads with " + standings[0].score + ".")}</span>
                {/if}
              </div>
            {/key}

          {:else if room.phase === "throw"}
            {@const t = byId(room.turnId)}
            <div class="turn-box" in:fade={{ duration: 200 }}>
              {#if myTurn}
                {#if duelCard}
                  <p class="hint"><b>Duel.</b> Who has to answer?</p>
                  <div class="duel-pick" role="group" aria-label="Pick who has to answer">
                    {#each others as o, i (o.id)}
                      {#if !o.left}
                        <!-- each opponent flies in from their seat: left, across or right -->
                        <button class="duel-foe" style="--k:{i}" onclick={() => send({ card: duelCard, target: o.id })}
                          in:fly={{ x: i === 0 ? -220 : i === 2 ? 220 : 0, y: i === 1 ? -180 : 0, duration: 520, delay: 70 * i, easing: backOut }}
                          out:scale={{ start: 0.85, duration: 160 }}>
                          <span class="foe-av">{o.name[0]}</span>
                          <span class="foe-name">{o.name}</span>
                          <span class="foe-score">{o.score} XP</span>
                        </button>
                      {/if}
                    {/each}
                  </div>
                  <button class="link" onclick={() => { duelCard = null; lifted = null; }}>Pick another card</button>
                {:else if twinFirst}
                  <p class="hint"><b>Twin.</b> Pick a second card to throw with it.</p>
                {:else}
                  <p class="hint"><b>Your turn.</b> {canHover ? "Click a card to throw it at everyone." : "Tap a card to lift it, tap again to throw."}</p>
                {/if}
              {:else}
                <p class="hint">{t ? t.name : "Someone"} is choosing a card…</p>
              {/if}
              <div class="timer"><i style="width:{Math.min(100, (timeLeft / (room.timerMs || 15000)) * 100)}%"></i></div>
            </div>

          {:else if q}
            {#key q.id}
              <div class="qzone" in:fly={{ y: -40, duration: 450, easing: backOut }}>
                <div class="thrown" class:duel={q.power && q.power.id === "duel"}>
                  <div class="t-meta">
                    <span>{q.throwerId ? (q.iThrew ? "You threw" : byId(q.throwerId).name + " threw") : "Word " + room.questionNo + " of 4"} · {q.topic}</span>
                    <span class="chips">
                      {#if q.power}<span class="power-chip" title={q.power.text}>{q.power.name}</span>{/if}
                      {#if q.twin}<span class="power-chip soft">{q.twin} of 2</span>{/if}
                      {#if q.level}<span class="lv {tone(q.level)}">{q.level}</span>{/if}
                    </span>
                  </div>
                  {#if q.power && q.power.id === "duel"}<p class="duel-note">Duel: only {q.targetId === meId ? "you" : byId(q.targetId).name} answer{q.targetId === meId ? "" : "s"}.</p>{/if}
                  {#if q.iThrew}<p class="yours">Your card: <b>{q.word}</b></p>{/if}
                  <p class="def">{q.prompt}</p>
                </div>
                {#if room.phase === "question"}
                  <div class="timer"><i style="width:{Math.min(100, (timeLeft / q.limitMs) * 100)}%"></i></div>
                {/if}
                <div class="opts">
                  {#each q.options as o, i (o.id)}
                    {@const isAnswer = q.answer === o.id && room.phase === "reveal"}
                    {@const isWrong = room.phase === "reveal" && picked === o.id && o.id !== q.answer}
                    <button class="opt" class:picked={picked === o.id && room.phase === "question"} class:right={isAnswer} class:wrong={isWrong}
                      class:mine={q.iThrew && o.id === q.answer} disabled={!canAnswer} onclick={() => choose(o.id)}
                      in:fly={{ y: 14, duration: 340, delay: 120 + i * 45, easing: cubicOut }}>
                      {#if q.iAnswer}<span class="key">{i + 1}</span>{/if}<span class="txt">{o.text}</span>
                    </button>
                  {/each}
                </div>
                <p class="status-line">
                  {#if room.phase === "reveal"}<b>{q.summary}</b>
                  {:else if q.iThrew}Waiting for answers…
                  {:else if !q.iAnswer}Only {byId(q.targetId).name} answers this one.
                  {:else if picked}Locked in. Waiting for the others…
                  {:else}Which word has this meaning?{/if}
                </p>
              </div>
            {/key}
          {/if}
        </div>

        {#if classic && room.hand}
          <div class="hand" class:down={answering} class:my-turn={myTurn}>
            {#each room.hand as c, i (c.id)}
              <button class="face" class:power={c.power} class:lifted={lifted === c.id || twinFirst === c.id} class:hoverable={canHover && myTurn}
                style={fanStyle(i, room.hand.length)} disabled={!myTurn || busy}
                onclick={() => tapCard(c)} title={c.power ? c.power.name + ": " + c.power.text : ""}
                in:fly={{ y: 80, duration: 500, delay: i * 90, easing: backOut }} out:fly={{ y: -160, duration: 380, easing: cubicOut }}>
                <span class="f-top">
                  {#if c.level}<span class="lv {tone(c.level)}">{c.level}</span>{:else}<span></span>{/if}
                  {#if c.power}<span class="power-chip">{c.power.name}</span>{/if}
                </span>
                <span class="f-word" class:long={c.word.length > 10} lang="en">{c.word}</span>
                <span class="f-pos">{c.pos}</span>
                {#if c.power}<span class="f-power">{c.power.text}</span>{/if}
              </button>
            {/each}
          </div>
        {/if}
        <div class="me-seat" class:down={answering}>{#if me}{@render seatLabel(me)}{/if}</div>
      </div>

      <aside class="board" aria-label="Scoreboard">
        {@render scoreRows()}
      </aside>
    </div>
  {/if}

  {#if confirmLeave}
    <div class="scrim" in:fade={{ duration: 200 }} out:fade={{ duration: 150 }} onclick={() => (confirmLeave = false)} aria-hidden="true"></div>
    <div class="dialog glass" role="alertdialog" aria-modal="true" aria-labelledby="leave-title"
      in:scale={{ start: 0.9, duration: 300, easing: backOut }} out:scale={{ start: 0.95, duration: 150 }}>
      <span class="d-icon"><Icon name="door" size={24} /></span>
      <h2 id="leave-title">Leave this game?</h2>
      <p class="muted">You're {classic ? "in round " + room.round + " of " + room.rounds : "on word " + room.questionNo + " of 4"} with {me ? me.score : 0} points. If you leave, the server plays your
        cards and <b>you get no XP or coins</b>.</p>
      <div class="d-actions">
        <button class="btn primary big" bind:this={stayBtn} onclick={() => (confirmLeave = false)}>Keep playing</button>
        <button class="btn big danger" onclick={leave}>Leave game</button>
      </div>
    </div>
  {/if}
</div>

<style>
  .cards-page {
    --felt: #0f6e56; --felt-2: #0b5a46; --felt-rim: #084537; --felt-ink: #e1f5ee; --felt-soft: rgba(225, 245, 238, 0.72);
    --paper: #fbf7ec; --paper-ink: #2c2c2a; --back: #26215c; --back-line: #afa9ec; --back-in: #534ab7;
    min-height: 100dvh; padding: 0 1rem 1rem; max-width: 1560px; margin: 0 auto;
  }
  :global([data-theme="dark"]) .cards-page { --felt: #0c5a47; --felt-2: #084537; --felt-rim: #05302a; }
  .grow { flex: 1; min-width: 0; }
  .center-screen { min-height: 90dvh; display: grid; place-content: center; justify-items: center; text-align: center; gap: 0.8rem; padding: 2rem 0; }
  .actions { display: grid; gap: 0.55rem; width: min(360px, 90vw); margin-top: 0.6rem; }
  .actions .btn { width: 100%; justify-content: center; }
  .actions .btn small { font-weight: 500; opacity: 0.8; margin-left: 0.4rem; }
  .spinner { width: 34px; height: 34px; border-radius: 50%; border: 3px solid var(--fill); border-top-color: var(--accent); animation: spin 0.8s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* Card backs. On the table their size comes from --bw / --bh, set on .felt. */
  .back {
    width: var(--bw, 34px); height: var(--bh, 50px); border-radius: calc(var(--bw, 34px) * 0.16); background: var(--back); border: 1.5px solid var(--back-line);
    display: grid; place-items: center; position: relative; box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
  }
  .back::before { content: ""; position: absolute; inset: 3px; border: 1px solid var(--back-in); border-radius: calc(var(--bw, 34px) * 0.1); }
  .back i { font-style: normal; font-family: var(--serif); color: var(--back-line); font-size: calc(var(--bw, 34px) * 0.34); position: relative; }
  .fan { position: relative; width: calc(var(--bw) * 2.4); height: calc(var(--bh) + 10px); display: flex; justify-content: center; }
  .fan .back { position: absolute; bottom: 0; transform-origin: 50% 160%; transform: translateX(calc(var(--d) * var(--bw) * 0.2)) rotate(calc(var(--d) * 13deg)); }
  .fan.top { transform: rotate(180deg); }
  .fan.left { transform: rotate(90deg); }
  .fan.right { transform: rotate(-90deg); }

  /* Matchmaking */
  .searching { position: relative; width: 120px; height: 90px; margin-bottom: 0.6rem; }
  .back.big { --bw: 50px; --bh: 72px; position: absolute; left: 35px; top: 6px; animation: shuffle 2.4s var(--ease) infinite; animation-delay: calc(var(--k) * 0.15s); }
  @keyframes shuffle { 0%, 100% { transform: rotate(calc((var(--k) - 1.5) * 10deg)) translateX(calc((var(--k) - 1.5) * 14px)); } 50% { transform: rotate(0) translateX(0) translateY(-6px); } }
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
  .trophy { width: 72px; height: 72px; border-radius: 20px; display: grid; place-items: center; background: var(--fill); color: var(--text-2); }
  .trophy.first { background: color-mix(in srgb, var(--c-gold) 16%, transparent); color: var(--c-gold); }
  .final { list-style: none; padding: 0; margin: 0.4rem 0; display: grid; gap: 0.4rem; width: min(400px, 92vw); }
  .final li { display: flex; align-items: center; gap: 0.7rem; padding: 0.65rem 0.9rem; border-radius: 14px; background: var(--surface); box-shadow: var(--shadow-1); text-align: left; }
  .final li.me { outline: 2px solid var(--accent); }
  .final b { font-family: var(--display); font-size: 1.1rem; min-width: 2.5rem; text-align: right; }
  .place { width: 26px; height: 26px; border-radius: 50%; background: var(--fill); display: grid; place-items: center; font-weight: 700; font-size: 0.85rem; }
  .sum-stats { display: flex; gap: 0.6rem; }
  .sum-stats div { display: grid; min-width: 96px; background: var(--surface); border-radius: 16px; padding: 0.7rem; box-shadow: var(--shadow-1); }
  .sum-stats b { font-size: 1.3rem; font-family: var(--display); display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; }
  .sum-stats b.up { color: var(--good-ink); }
  .sum-stats span { font-size: 0.8rem; color: var(--text-2); }

  /* Top bar */
  .top { position: sticky; top: 10px; z-index: 20; display: flex; align-items: center; gap: 0.9rem; margin: 10px auto 0; max-width: 760px; padding: 0.45rem 1rem 0.45rem 0.45rem; border-radius: 999px; }
  .close { width: 38px; height: 38px; border-radius: 50%; border: 0; display: grid; place-items: center; color: var(--text-2); background: var(--fill); transition: transform 0.3s var(--spring); flex: none; }
  .close:hover { transform: rotate(90deg); color: var(--text); }
  .title { display: grid; line-height: 1.15; }
  .rounds { flex: 1; display: flex; gap: 5px; justify-content: center; }
  .rounds i { width: 34px; height: 6px; border-radius: 999px; background: var(--fill); }
  .rounds i.done { background: var(--accent); }
  .rounds i.now { background: color-mix(in srgb, var(--accent) 50%, var(--fill)); }
  .my-score { display: inline-flex; align-items: baseline; gap: 0.25rem; font-size: 0.8rem; font-weight: 600; line-height: 1; color: var(--text-2); }
  .my-score b { color: var(--text); font: 650 1.05rem/1 var(--display); font-variant-numeric: tabular-nums; }

  /* Table. Everything on the felt is sized from the felt itself (container units), so the table, the cards and the
     text grow on big screens and shrink to fit small ones.
       --ch / --cw  your cards (height / width), --sp  spread between them
       --bw / --bh  opponents' card backs, --av  avatars */
  .arena { display: flex; gap: 1.2rem; align-items: flex-start; justify-content: center; margin-top: 0.9rem; }
  .felt {
    container-type: size;
    --ch: min(25cqh, calc(19cqw / 0.72)); --cw: calc(var(--ch) * 0.72); --sp: calc(var(--cw) * 0.8);
    --bw: min(7cqh, 6cqw); --bh: calc(var(--bw) * 1.45); --av: clamp(32px, 5.5cqh, 50px);
    position: relative; flex: 1; max-width: 1240px; height: min(940px, calc(100dvh - 92px)); min-height: 540px; border-radius: 44px; overflow: hidden;
    background: radial-gradient(ellipse at 50% 45%, var(--felt) 0%, var(--felt-2) 100%); border: 6px solid var(--felt-rim); color: var(--felt-ink);
    box-shadow: inset 0 0 60px rgba(0, 0, 0, 0.25), var(--shadow-2);
  }
  .seat { position: absolute; display: flex; flex-direction: column; align-items: center; gap: 0.35rem; }
  .seat.s1 { top: 1.2cqh; left: 50%; translate: -50% 0; }
  .seat.s1 > .fan { margin-bottom: calc(var(--bh) * 0.35); }
  .seat.s0 { left: 2.5cqw; top: 30%; }
  .seat.s2 { right: 2.5cqw; top: 30%; }
  /* The side fans are turned 90°, so they need room above and below. */
  .seat.s0 > .fan, .seat.s2 > .fan { margin: calc(var(--bw) * 0.5) 0 calc(var(--bw) * 0.65); }
  .felt.blitz .seat.s1 { top: 3cqh; }
  .who { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; font-size: clamp(0.8rem, 1.9cqh, 1.05rem); position: relative; transition: opacity 0.3s; }
  .who .avatar {
    width: var(--av); height: var(--av); font-size: calc(var(--av) * 0.42);
    background: rgba(0, 0, 0, 0.28); color: var(--felt-ink); border: 1.5px solid rgba(225, 245, 238, 0.45); transition: box-shadow 0.3s, border-color 0.3s;
  }
  .who .avatar.me { background: var(--accent); border-color: #fff; }
  .who.turn .avatar { border-color: #fac775; box-shadow: 0 0 0 4px rgba(250, 199, 117, 0.35), 0 0 22px rgba(250, 199, 117, 0.6); }
  .who.gone { opacity: 0.45; }
  .name { font-weight: 560; max-width: 8em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .seat-score { display: none; font-family: var(--display); font-weight: 700; font-size: 0.9em; background: #fac775; color: #412402; border-radius: 999px; padding: 0 0.5em; }
  .status { position: absolute; right: -5px; bottom: -4px; width: calc(var(--av) * 0.5); height: calc(var(--av) * 0.5); border-radius: 50%; display: grid; place-items: center; color: #fff; border: 1.5px solid var(--felt-2); }
  .status.done { background: #8e8e93; }
  .status.good { background: var(--good); }
  .status.bad { background: var(--bad); }
  .pop { position: absolute; top: -0.4rem; right: -1.8rem; font-family: var(--display); font-weight: 800; font-size: 1.15em; color: #fac775; pointer-events: none; animation: rise 1.6s var(--ease) forwards; }
  .pop.neg { color: #ff8a80; }
  @keyframes rise { 0% { opacity: 0; transform: translateY(6px) scale(0.7); } 15% { opacity: 1; transform: translateY(0) scale(1.15); } 100% { opacity: 0; transform: translateY(-26px) scale(1); } }

  .center {
    position: absolute; display: grid; place-items: center;
    left: calc(2.5cqw + var(--bh) + 48px); right: calc(2.5cqw + var(--bh) + 48px);
    top: calc(1.2cqh + var(--bh) * 1.35 + var(--av) + 3rem); bottom: calc(var(--ch) * 0.75 + 5cqh);
  }
  .felt.blitz .center { top: calc(3cqh + var(--av) + 3rem); bottom: calc(var(--av) + 8cqh); }
  .banner { display: grid; justify-items: center; gap: 0.3rem; text-align: center; }
  .banner b { font-family: var(--display); font-size: clamp(2rem, 5cqh, 3.2rem); letter-spacing: -0.02em; }
  .banner span { color: var(--felt-soft); font-size: clamp(0.95rem, 2cqh, 1.25rem); }
  .turn-box { display: grid; justify-items: center; gap: 1rem; text-align: center; width: min(32rem, 100%); }
  .hint { font-size: clamp(1rem, 2.5cqh, 1.45rem); }
  .hint b { color: #fac775; }
  .duel-pick { display: flex; gap: clamp(0.5rem, 2cqw, 1rem); flex-wrap: wrap; justify-content: center; }
  /* While picking a Duel opponent, the seats fade: their players have "come forward" to the middle. */
  .seat { transition: opacity 0.25s; }
  .seat.picking { opacity: 0.25; }
  .duel-foe {
    display: grid; justify-items: center; gap: 0.35rem; min-width: clamp(6.5rem, 18cqw, 9rem);
    padding: 0.9rem 0.8rem 0.8rem; border-radius: 16px; border: 2px solid #7f77dd;
    background: #fbf7ee; color: #26215c; box-shadow: 0 8px 22px rgba(0, 0, 0, 0.3);
    transition: transform 0.18s var(--spring, ease), box-shadow 0.18s, background 0.18s;
    animation: foe-glow 1.6s ease-in-out infinite; animation-delay: calc(var(--k) * 0.2s);
  }
  .duel-foe:hover, .duel-foe:focus-visible { animation: none; transform: translateY(-6px) scale(1.05); background: #fff; box-shadow: 0 14px 30px rgba(0, 0, 0, 0.35), 0 0 0 4px rgba(127, 119, 221, 0.45); }
  .duel-foe:active { transform: scale(0.96); }
  .foe-av { width: 3rem; height: 3rem; border-radius: 50%; display: grid; place-items: center; font-weight: 700; font-size: 1.3rem; background: var(--fill-2); color: var(--text); }
  .foe-name { font-weight: 650; font-size: 1rem; max-width: 9rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .foe-score { font-family: var(--display); font-weight: 700; font-size: 0.82rem; background: #fac775; color: #412402; border-radius: 999px; padding: 0.05em 0.6em; }
  @keyframes foe-glow { 0%, 100% { box-shadow: 0 8px 22px rgba(0, 0, 0, 0.3); } 50% { box-shadow: 0 8px 22px rgba(0, 0, 0, 0.3), 0 0 0 5px rgba(127, 119, 221, 0.35); } }
  @media (prefers-reduced-motion: reduce) { .duel-foe { animation: none; } }
  .link { border: 0; background: none; color: var(--felt-soft); text-decoration: underline; font-size: 0.9rem; }
  .timer { width: min(30rem, 100%); height: clamp(6px, 0.9cqh, 9px); border-radius: 999px; background: rgba(0, 0, 0, 0.3); overflow: hidden; }
  .timer i { display: block; height: 100%; background: #fac775; border-radius: inherit; }

  .qzone { display: grid; justify-items: center; gap: clamp(0.6rem, 1.4cqh, 1rem); width: min(46rem, 100%); }
  .thrown {
    width: 100%; background: var(--paper); color: var(--paper-ink); border-radius: 18px; rotate: -1deg;
    padding: clamp(0.8rem, 1.8cqh, 1.3rem) clamp(1.1rem, 2.4cqh, 1.7rem) clamp(1rem, 2.2cqh, 1.5rem);
    border-top: 5px solid #e24b4a; box-shadow: 0 14px 30px rgba(0, 0, 0, 0.3);
  }
  .thrown.duel { border-top-color: #7f77dd; }
  .t-meta { display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; font-size: clamp(0.74rem, 1.6cqh, 0.95rem); color: #5f5e5a; }
  .t-meta .chips { display: flex; gap: 0.3rem; flex: none; }
  .def { font-family: var(--serif); font-size: clamp(1.05rem, min(2.8cqh, 3.8cqw), 1.7rem); line-height: 1.4; margin-top: 0.4rem; }
  .yours { font-size: clamp(0.85rem, 1.8cqh, 1.05rem); margin-top: 0.3rem; color: #5f5e5a; }
  .yours b { color: var(--paper-ink); font-family: var(--display); }
  .duel-note { font-size: clamp(0.8rem, 1.7cqh, 1rem); color: #3c3489; font-weight: 600; margin-top: 0.3rem; }
  .lv { font-size: clamp(0.7rem, 1.4cqh, 0.88rem); font-weight: 700; border-radius: 5px; padding: 0.05em 0.4em; background: #e6f1fb; color: #0c447c; }
  .lv.a { background: #e3f6e8; color: #1f7a37; }
  .lv.c { background: #fdf0dc; color: #8a4b00; }
  .power-chip { font-size: clamp(0.68rem, 1.4cqh, 0.88rem); font-weight: 700; border-radius: 5px; padding: 0.05em 0.45em; background: #eeedfe; color: #3c3489; white-space: nowrap; }
  .power-chip.soft { background: #f1efe8; color: #5f5e5a; }
  .opts { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(0.5rem, 1.2cqh, 0.8rem); width: 100%; }
  .opt {
    display: flex; align-items: center; gap: 0.6rem; border: 2px solid transparent; border-radius: 14px; background: var(--paper); color: var(--paper-ink);
    padding: clamp(0.6rem, 1.6cqh, 1.05rem) clamp(0.7rem, 1.8cqh, 1.15rem); font-family: var(--serif); font-size: clamp(0.95rem, min(2.3cqh, 3.6cqw), 1.35rem);
    text-align: left; transition: transform 0.3s var(--spring), border-color 0.2s, background 0.25s, opacity 0.3s;
  }
  .opt:hover:enabled { transform: translateY(-2px); }
  .opt:active:enabled { transform: scale(0.97); }
  .opt:disabled { cursor: default; }
  .opt .key { width: 1.5em; height: 1.5em; border-radius: 6px; background: rgba(0, 0, 0, 0.07); display: grid; place-items: center; font: 650 0.7em var(--sans); flex: none; }
  .opt .txt { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  .opt.picked { border-color: #ef9f27; transform: scale(1.03); }
  .opt.mine { border-color: rgba(250, 199, 117, 0.9); }
  .opt.right { background: #c0dd97; border-color: #639922; animation: pop 0.45s var(--spring); }
  .opt.wrong { background: #f7c1c1; border-color: #e24b4a; animation: shake 0.45s; }
  @keyframes pop { 40% { transform: scale(1.05); } }
  @keyframes shake { 20%, 60% { transform: translateX(-5px); } 40%, 80% { transform: translateX(5px); } }
  .status-line { font-size: clamp(0.86rem, 1.9cqh, 1.1rem); color: var(--felt-soft); text-align: center; min-height: 1.3em; }
  .status-line b { color: var(--felt-ink); }

  /* Your hand */
  .hand { position: absolute; left: 50%; bottom: 3cqh; width: 0; height: var(--ch); transition: transform 0.5s var(--spring); }
  .hand.down { transform: translateY(calc(var(--ch) * 0.5)); }
  .face {
    position: absolute; bottom: 0; left: calc(var(--cw) / -2); width: var(--cw); height: var(--ch); border-radius: calc(var(--ch) * 0.075); border: 1.5px solid #d3d1c7;
    background: var(--paper); color: var(--paper-ink); padding: calc(var(--ch) * 0.055); display: flex; flex-direction: column; text-align: left; gap: calc(var(--ch) * 0.015);
    transform: translate(calc(var(--x) * var(--sp)), calc(var(--a) * var(--ch) * 0.05)) rotate(var(--r)); transform-origin: 50% 120%;
    transition: transform 0.4s var(--spring), box-shadow 0.25s; box-shadow: 0 6px 16px rgba(0, 0, 0, 0.28);
  }
  .face:disabled { cursor: default; }
  .face.power { border-color: #7f77dd; box-shadow: 0 0 0 2px rgba(127, 119, 221, 0.45), 0 6px 16px rgba(0, 0, 0, 0.28); }
  .hand.my-turn .face { box-shadow: 0 0 0 2px rgba(250, 199, 117, 0.7), 0 8px 20px rgba(0, 0, 0, 0.3); }
  /* A lifted card leaves an invisible hover area where it was, so the pointer stays on it (no up-and-down flicker). */
  .face.hoverable:hover::after { content: ""; position: absolute; left: -2px; right: -2px; top: 100%; height: calc(var(--ch) * 0.28); }
  .face.hoverable:hover, .face.lifted {
    transform: translate(calc(var(--x) * var(--sp)), calc(var(--a) * var(--ch) * 0.05 - var(--ch) * 0.2)) rotate(0deg) scale(1.05); z-index: 10 !important;
  }
  .f-top { display: flex; justify-content: space-between; align-items: center; gap: 0.2rem; }
  .face .lv, .face .power-chip { font-size: calc(var(--ch) * 0.062); }
  .f-word { font-family: var(--serif); font-size: calc(var(--ch) * 0.105); font-weight: 600; line-height: 1.15; margin-top: calc(var(--ch) * 0.05); hyphens: auto; overflow-wrap: break-word; }
  .f-word.long { font-size: calc(var(--ch) * 0.086); }
  .f-pos { font-size: calc(var(--ch) * 0.062); color: #888780; }
  .f-power { margin-top: auto; font-size: calc(var(--ch) * 0.054); line-height: 1.25; color: #3c3489; }
  .me-seat { position: absolute; left: 2.5cqw; bottom: 3cqh; transition: transform 0.5s var(--spring); }
  .me-seat.down { transform: translateY(1cqh); }
  .felt.blitz .me-seat.down { transform: none; }

  /* Scoreboard */
  .board { width: 240px; flex: none; position: sticky; top: 84px; display: grid; gap: 0.4rem; }
  .b-title { font-size: 0.78rem; font-weight: 650; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.04em; margin: 0 0 0.2rem 0.5rem; }
  .b-row { position: relative; display: flex; align-items: center; gap: 0.6rem; padding: 0.65rem 0.9rem; border-radius: 12px; background: var(--surface); box-shadow: var(--shadow-1); font-size: 1rem; }
  .b-row.me { background: var(--accent-soft); color: var(--accent); box-shadow: none; }
  .b-row b { font-family: var(--display); font-variant-numeric: tabular-nums; }
  .b-rank { width: 14px; color: var(--text-3); font-size: 0.8rem; }
  .b-row .pop { right: -0.2rem; top: -0.9rem; color: var(--gold-ink); }
  .log { margin-top: 0.6rem; display: grid; gap: 0.2rem; padding: 0 0.5rem; }
  .log p { font-size: 0.78rem; color: var(--text-2); }

  /* Scoreboard pop-up (screens without the scoreboard column) */
  .score-btn {
    display: none; align-items: center; gap: 0.35rem; border: 0; border-radius: 999px; padding: 0.4rem 0.75rem; flex: none;
    background: var(--fill); color: var(--text); font-weight: 650; font-size: 0.85rem; transition: transform 0.3s var(--spring), background 0.2s;
  }
  .score-btn:hover { background: var(--fill-2); }
  .score-btn:active { transform: scale(0.95); }
  .score-btn.open { background: var(--accent); color: #fff; }
  .pop-scrim { position: fixed; inset: 0; z-index: 30; background: rgba(0, 0, 0, 0.45); }
  .board-pop {
    position: fixed; z-index: 31; top: 74px; right: max(1rem, calc(50vw - 380px)); width: min(320px, calc(100vw - 2rem));
    display: grid; gap: 0.4rem; padding: 0.9rem; border-radius: 22px; transform-origin: top right;
  }
  /* Solid, not see-through: over the green table the "You" row and the log were hard to read. */
  :global(html) .board-pop.glass { background: var(--bg); -webkit-backdrop-filter: none; backdrop-filter: none; }
  .board-pop .b-row { box-shadow: none; }
  .board-pop .log { margin-top: 0.3rem; }

  /* Leave dialog */
  .scrim { position: fixed; inset: 0; z-index: 50; background: rgba(0, 0, 0, 0.32); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
  .dialog { position: fixed; z-index: 51; left: 50%; top: 50%; translate: -50% -50%; width: min(380px, calc(100vw - 2rem)); display: grid; justify-items: center; text-align: center; gap: 0.5rem; padding: 1.6rem 1.4rem 1.3rem; border-radius: 24px; }
  .d-icon { width: 52px; height: 52px; border-radius: 16px; display: grid; place-items: center; background: var(--bad-soft); color: var(--bad); margin-bottom: 0.3rem; }
  .dialog h2 { font-size: 1.3rem; }
  .dialog p { font-size: 0.95rem; line-height: 1.45; }
  .dialog p b { color: var(--bad-ink); font-weight: 650; }
  .d-actions { display: grid; gap: 0.5rem; width: 100%; margin-top: 0.7rem; }

  /* Medium screens: no scoreboard column. Scores sit under each player, and a button opens the full scoreboard. */
  @media (max-width: 1080px) {
    .board { display: none; }
    .seat-score { display: inline-block; }
    .score-btn { display: inline-flex; }
  }
  /* Phones: opponents in a row at the top, your cards at the bottom (4.3a). */
  @media (max-width: 700px) {
    .cards-page { padding: 0 0.5rem 0.5rem; }
    .top { gap: 0.55rem; padding-right: 0.5rem; }
    .rounds i { width: 18px; }
    .my-score { display: none; }
    .arena { margin-top: 0.6rem; }
    .felt {
      --ch: min(22cqh, calc(27.5cqw / 0.72)); --sp: calc(var(--cw) * 0.72); --bw: min(5cqh, 8.5cqw); --av: clamp(30px, 4.8cqh, 42px);
      height: calc(100dvh - 78px); min-height: 560px; border-radius: 28px; border-width: 4px;
    }
    .seat.s0, .seat.s1, .seat.s2 { top: 1.2cqh; translate: none; flex-direction: column; gap: 0.15rem; }
    .seat.s0 { left: 3cqw; right: auto; }
    .seat.s1 { left: 50%; translate: -50% 0; }
    .seat.s2 { right: 3cqw; left: auto; }
    .seat > .fan.left, .seat > .fan.right { transform: rotate(180deg); margin: 0 0 calc(var(--bh) * 0.3); }
    .seat.s1 > .fan { margin-bottom: calc(var(--bh) * 0.3); }
    .felt.blitz .seat.s1 { top: 1.2cqh; }
    .who { font-size: 0.8rem; }
    .name { max-width: 6.5em; }
    /* Name and score on one line, so the top row stays short. */
    .who { display: grid; grid-template-columns: auto auto; justify-content: center; align-items: center; column-gap: 0.3rem; row-gap: 0.15rem; }
    .who .avatar { grid-column: 1 / -1; justify-self: center; }
    /* Never spill over the players: start at the top and scroll if a definition is very long. */
    .center { place-items: safe center; overflow-y: auto; scrollbar-width: none; }
    .center { left: 3cqw; right: 3cqw; top: calc(1.2cqh + var(--bh) * 1.35 + var(--av) + 2.8rem); bottom: calc(var(--ch) * 0.75 + 4cqh); }
    .felt.asking .center { bottom: calc(var(--ch) * 0.5 + 3cqh + var(--av) + 0.6rem); }
    .felt.blitz .center { top: calc(1.2cqh + var(--av) + 2.6rem); bottom: calc(var(--av) + 3cqh + 0.6rem); }
    .def { font-size: clamp(0.98rem, min(2.6cqh, 4.4cqw), 1.25rem); line-height: 1.35; }
    .f-power { display: none; }
    /* You: one compact line (avatar, "You", score) just above your hand. */
    .me-seat { left: 3cqw; bottom: calc(var(--ch) + 4cqh); }
    .me-seat .who { grid-template-columns: auto auto auto; }
    .me-seat .who .avatar { grid-column: auto; }
    .me-seat.down { transform: translateY(calc(var(--ch) * 0.5 + 1cqh)); }
    .felt.blitz .me-seat { bottom: 3cqh; }
    /* Blitz has no hand to slide out of the way, so your seat stays put (it used to slide off the table). */
    .felt.blitz .me-seat.down { transform: none; }
    .opts { grid-template-columns: 1fr 1fr; }
    .board-pop { top: 70px; right: 0.75rem; }
    .code { font-size: 2.8rem; }
  }
  .best-note { display: flex; align-items: center; justify-content: center; gap: 0.4rem; margin: 0.6rem 0 0; font-weight: 600; color: var(--accent); }
  .level-note { text-align: center; margin: 0.4rem 0 0; }
</style>
