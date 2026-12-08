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
  import RulesInfo from "../components/RulesInfo.svelte";
  import WordSourcePicker from "../components/WordSourcePicker.svelte";
  import { go } from "../lib/app.svelte.js";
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
    { id: "random", name: "Random players", icon: "globe", text: "Players at your level. Bots fill empty seats after 10 seconds." },
    { id: "friends", name: "Friends", icon: "users", text: "Make a room and share its code, or join a friend's room." },
    { id: "bots", name: "Bots", icon: "bot", text: "Three bots that play at your level. Starts right away." },
  ];

  function remember() { localStorage.setItem("va-cards", JSON.stringify({ mode, opponents, ...choice })); }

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
    <h1>Card challenge <RulesInfo id="cards" title="How Card challenge works" firstVisit>
      <p>Four players at a table. Know the word, win the points.</p>
      <h3>Classic</h3>
      <ul>
        <li><b>3 rounds.</b> Each round you get 3 word cards and 1 power card, and you throw 3 of them. If you don't pick within 15 s, a card is thrown for you.</li>
        <li>When you throw a word card, you see the word; everyone else sees its meaning and picks the word, in <b>12 seconds</b>.</li>
        <li><b>30 · 20 · 10</b> for the 1st, 2nd and 3rd right answer, plus <b>5 · 10 · 15</b> on A, B or C cards.</li>
        <li>If nobody knows it, the thrower gets <b>10 · 20 · 30</b> for an A, B or C card.</li>
      </ul>
      <h3>Power cards</h3>
      <ul>
        <li><b>Twin:</b> throw this card and one more at once.</li>
        <li><b>Duel:</b> pick one opponent; only they answer. A miss gives you +10, a right answer gives them +10.</li>
        <li><b>Lightning:</b> half the answer time (6 s).</li>
        <li><b>Steal:</b> if nobody knows it, you also take 10 from the leader.</li>
        <li><b>Safe throw:</b> you get +5 even if someone knows it.</li>
      </ul>
      <h3>Blitz</h3>
      <ul>
        <li>Nobody throws. Everyone gets the same <b>4 words</b>, 10 seconds each. <b>30 · 20 · 10</b> for the fastest three right answers.</li>
      </ul>
      <h3>Players</h3>
      <ul>
        <li><b>Random players</b> always get general words and are matched by skill; bots fill empty seats after 10 seconds. With <b>friends</b>, the host picks the words.</li>
        <li>Your <b>rating</b> only changes in games with two or more people.</li>
      </ul>
    <h3>Rewards</h3>
    <ul>
      <li><b>XP</b> = your score plus 40 · 30 · 20 · 10 for places 1–4. <b>Coins</b> = XP ÷ 10.</li>
      <li>If you've mastered almost all of the words you picked, you can still play, but the game gives <b>no coins or XP</b>. Setup tells you before you start.</li>
      <li>Leaving before the end gives nothing for that game.</li>
    </ul>
    </RulesInfo></h1>
    <p class="muted">Four players, a hand of word cards each. Know the word, win the points.</p>
  </header>

  <h3 class="section-title">1 · Game</h3>
  <div class="choices">
    {#each MODES as m, i (m.id)}
      <button class="choice card" class:on={mode === m.id} onclick={() => (mode = m.id)} aria-pressed={mode === m.id}
        in:fly={{ y: 12, duration: 380, delay: i * 50, easing: cubicOut }}>
        <span class="c-icon {m.id}"><Icon name={m.icon} size={22} /></span>
        <span class="c-text"><b>{m.name}</b><span class="muted small">{m.text}</span><span class="meta">{m.meta}</span></span>
        <span class="radio" aria-hidden="true"></span>
      </button>
    {/each}
  </div>

  <h3 class="section-title">2 · Play with</h3>
  <div class="choices">
    {#each OPPONENTS as o, i (o.id)}
      <button class="choice card" class:on={opponents === o.id} onclick={() => (opponents = o.id)} aria-pressed={opponents === o.id}
        in:fly={{ y: 12, duration: 380, delay: 100 + i * 50, easing: cubicOut }}>
        <span class="c-icon plain"><Icon name={o.icon} size={20} /></span>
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

  <h3 class="section-title">3 · Words from</h3>
  {#if pickWords}
    <WordSourcePicker path="/api/cards/sources" {mode} bind:choice bind:label={pickedLabel} bind:replay={pickedReplay} onchange={remember}
      note={opponents === "friends" ? "Everyone in the room plays with these words." : ""} />
  {:else}
    <p class="muted small fixed">General words for everyone, so you can be matched with anyone.</p>
  {/if}

  <div class="startbar glass">
    <span class="sum">{mode === "classic" ? "Classic" : "Blitz"} · {OPPONENTS.find((o) => o.id === opponents).name} · {wordsLabel}{replay ? " · no coins" : ""}</span>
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
  .c-icon { width: 44px; height: 44px; border-radius: 13px; display: grid; place-items: center; color: #fff; flex: none; }
  .c-icon.classic { background: linear-gradient(140deg, #ffcc00, #ff9500); }
  .c-icon.blitz { background: linear-gradient(140deg, #ff6482, #ff2d55); }
  .c-icon.plain { background: var(--fill); color: var(--text-2); }
  .c-text { flex: 1; display: grid; gap: 0.15rem; min-width: 0; }
  .c-text b { font-weight: 620; }
  .meta { font-size: 0.76rem; color: var(--text-3); font-weight: 560; }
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
