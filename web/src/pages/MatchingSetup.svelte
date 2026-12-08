<!-- MatchingSetup.svelte - Matching setup, step by step (REDESIGN 3.1, 3.5): who to play with (alone, random
     players, friends with a room code, or bots), then where the words come from (general topics or your courses;
     random players always get general words). 10 pairs and 90 seconds are fixed.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import RulesInfo from "../components/RulesInfo.svelte";
  import WordSourcePicker from "../components/WordSourcePicker.svelte";
  import { go } from "../lib/app.svelte.js";
  import { startMatching, joinMatching } from "../lib/matching.svelte.js";

  const saved = (() => { try { return JSON.parse(localStorage.getItem("va-matching") || "{}"); } catch { return {}; } })();
  let opponents = $state(["solo", "random", "friends", "bots"].includes(saved.opponents) ? saved.opponents : "solo");
  let choice = $state({
    from: saved.from === "courses" ? "courses" : "general",
    themes: Array.isArray(saved.themes) ? saved.themes : [],
    courses: Array.isArray(saved.courses) ? saved.courses : [],
  });
  let code = $state("");
  let pickedLabel = $state("");
  let pickedReplay = $state(false);
  let busy = $state(false);
  const pickWords = $derived(opponents !== "random");
  const wordsLabel = $derived(pickWords ? pickedLabel : "General words");
  const replay = $derived(pickWords && pickedReplay);

  const OPPONENTS = [
    { id: "solo", name: "Alone", icon: "user", text: "Just you and the clock." },
    { id: "random", name: "Random players", icon: "globe", text: "Players at your level. Bots fill empty seats after 10 seconds." },
    { id: "friends", name: "Friends", icon: "users", text: "Make a room and share its code, or join a friend's room." },
    { id: "bots", name: "Bots", icon: "bot", text: "Three bots that play at your level. Starts right away." },
  ];

  function remember() { localStorage.setItem("va-matching", JSON.stringify({ opponents, ...choice })); }

  async function start() {
    if (busy) return;
    busy = true; remember();
    const words = pickWords ? { from: choice.from, ids: choice.from === "courses" ? choice.courses : choice.themes } : null;
    const ok = await startMatching(opponents, words);
    busy = false;
    if (ok) go("#/play/matching/board");
  }
  async function join(e) {
    e.preventDefault();
    if (busy || code.trim().length !== 4) return;
    busy = true;
    const ok = await joinMatching(code.trim().toUpperCase());
    busy = false;
    if (ok) go("#/play/matching/board");
  }
</script>

<div class="page narrow">
  <a class="back" href="#/play"><Icon name="back" size={20} />Play</a>
  <header class="page-head">
    <h1>Matching <RulesInfo id="matching" title="How Matching works" firstVisit>
      <p>Match 10 words to their 10 meanings in <b>90 seconds</b>. Pick a word, then its meaning (or the meaning first).</p>
      <h3>Points</h3>
      <ul>
        <li><b>10 · 20 · 30</b> for each A, B or C word you match. Words without a level count as B.</li>
        <li>A <b>wrong try</b> costs no points, but that word is <b>locked</b>: it can't score any more. Only the word locks; the meaning stays on the board.</li>
        <li><b>Time bonus:</b> +1 for every second left when you finish, but only if you matched <b>at least 7 of 10</b>.</li>
      </ul>
      <h3>With others</h3>
      <ul>
        <li>Everyone gets the <b>same 10 pairs</b> on their own board and sees the others' progress live. Most points wins; on a tie, whoever finished first.</li>
        <li><b>Random players</b> always get general words, so anyone can be matched. With <b>friends</b>, the host picks the words. Bots fill empty seats.</li>
      </ul>
    <h3>Rewards</h3>
    <ul>
      <li><b>XP</b> = your score (with others, plus 40 · 30 · 20 · 10 for places 1–4). <b>Coins</b> = XP ÷ 10.</li>
      <li>If you've mastered almost all of the words you picked, you can still play, but the game gives <b>no coins or XP</b>. Setup tells you before you start.</li>
      <li>Leaving before the end gives nothing for that game.</li>
    </ul>
    </RulesInfo></h1>
    <p class="muted">10 words, 10 meanings, 90 seconds.</p>
  </header>

  <h3 class="section-title">1 · Play with</h3>
  <div class="choices">
    {#each OPPONENTS as o, i (o.id)}
      <button class="choice card" class:on={opponents === o.id} onclick={() => { opponents = o.id; remember(); }} aria-pressed={opponents === o.id}
        in:fly={{ y: 12, duration: 380, delay: i * 50, easing: cubicOut }}>
        <span class="c-icon"><Icon name={o.icon} size={20} /></span>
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

  <h3 class="section-title">2 · Words from</h3>
  {#if pickWords}
    <WordSourcePicker path="/api/matching/sources" mode="standard" bind:choice bind:label={pickedLabel} bind:replay={pickedReplay}
      onchange={remember} note={opponents === "friends" ? "Everyone in the room plays with these words." : ""} />
  {:else}
    <p class="muted small fixed">General words for everyone, so you can be matched with anyone.</p>
  {/if}

  <div class="startbar glass">
    <span class="sum">{OPPONENTS.find((o) => o.id === opponents).name} · {wordsLabel}{replay ? " · no coins" : ""}</span>
    <button class="btn primary big" onclick={start} disabled={busy}>
      {opponents === "friends" ? "Make a room" : opponents === "random" ? "Find players" : "Start"}<Icon name="arrow" size={18} stroke={2.2} />
    </button>
  </div>
</div>

<style>
  .choices { display: grid; gap: 0.6rem; }
  .choice {
    display: flex; align-items: center; gap: 0.9rem; text-align: left; padding: 0.95rem 1.1rem; border: 0; color: var(--text);
    outline: 2px solid transparent; transition: outline-color 0.2s, transform 0.35s var(--spring), box-shadow 0.25s;
  }
  .choice:hover { transform: translateY(-1px); box-shadow: var(--shadow-2); }
  .choice.on { outline-color: var(--accent); }
  .c-icon { width: 44px; height: 44px; border-radius: 13px; display: grid; place-items: center; flex: none; background: var(--fill); color: var(--text-2); }
  .c-text { flex: 1; display: grid; gap: 0.15rem; min-width: 0; }
  .c-text b { font-weight: 620; }
  .radio { width: 22px; height: 22px; border-radius: 50%; border: 2px solid var(--line-2); flex: none; transition: border 0.2s var(--spring); }
  .choice.on .radio { border: 7px solid var(--accent); }
  .fixed { margin: 0 0.2rem; }
  .join { margin-top: 0.8rem; padding: 1rem 1.1rem; }
  .code { width: 8rem; font-family: var(--display); font-size: 1.2rem; font-weight: 650; letter-spacing: 0.25em; text-transform: uppercase; }
  .startbar {
    position: sticky; bottom: 1rem; margin-top: 1.5rem; display: flex; align-items: center; gap: 1rem; padding: 0.7rem 0.7rem 0.7rem 1.3rem;
    border-radius: 999px;
  }
  .sum { flex: 1; font-weight: 560; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  @media (max-width: 760px) { .startbar { bottom: calc(var(--tabbar) + 0.8rem + env(safe-area-inset-bottom)); } }
</style>
