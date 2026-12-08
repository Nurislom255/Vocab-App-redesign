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
  import MultiSelect from "../components/MultiSelect.svelte";
  import { go, resource } from "../lib/app.svelte.js";
  import { startGame, joinRoom } from "../lib/cards.svelte.js";

  const saved = (() => { try { return JSON.parse(localStorage.getItem("va-cards") || "{}"); } catch { return {}; } })();
  let mode = $state(saved.mode === "blitz" ? "blitz" : "classic");
  let opponents = $state(["random", "friends", "bots"].includes(saved.opponents) ? saved.opponents : "random");
  let from = $state(saved.from === "courses" ? "courses" : "general");
  let themes = $state(Array.isArray(saved.themes) ? saved.themes : []);
  let courses = $state(Array.isArray(saved.courses) ? saved.courses : []);
  let code = $state("");
  const src = resource("/api/cards/sources");
  const noCourses = $derived(src.data && !src.data.courses.length);
  const general = $derived(from !== "courses" || noCourses);
  const note = (x) => x.mastered + "/" + x.total + " mastered";
  const themeItems = $derived((src.data?.themes || []).map((t) => ({ id: t.id, label: t.name, note: note(t) })));
  const courseItems = $derived((src.data?.courses || []).map((c) => ({ id: c.id, label: c.name, note: note(c) })));
  const pickWords = $derived(opponents !== "random");
  // Drop ticks for topics or courses that are gone (e.g. picked on another account on this device).
  $effect(() => {
    if (!src.data) return;
    const t = themes.filter((id) => src.data.themes.some((x) => x.id === id));
    const c = courses.filter((id) => src.data.courses.some((x) => x.id === id));
    if (t.length !== themes.length) themes = t;
    if (c.length !== courses.length) courses = c;
  });
  // Mastered nearly everything in the pick? Then the game gives no coins or XP (the server decides for sure).
  const replay = $derived.by(() => {
    if (!src.data || !pickWords) return false;
    const list = general ? src.data.themes : src.data.courses;
    const ids = general ? themes : courses;
    if (general && !ids.length) return false;                      // all general words: never runs out
    const picked = ids.length ? list.filter((x) => ids.includes(x.id)) : list;
    return picked.reduce((n, x) => n + x.total - x.mastered, 0) < src.data.need[mode];
  });
  const wordsLabel = $derived.by(() => {
    if (!pickWords) return "General words";
    const ids = general ? themes : courses;
    const items = general ? themeItems : courseItems;
    if (ids.length === 1) return items.find((i) => i.id === ids[0])?.label || "1 pick";
    if (ids.length) return ids.length + (general ? " topics" : " courses");
    return general ? "General words" : "All my courses";
  });
  let busy = $state(false);

  const MODES = [
    { id: "classic", name: "Classic", icon: "cards", text: "Take turns throwing word cards at the others. 3 rounds of 4 cards, one of them a power card.", meta: "About 10 min · 12 s per card" },
    { id: "blitz", name: "Blitz", icon: "bolt", text: "Nobody throws. Everyone gets the same 4 words at once; the fastest right answer wins most.", meta: "Under a minute · 4 words, 10 s each" },
  ];
  const OPPONENTS = [
    { id: "random", name: "Random players", icon: "globe", text: "Players at your level. Bots fill empty seats after 10 seconds." },
    { id: "friends", name: "Friends", icon: "user", text: "Make a room and share its code, or join a friend's room." },
    { id: "bots", name: "Bots", icon: "sparkle", text: "Three bots that play at your level. Starts right away." },
  ];

  function remember() { localStorage.setItem("va-cards", JSON.stringify({ mode, opponents, from, themes, courses })); }

  async function start() {
    if (busy) return;
    busy = true; remember();
    const words = pickWords ? { from: general ? "general" : "courses", ids: general ? themes : courses } : null;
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
    <h1>Card challenge</h1>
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
    <div class="from" in:fly={{ y: 10, duration: 300 }}>
      <div class="segmented">
        <button class:on={general} onclick={() => { from = "general"; remember(); }}>General words</button>
        <button class:on={!general} onclick={() => { from = "courses"; remember(); }} disabled={noCourses}>My courses</button>
      </div>
      {#if !src.data}
        <div class="sk" style="height: 48px"></div>
      {:else if general}
        <MultiSelect items={themeItems} bind:selected={themes} allLabel="All topics" noun="topics" onchange={remember} />
      {:else}
        <MultiSelect items={courseItems} bind:selected={courses} allLabel="All my courses" noun="courses" onchange={remember} />
      {/if}
      {#if replay}
        <p class="replay small" in:fly={{ y: 6, duration: 250 }}><Icon name="star" size={16} />You've mastered almost all of these words. You can still play, but the game gives no coins or XP. Pick other words for rewards.</p>
      {:else if opponents === "friends"}
        <p class="muted small">Everyone in the room plays with these words.</p>
      {/if}
    </div>
  {:else}
    <p class="muted small fixed">General words for everyone, so you can be matched with anyone.</p>
  {/if}

  <div class="scoring muted small">
    {#if mode === "classic"}
      <span><b>30 · 20 · 10</b> for the 1st, 2nd and 3rd right answer, plus 5, 10 or 15 on A, B or C cards</span>
      <span><b>10 · 20 · 30</b> to the thrower of an A, B or C card nobody knows</span>
    {:else}
      <span><b>30 · 20 · 10</b> for the 1st, 2nd and 3rd right answer</span>
    {/if}
  </div>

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
  .from { display: grid; gap: 0.7rem; }
  .from .segmented { justify-self: start; }
  .fixed { margin: 0 0.2rem; }
  .replay { display: flex; gap: 0.5rem; align-items: flex-start; padding: 0.65rem 0.9rem; border-radius: 12px; background: var(--fill); color: var(--text-2); }
  .replay :global(svg) { flex: none; margin-top: 0.1rem; }
  .join { margin-top: 0.8rem; padding: 1rem 1.1rem; }
  .code { width: 8rem; font-family: var(--display); font-size: 1.2rem; font-weight: 650; letter-spacing: 0.25em; text-transform: uppercase; }
  .scoring { display: grid; gap: 0.3rem; margin: 1.8rem 0 0.4rem 0.2rem; }
  .scoring b { color: var(--text); }
  .startbar {
    position: sticky; bottom: 1rem; margin-top: 1.5rem; display: flex; align-items: center; gap: 1rem; padding: 0.7rem 0.7rem 0.7rem 1.3rem;
    border-radius: 999px;
  }
  .sum { flex: 1; font-weight: 560; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  @media (max-width: 760px) { .startbar { bottom: calc(var(--tabbar) + 0.8rem + env(safe-area-inset-bottom)); } }
</style>
