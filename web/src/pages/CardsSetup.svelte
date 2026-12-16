<!-- CardsSetup.svelte - Card challenge setup, step by step (REDESIGN 3.1): the game (Classic or Blitz),
     then who to play with (random players, friends with a room code, or bots), then, for bots and friends, where
     the words come from (general topics or your courses, like the Quiz). Random games always use general words.
     Each topic and course shows how many of its words you have mastered; a pick with almost everything mastered
     can still be played, but gives no coins or XP (REDESIGN 3.4b).
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import GameRules from "../components/GameRules.svelte";
  import WordSourcePicker from "../components/WordSourcePicker.svelte";
  import { go } from "../lib/app.svelte.js";
  import { saveSetup } from "../lib/playPrefs.svelte.js";
  import { startGame, joinRoom } from "../lib/cards.svelte.js";

  const saved = (() => { try { return JSON.parse(localStorage.getItem("va-cards") || "{}"); } catch { return {}; } })();
  let mode = $state(saved.mode === "blitz" ? "blitz" : "classic");
  let opponents = $state(["random", "friends", "bots"].includes(saved.opponents) ? saved.opponents : "random");
  let choice = $state({
    from: saved.from === "courses" ? "courses" : "general",
    themes: Array.isArray(saved.themes) ? saved.themes : [],
    courses: Array.isArray(saved.courses) ? saved.courses : [],
  });
  let code = $state("");
  let pickedLabel = $state("");
  let pickedReplay = $state(false);
  const pickWords = $derived(opponents !== "random");
  const wordsLabel = $derived(pickWords ? pickedLabel : "General words");
  const replay = $derived(pickWords && pickedReplay);
  let busy = $state(false);

  const MODES = [
    { id: "classic", name: "Classic", icon: "cards", text: "Take turns throwing word cards at the others. 3 rounds of 4 cards, one of them a power card.", meta: "About 10 min · 12 s per card" },
    { id: "blitz", name: "Blitz", icon: "bolt", text: "Nobody throws. Everyone gets the same 4 words at once; the fastest right answer wins most.", meta: "Under a minute · 4 words, 10 s each" },
  ];
  const OPPONENTS = [
    { id: "random", name: "Random players", icon: "globe", text: "Players at your level. Bots take empty seats only if you allow them (gear on Play)." },
    { id: "friends", name: "Friends", icon: "users", text: "Create a room and share its code, or join a friend's room." },
    { id: "bots", name: "Bots", icon: "bot", text: "Three bots that play at your level. Starts right away." },
  ];

  function remember() { saveSetup("cards", { mode, opponents, ...choice }); }

  async function start() {
    if (busy) return;
    busy = true; remember();
    const words = pickWords ? { from: choice.from, ids: choice.from === "courses" ? choice.courses : choice.themes } : null;
    const ok = await startGame(mode, opponents, words);
    busy = false;
    if (ok) go("#/play/cards/table");
  }
  async function join(e) {
    e.preventDefault();
    if (busy || code.trim().length !== 4) return;
    busy = true;
    const ok = await joinRoom(code.trim().toUpperCase());
    busy = false;
    if (ok) go("#/play/cards/table");
  }
</script>

<div class="page narrow">
  <a class="back" href="#/play"><Icon name="back" size={20} />Play</a>
  <header class="page-head">
    <h1>Card challenge <GameRules game="cards" firstVisit /></h1>
    <p class="muted">Four players, a hand of word cards each. Know the word, win the points.</p>
  </header>

  <h3 class="section-title">Game</h3>
  <div class="choices group">
    {#each MODES as m, i (m.id)}
      <button class="g-row choice" class:on={mode === m.id} onclick={() => (mode = m.id)} aria-pressed={mode === m.id}>
        <span class="tile {m.id === 'blitz' ? 't-pink' : 't-orange'}"><Icon name={m.icon} size={22} /></span>
        <span class="c-text"><b>{m.name}</b><span class="muted small">{m.text}</span></span>
        <span class="radio" aria-hidden="true"></span>
      </button>
    {/each}
  </div>

  <h3 class="section-title">Play with</h3>
  <div class="choices group">
    {#each OPPONENTS as o, i (o.id)}
      <button class="g-row choice" class:on={opponents === o.id} onclick={() => (opponents = o.id)} aria-pressed={opponents === o.id}
        in:fly={{ y: 12, duration: 380, delay: 100 + i * 50, easing: cubicOut }}>
        <span class="tile gray"><Icon name={o.icon} size={20} /></span>
        <span class="c-text"><b>{o.name}</b><span class="muted small">{o.text}</span></span>
        <span class="radio" aria-hidden="true"></span>
      </button>
    {/each}
  </div>

  {#if opponents === "friends"}
    <form class="join card" onsubmit={join} in:fly={{ y: 10, duration: 300 }}>
      <label class="label" for="code">Have a code? Join a friend's room</label>
      <div class="row">
        <input id="code" class="field code" bind:value={code} maxlength="4" placeholder="ABCD" autocomplete="off"
          oninput={() => (code = code.toUpperCase().replace(/[^A-Z]/g, ""))} />
        <button class="btn" disabled={code.length !== 4 || busy}>Join</button>
      </div>
    </form>
  {/if}

  <h3 class="section-title">Words from</h3>
  {#if pickWords}
    <WordSourcePicker path="/api/cards/sources" {mode} bind:choice bind:label={pickedLabel} bind:replay={pickedReplay} onchange={remember}
      note={opponents === "friends" ? "Everyone in the room plays with these words." : ""} />
  {:else}
    <p class="muted small fixed">General words for everyone, so you can be matched with anyone.</p>
  {/if}

  <div class="startbar glass">
    <span class="sum">{mode === "classic" ? "Classic" : "Blitz"} · {OPPONENTS.find((o) => o.id === opponents).name} · {wordsLabel}{replay ? " · no coins" : ""}</span>
    <button class="btn primary big" onclick={start} disabled={busy}>
      {opponents === "friends" ? "Create a room" : opponents === "random" ? "Find players" : "Start"}<Icon name="arrow" size={18} stroke={2.2} />
    </button>
  </div>
</div>

<style>
  /* The choices are rows of one list; the picked one is tinted and its radio filled. */
  .choice { gap: 0.9rem; }
  .c-text { flex: 1; display: grid; gap: 0.15rem; min-width: 0; }
  .c-text b { font-weight: 620; }
  .radio { width: 22px; height: 22px; border-radius: 50%; border: 2px solid var(--line-2); flex: none; transition: border 0.2s var(--spring); }
  .choice.on .radio { border: 7px solid var(--accent); }
  .fixed { margin: 0 0.2rem; }
  .join { margin-top: 0.8rem; padding: 1rem 1.1rem; }
  .code { width: 8rem; font-family: var(--display); font-size: 1.2rem; font-weight: 650; letter-spacing: 0.25em; text-transform: uppercase; }
  .startbar {
    position: sticky; bottom: 1rem; margin-top: 1.5rem; display: flex; align-items: center; gap: 1rem; padding: 0.7rem 0.7rem 0.7rem 1.3rem;
    border-radius: var(--r-lg);
  }
  /* Same corners as the lists above; the button's corners follow the bar's inner edge. */
  .startbar :global(.btn) { border-radius: calc(var(--r-lg) - 0.7rem); }
  .sum { flex: 1; font-weight: 560; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  @media (max-width: 760px) { .startbar { bottom: calc(var(--tabbar) + 0.8rem + env(safe-area-inset-bottom)); } }
</style>
