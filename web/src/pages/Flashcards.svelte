<!-- Flashcards.svelte - flip through 10 words of a course (#/flashcards/course/<id>) or a Saved folder
     (#/flashcards/folder/<id>). Front: the word. Back: part of speech, meaning, an example, and the word's lesson.
     Just flip and browse: tap or Space flips, arrows (or a swipe on phones) move. The first flip of each card gives a
     little XP (server/flashcards.js). At the end: Next 10, words not shown yet first.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { onMount } from "svelte";
  import { fade, fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import GameFeedbackButton from "../components/GameFeedbackButton.svelte";
  import { api, go, toast, refreshUser, invalidate, plural } from "../lib/app.svelte.js";

  let { args = [] } = $props();
  const kind = $derived(args[0] === "folder" ? "folder" : "course");
  const id = $derived(args[1] || "");
  const backHash = $derived(kind === "folder" ? "#/saved/" + id : "#/learn/" + id);

  let deck = $state(null), failed = $state(null), busy = $state(false);
  let at = $state(0), flipped = $state(false), dir = $state(1), done = $state(false);
  let xp = $state(0), capped = $state(false);
  const shown = [];                   // every word shown this session, so Next 10 brings new ones
  const flippedOnce = new Set();

  const card = $derived(deck && !done ? deck.cards[at] : null);

  async function deal() {
    busy = true; failed = null;
    try {
      const d = await api("/api/flashcards", { [kind]: kind === "folder" ? Number(id) : id, skip: shown });
      if (d.restarted) shown.length = 0;
      for (const c of d.cards) shown.push(c.uuid);
      deck = d; at = 0; flipped = false; done = false; dir = 1;
    } catch (e) { failed = e.message; }
    busy = false;
  }

  async function flip() {
    if (!card) return;
    flipped = !flipped;
    if (!flipped || flippedOnce.has(card.uuid)) return;
    flippedOnce.add(card.uuid);
    try {
      const r = await api("/api/flashcards/flip", { uuid: card.uuid });
      xp += r.xp || 0;
      if (r.capped && !capped) { capped = true; toast("That's today's XP from flashcards. Keep going for practice."); }
    } catch { /* XP is a bonus; flipping still works */ }
  }
  function move(d) {
    if (!deck || done) return;
    const next = at + d;
    if (next < 0) return;
    dir = d; flipped = false;
    if (next >= deck.cards.length) { finish(); return; }
    at = next;
  }
  function finish() {
    done = true;
    if (xp) { invalidate("/api/dashboard", "/api/leaderboard"); refreshUser().catch(() => {}); }
  }

  function onKey(e) {
    if (e.target.closest?.("input, textarea, [role=dialog]") || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "Escape") { go(backHash); return; }
    if (done) return;
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); }
    else if (e.key === "ArrowRight") move(1);
    else if (e.key === "ArrowLeft") move(-1);
  }
  // Swipe left / right on phones moves; a tap flips (the card's click).
  let touch = null;
  function touchStart(e) { const t = e.touches[0]; touch = { x: t.clientX, y: t.clientY }; }
  function touchEnd(e) {
    if (!touch) return;
    const t = e.changedTouches[0], dx = t.clientX - touch.x, dy = t.clientY - touch.y;
    touch = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { e.preventDefault(); move(dx < 0 ? 1 : -1); }
  }

  onMount(() => {
    deal();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  });
</script>

<div class="flash">
  <div class="top glass">
    <a class="close" href={backHash} aria-label="Close flashcards"><Icon name="x" size={18} /></a>
    <div class="title">
      <b>Flashcards</b>
      <span class="muted small">{deck?.title ?? " "}</span>
    </div>
    {#if deck && !done}<span class="count">{at + 1}/{deck.cards.length}</span>{/if}
    {#if xp}<span class="xp"><b>+{xp}</b> XP</span>{/if}
    <GameFeedbackButton game={"Flashcards" + (deck ? ": " + deck.title : "")} detail={card ? "Card " + (at + 1) + " of " + deck.cards.length + ": " + card.word : done ? "End of round" : ""} />
  </div>

  {#if failed}
    <div class="card empty"><p>{failed}</p><a class="btn" href={backHash}>Back</a></div>
  {:else if !deck}
    <div class="sk" style="height: 18rem; margin-top: 2rem; border-radius: 28px"></div>
  {:else if done}
    <div class="end" in:fly={{ y: 14, duration: 380, easing: cubicOut }}>
      <span class="tile lg t-blue"><Icon name="layers" size={26} /></span>
      <h1>{plural(deck.cards.length, "card")} done</h1>
      <p class="muted">
        {#if xp}You earned {xp} XP.{/if}
        {deck.left ? plural(deck.left, "word") + " of " + deck.title + " not shown yet." : "That's every word of " + deck.title + ". Next starts over."}
      </p>
      <div class="end-btns">
        <button class="btn primary big" onclick={deal} disabled={busy}>{deck.left ? "Next " + Math.min(10, deck.left) : "Start over"}</button>
        <button class="btn big" onclick={() => { done = false; at = 0; flipped = false; dir = -1; }}>Go through these again</button>
        <a class="btn big" href={backHash}>Back to {kind === "folder" ? "the folder" : "the course"}</a>
      </div>
    </div>
  {:else if card}
    <div class="dots" aria-hidden="true">
      {#each deck.cards as _, i}<i class:on={i === at} class:past={i < at}></i>{/each}
    </div>
    {#key card.uuid}
      <div class="stage" in:fly={{ x: 60 * dir, duration: 280, easing: cubicOut }}>
        <button class="fc" class:flipped onclick={flip} ontouchstart={touchStart} ontouchend={touchEnd}
          aria-label={flipped ? "Show the word" : "Show the meaning of " + card.word} aria-live="polite">
          <span class="face front" aria-hidden={flipped}>
            <span class="word">{card.word}</span>
            <span class="muted small hint">Tap to see the meaning</span>
          </span>
          <span class="face back" aria-hidden={!flipped}>
            <span class="meta">
              <b class="b-word">{card.word}</b>
              {#if card.pos}<span class="muted small">{card.pos}</span>{/if}
              {#if card.level}<span class="lvl small">{card.level}</span>{/if}
            </span>
            <span class="def">{card.definition}</span>
            {#if card.example}<span class="ex">“{card.example}”</span>{/if}
          </span>
        </button>
      </div>
    {/key}
    <div class="under">
      {#if flipped && card.lesson}
        <a class="lesson" href={"#/learn/" + card.lesson.id} in:fade={{ duration: 200 }}><Icon name="book" size={16} />Read the lesson: {card.lesson.title}</a>
      {/if}
    </div>
    <div class="nav">
      <button class="btn round" onclick={() => move(-1)} disabled={at === 0} aria-label="Previous card"><Icon name="back" size={20} /></button>
      <button class="btn flipbtn" onclick={flip}>{flipped ? "Show word" : "Flip"}</button>
      <button class="btn round" class:primary={flipped} onclick={() => move(1)} aria-label={at === deck.cards.length - 1 ? "Finish" : "Next card"}><Icon name="chevron" size={20} /></button>
    </div>
    <p class="muted small keys">Space flips · ← → move</p>
  {/if}
</div>

<style>
  .flash { min-height: 100dvh; max-width: 640px; margin: 0 auto; padding: 0 1.2rem 3rem; }
  .top { position: sticky; top: 10px; z-index: 5; display: flex; align-items: center; gap: 0.9rem; margin-top: 10px; padding: 0.45rem 0.6rem 0.45rem 0.45rem; border-radius: 999px; }
  .close { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; color: var(--text-2); background: var(--fill); transition: transform 0.3s var(--spring); flex: none; }
  .close:hover { transform: rotate(90deg); color: var(--text); }
  .title { flex: 1; min-width: 0; display: flex; flex-direction: column; line-height: 1.2; }
  .title span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .count { font-weight: 650; font-variant-numeric: tabular-nums; color: var(--text-2); }
  .xp { font-size: 0.8rem; font-weight: 600; color: var(--text-2); white-space: nowrap; }
  .xp b { color: var(--text); font-variant-numeric: tabular-nums; }

  .dots { display: flex; justify-content: center; gap: 6px; margin: 1.6rem 0 1rem; }
  .dots i { width: 7px; height: 7px; border-radius: 50%; background: var(--fill-2); transition: background 0.25s, transform 0.3s var(--spring); }
  .dots i.past { background: color-mix(in srgb, var(--accent) 45%, var(--fill-2)); }
  .dots i.on { background: var(--accent); transform: scale(1.35); }

  .stage { perspective: 1400px; }
  .fc {
    position: relative; display: grid; width: 100%; min-height: 19rem; padding: 0; border: 0; background: none; color: inherit;
    font: inherit; text-align: left; cursor: pointer; transform-style: preserve-3d; transition: transform 0.55s var(--spring);
    -webkit-tap-highlight-color: transparent; touch-action: pan-y;
  }
  .fc.flipped { transform: rotateY(180deg); }
  .face {
    grid-area: 1 / 1; display: flex; flex-direction: column; gap: 0.8rem; padding: 2rem 1.8rem; border-radius: 28px;
    background: var(--surface); border: 0.5px solid var(--line); box-shadow: var(--shadow-2); color: var(--text);
    backface-visibility: hidden; -webkit-backface-visibility: hidden;
  }
  .front { align-items: center; justify-content: center; text-align: center; }
  .back { transform: rotateY(180deg); justify-content: center; align-items: flex-start; text-align: left; }
  .word { font: 700 clamp(2rem, 7vw, 2.8rem)/1.15 var(--display); letter-spacing: -0.02em; overflow-wrap: anywhere; }
  .hint { margin-top: 0.4rem; }
  .meta { display: flex; align-items: baseline; gap: 0.6rem; flex-wrap: wrap; }
  .b-word { font: 650 1.25rem/1.2 var(--display); color: var(--text); }
  .lvl { font-weight: 650; color: var(--accent); }
  .def { font-size: 1.15rem; line-height: 1.5; }
  .ex { color: var(--text-2); font-style: italic; line-height: 1.5; }
  .fc:focus-visible .face { outline: 2px solid var(--accent); outline-offset: 3px; }

  .under { min-height: 2.6rem; display: flex; justify-content: center; align-items: center; margin-top: 0.6rem; }
  .lesson { display: inline-flex; align-items: center; gap: 0.4rem; color: var(--accent); font-weight: 600; font-size: 0.92rem; text-align: center; }
  .lesson:hover { text-decoration: underline; text-underline-offset: 3px; }
  .nav { display: flex; justify-content: center; align-items: center; gap: 0.8rem; margin-top: 0.4rem; }
  .round { width: 52px; height: 52px; padding: 0; border-radius: 50%; display: grid; place-items: center; }
  .flipbtn { min-width: 8.5rem; justify-content: center; }
  .keys { text-align: center; margin-top: 1rem; }
  @media (hover: none) { .keys { display: none; } }

  .end { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 0.7rem; margin-top: 3.5rem; }
  .end h1 { margin: 0.4rem 0 0; }
  .end p { margin: 0; max-width: 30rem; }
  .end-btns { display: grid; gap: 0.6rem; width: min(100%, 22rem); margin-top: 1rem; }
  .end-btns .btn { justify-content: center; }
  .empty { margin-top: 2rem; padding: 1.4rem; display: grid; gap: 0.8rem; justify-items: start; }
</style>
