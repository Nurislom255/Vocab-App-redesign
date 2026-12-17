<!-- FindingPlayers.svelte - the matchmaking screen every multiplayer game shares (REDESIGN 3P.6, 3P.10, 3P.11).
     Alone: waiting for a second real player. With bots allowed, bots come after 10 s ("Play with bots now" right
     away); without, "Play with bots instead" appears after 30 s and the search keeps going. Once a second player
     is found, a 10 s countdown runs while more can join, and anyone can Start now.
     queue = the server's queueStatus: { found, searching, waitedMs, bots, botSeats, startsInMs (null = no countdown) }.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fade } from "svelte/transition";
  import Icon from "../lib/Icon.svelte";

  let { queue, what = "", onstart, oncancel, art } = $props();
  const OFFER_BOTS_MS = 30000;

  // The server sends the times when something changes; the clock in between counts down here.
  let at = $state(performance.now());
  let now = $state(performance.now());
  $effect(() => { queue; at = performance.now(); });
  $effect(() => {
    const id = setInterval(() => (now = performance.now()), 250);
    return () => clearInterval(id);
  });
  const passed = $derived(now - at);
  const secondsLeft = $derived(queue.startsInMs == null ? null : Math.max(0, Math.ceil((queue.startsInMs - passed) / 1000)));
  const together = $derived(queue.found >= 2);
  const offerBots = $derived(!together && (queue.bots || queue.waitedMs + passed >= OFFER_BOTS_MS));
  const others = $derived(Math.max(0, queue.searching - queue.found));

  let busy = $state(false);
  async function start() {
    if (busy) return;
    busy = true;
    try { await onstart(); } finally { busy = false; }
  }

  const status = $derived.by(() => {
    if (together) {
      const seats = queue.botSeats ? " · bots take the empty seats" : "";
      return `${queue.found} of 4 found · starting in ${secondsLeft}s${queue.found < 4 ? seats : ""}`;
    }
    if (queue.bots) return `Bots join in ${secondsLeft}s if nobody turns up`;
    return "Waiting for another player. Bots are off in your preferences.";
  });
</script>

<div class="center-screen" in:fade>
  {#if art}{@render art()}{/if}
  <h1>{together ? "Players found" : "Finding players"}</h1>
  <p class="muted">Looking for players at your level{what ? " in " + what : ""}{queue.words && queue.words !== "General words" ? " with the same words (" + queue.words + ")" : ""}. The range widens the longer you wait.</p>
  <div class="found" aria-label="{queue.found} of 4 players">
    {#each Array(4) as _, i}<span class:on={i < queue.found}>{#if i < queue.found}<Icon name="user" size={16} />{/if}</span>{/each}
  </div>
  <p class="muted small" aria-live="polite">{status}</p>
  {#if others > 0}<p class="muted small">{others} more {others === 1 ? "player is" : "players are"} searching</p>{/if}
  <div class="actions">
    {#if together}
      <button class="btn primary big" onclick={start} disabled={busy}>Start now<small>with {queue.found} players</small></button>
    {:else if offerBots}
      <button class="btn primary big" onclick={start} disabled={busy}>Play with bots {queue.bots ? "now" : "instead"}</button>
    {/if}
    <button class="btn big" onclick={oncancel}>Cancel</button>
  </div>
</div>

<style>
  .center-screen { min-height: 90dvh; display: grid; place-content: center; justify-items: center; text-align: center; gap: 0.8rem; padding: 2rem 1rem; }
  .center-screen p { max-width: 34rem; text-wrap: balance; }
  .found { display: flex; gap: 0.5rem; }
  .found span { width: 38px; height: 38px; border-radius: 50%; border: 2px dashed var(--line-2); display: grid; place-items: center; transition: all 0.4s var(--spring); }
  .found span.on { border: 2px solid var(--accent); background: var(--accent-soft); color: var(--accent); transform: scale(1.06); }
  .actions { display: grid; gap: 0.55rem; width: min(360px, 90vw); margin-top: 0.6rem; }
  .actions .btn { width: 100%; justify-content: center; }
  .actions .btn small { font-weight: 500; opacity: 0.8; margin-left: 0.4rem; }
</style>
