<!-- MnemonicsSetup.svelte - Mnemonics setup, step by step (REDESIGN 3.6): the mode (Standard or Advanced), who to
     play with (alone, random players, friends with a room code, or bots), then where the words come from
     (general topics or your courses; random players always get general words). Matchmaking keeps the modes apart.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import RulesInfo from "../components/RulesInfo.svelte";
  import WordSourcePicker from "../components/WordSourcePicker.svelte";
  import { go } from "../lib/app.svelte.js";
  import { startMnemonics, joinMnemonics } from "../lib/mnemonics.svelte.js";

  const saved = (() => { try { return JSON.parse(localStorage.getItem("va-mnemonics") || "{}"); } catch { return {}; } })();
  let mode = $state(saved.mode === "advanced" ? "advanced" : "standard");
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

  const MODES = [
    { id: "standard", name: "Standard", stats: ["10 words", "45 s to study", "4 choices"], text: "Mostly A2 to C1 words." },
    { id: "advanced", name: "Advanced", stats: ["13 words", "60 s to study", "5 choices"], text: "Mostly B1 to C1, with more C2." },
  ];
  const OPPONENTS = [
    { id: "solo", name: "Alone", icon: "user", text: "Just you and the clock." },
    { id: "random", name: "Random players", icon: "globe", text: "Players at your level in the same mode. Bots fill empty seats after 10 seconds." },
    { id: "friends", name: "Friends", icon: "users", text: "Create a room and share its code, or join a friend's room." },
    { id: "bots", name: "Bots", icon: "bot", text: "Three bots that play at your level. Starts right away." },
  ];

  function remember() { localStorage.setItem("va-mnemonics", JSON.stringify({ mode, opponents, ...choice })); }

  async function start() {
    if (busy) return;
    busy = true; remember();
    const words = pickWords ? { from: choice.from, ids: choice.from === "courses" ? choice.courses : choice.themes } : null;
    const ok = await startMnemonics(opponents, mode, words);
    busy = false;
    if (ok) go("#/play/mnemonics/go");
  }
  async function join(e) {
    e.preventDefault();
    if (busy || code.trim().length !== 4) return;
    busy = true;
    const ok = await joinMnemonics(code.trim().toUpperCase());
    busy = false;
    if (ok) go("#/play/mnemonics/go");
  }
</script>

<div class="page narrow">
  <a class="back" href="#/play"><Icon name="back" size={20} />Play</a>
  <header class="page-head">
    <h1>Mnemonics <RulesInfo id="mnemonics" title="How Mnemonics works" firstVisit>
      <p><b>Study</b> a set of words against the clock, then <b>recall</b> them: each question shows a meaning, and you pick its word.</p>
      <h3>Modes</h3>
      <ul>
        <li><b>Standard:</b> 10 words, 45 seconds to study, 4 choices. Mostly A2 to C1 words.</li>
        <li><b>Advanced:</b> 13 words, 60 seconds to study, 5 choices. Mostly B1 to C1, more C2.</li>
        <li>While studying, move between the words freely. Ready early? Start recalling right away.</li>
        <li>Each question has <b>12 seconds</b>. No answer counts as wrong.</li>
      </ul>
      <h3>Points</h3>
      <ul>
        <li><b>10 · 20 · 30</b> for each A, B or C word you get right.</li>
        <li><b>Speed bonus:</b> +10 if you answer in under 4 seconds, +5 under 8 seconds.</li>
      </ul>
      <h3>With others</h3>
      <ul>
        <li>Everyone studies the <b>same words</b>, then recalls at their own pace. <b>Most right answers wins</b>; on a tie, the lower total answer time.</li>
        <li><b>Random players</b> always get general words and play the mode you picked. With <b>friends</b>, the host picks. Bots fill empty seats.</li>
        <li>Your <b>rating</b> only changes in games with <b>random players</b>.</li>
        <li><b>Different levels?</b> Most words come from the less advanced player's level, points depend on how hard a word is for you (×0.5 well below your level, up to ×1.5 above it), and <b>most points</b> wins instead of most right answers.</li>
      </ul>
      <h3>Rewards</h3>
      <ul>
        <li><b>XP</b> = your points (with others, plus 40 · 30 · 20 · 10 for places 1–4). <b>Coins</b> = XP ÷ 10.</li>
        <li>Beat your own best score in this mode: <b>+20 XP</b>.</li>
        <li>If you've mastered almost all of the words you picked, the game gives <b>no coins or XP</b>. Leaving before the end gives nothing.</li>
      </ul>
    </RulesInfo></h1>
    <p class="muted">Study the words, then recall them from their meanings.</p>
  </header>

  <h3 class="section-title">Mode</h3>
  <div class="choices group">
    {#each MODES as m (m.id)}
      <button class="g-row choice" class:on={mode === m.id} onclick={() => { mode = m.id; remember(); }} aria-pressed={mode === m.id}>
        <span class="c-text"><b>{m.name}</b><span class="muted small">{m.stats.join(" · ")}. {m.text}</span></span>
        <span class="radio" aria-hidden="true"></span>
      </button>
    {/each}
  </div>

  <h3 class="section-title">Play with</h3>
  <div class="choices group">
    {#each OPPONENTS as o, i (o.id)}
      <button class="g-row choice" class:on={opponents === o.id} onclick={() => { opponents = o.id; remember(); }} aria-pressed={opponents === o.id}>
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
    <WordSourcePicker path="/api/mnemonics/sources" {mode} bind:choice bind:label={pickedLabel} bind:replay={pickedReplay}
      onchange={remember} note={opponents === "friends" ? "Everyone in the room studies these words." : ""} />
  {:else}
    <p class="muted small fixed">General words for everyone, so you can be matched with anyone.</p>
  {/if}

  <div class="startbar glass">
    <span class="sum">{MODES.find((m) => m.id === mode).name} · {OPPONENTS.find((o) => o.id === opponents).name} · {wordsLabel}{replay ? " · no coins" : ""}</span>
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
