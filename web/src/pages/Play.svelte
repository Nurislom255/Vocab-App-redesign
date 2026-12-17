<!-- Play.svelte - Play (REDESIGN 3P): Join friends with any game's code, then the games, each with one Play button
     that starts at once with the saved preferences (random players who picked the same words, bots or alone for the
     multiplayer games, the saved settings for the Quiz) and a gear for Preferences (who to play with, game type,
     words, bots; the Quiz's words,
     difficulty and parts of speech). Create a room asks for the game, then opens the room (3P.4). Playing with bots or alone is a Preferences
     choice ("Play with", 3P.5).
     #/play            -> Play
     #/play/quiz       -> Play with the Quiz's Preferences open
     #/play/quiz/go    -> Quiz with the last (or default) settings
     #/play/cards, #/play/matching, #/play/mnemonics -> Play (the old setup pages' addresses)
     #/play/cards/table -> Card challenge: waiting, friends room, table, results
     #/play/matching/board -> Matching: waiting, friends room, board, results
     #/play/mnemonics/go -> Mnemonics: waiting, friends room, study, recall, results
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import Icon from "../lib/Icon.svelte";
  import PrefsSheet from "../components/PrefsSheet.svelte";
  import GameRules from "../components/GameRules.svelte";
  import QuizPrefs from "../components/QuizPrefs.svelte";
  import WordSourcePicker from "../components/WordSourcePicker.svelte";

  import { quizFrom, quizSummary } from "../lib/quizPrefs.svelte.js";
  import { api, go, resource, session } from "../lib/app.svelte.js";
  import { joinRoom as joinCards, startGame } from "../lib/cards.svelte.js";
  import { joinMatching, startMatching } from "../lib/matching.svelte.js";
  import { joinMnemonics, startMnemonics } from "../lib/mnemonics.svelte.js";
  import { playPrefs, MODES, OPPONENTS, OPPONENTS_FOR, setMode, setBots, setOpponents, setWords, wordsLabel, wordsOf, modeName } from "../lib/playPrefs.svelte.js";
  import { ROOM_GAMES, createRoom } from "../lib/friendsRoom.js";

  let { args = [] } = $props();

  // The game screens are about half of the app's code, so they load when a game opens. Once Play has shown, they
  // are fetched quietly in the background, so pressing Play doesn't wait for them.
  const SCREENS = {
    quiz: () => import("./Quiz.svelte"),
    cards: () => import("./CardTable.svelte"),
    matching: () => import("./MatchingBoard.svelte"),
    mnemonics: () => import("./MnemonicsGame.svelte"),
  };
  const screen = $derived(
    (args[0] === "quiz" && args[1] === "go") || (args[0] === "cards" && args[1] === "table")
      || (args[0] === "matching" && args[1] === "board") || (args[0] === "mnemonics" && args[1] === "go") ? SCREENS[args[0]]() : null);
  $effect(() => {
    if (args[0]) return;
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1500));
    const id = idle(() => Object.values(SCREENS).forEach((load) => load().catch(() => {})));
    return () => (window.cancelIdleCallback || clearTimeout)(id);
  });
  if (!args[0]) quizFrom();     // a Quiz opened from here (or from Home) returns to Play
  // The old setup pages' addresses (bookmarks, old links) land on Play.
  $effect(() => { if (["cards", "matching", "mnemonics"].includes(args[0]) && !screen) location.replace("#/play"); });

  const GAMES = [
    { id: "cards", name: "Card challenge", icon: "cards", tint: "orange", text: "Throw word cards at each other." },
    { id: "matching", name: "Matching", icon: "match", tint: "green", text: "Match 10 words to their meanings in 90 seconds." },
    { id: "mnemonics", name: "Mnemonics", icon: "brain", tint: "purple", text: "Study words against the clock, then recall them." },
    { id: "quiz", name: "Quiz", icon: "quiz", tint: "blue", text: "10 words on your own, asked both ways." },
  ];
  const courseName = (id) => session.subjects.find((c) => c.id === id)?.name;
  // What Play will do, in one line under the game's name.
  function summary(id) {
    if (id === "quiz") return quizSummary(courseName);
    const p = playPrefs[id], words = wordsLabel(id, courseName);
    return [id === "matching" ? "10 pairs" : modeName(id), p.opponents === "random" ? "" : OPPONENTS[p.opponents].name, words,
      p.opponents === "random" && !p.bots ? "No bots" : ""].filter(Boolean).join(" · ");
  }

  // Play: starts at once with the saved preferences (3P.1): random players, bots or alone. Home's Play now repeats it.
  let starting = $state(null);
  const who = (id) => playPrefs[id].opponents;
  // Random players: the game's lib sends the word pick itself (and matchmaking compares it).
  const words = (id) => (who(id) === "random" ? null : wordsOf(id));
  const START = {
    cards: async () => (await startGame(playPrefs.cards.mode, who("cards"), words("cards"))) && go("#/play/cards/table"),
    matching: async () => (await startMatching(who("matching"), words("matching"))) && go("#/play/matching/board"),
    mnemonics: async () => (await startMnemonics(who("mnemonics"), playPrefs.mnemonics.mode, words("mnemonics"))) && go("#/play/mnemonics/go"),
    quiz: async () => go("#/play/quiz/go"),
  };
  async function play(id) {
    if (starting) return;
    starting = id;
    try { await START[id](); } finally { starting = null; }
  }

  // Preferences (3P.2, 3P.12): a sheet for every game. #/play/quiz opens the Quiz's (from "Choose different words").
  let prefsFor = $state(null), prefsOpen = $state(false);
  let choice = $state({ from: "general", themes: [], courses: [] });     // the open game's word pick
  function openPrefs(id) {
    prefsFor = id;
    if (id !== "quiz") {
      const p = playPrefs[id];
      choice = { from: p.from, themes: [...p.themes], courses: [...p.courses] };
    }
    prefsOpen = true;
  }
  const prefsGame = $derived(GAMES.find((g) => g.id === prefsFor));
  $effect(() => { if (args[0] === "quiz" && !args[1]) openPrefs("quiz"); });
  $effect(() => { if (!prefsOpen && args[0] === "quiz" && !args[1]) location.replace("#/play"); });

  // Join friends (REDESIGN 3P.3): one box for any game's room code. The server says which game the code is for,
  // then that game's own join runs (it checks the room is still open) and the player lands at its table.
  const JOIN = {
    cards: [joinCards, "#/play/cards/table"],
    matching: [joinMatching, "#/play/matching/board"],
    mnemonics: [joinMnemonics, "#/play/mnemonics/go"],
  };
  let code = $state(""), joining = $state(false), joinError = $state("");

  // Create a room (3P.4): pick the game, then the room opens with no bots; the host changes the rest there.
  let roomOpen = $state(false), creating = $state(null);
  async function create(game) {
    if (creating) return;
    creating = game;
    try { await createRoom(game); } finally { creating = null; }
  }
  async function join(e) {
    e.preventDefault();
    if (joining) return;
    if (code.length !== 4) { joinError = "Room codes are 4 letters."; return; }
    joining = true; joinError = "";
    try {
      const { game } = await api("/api/rooms/find?code=" + code);
      const [joinGame, route] = JOIN[game];
      if (await joinGame(code)) go(route);
    } catch (err) { joinError = err.message; }
    joining = false;
  }
</script>

{#if screen}
  {#await screen}
    <div class="loading" aria-busy="true"><span class="spinner"></span></div>
  {:then m}
    <m.default useDefaults={args[2] === "now"} review={args[2] === "review"} />
  {:catch}
    <div class="page narrow"><p class="muted">Couldn't load the game. Check your connection and <button class="link" onclick={() => location.reload()}>try again</button>.</p></div>
  {/await}
{:else}
  <div class="page">
    <header class="page-head">
      <h1>Play</h1>
    </header>
    <form class="group join" onsubmit={join}>
      <span class="tile gray"><Icon name="users" size={20} /></span>
      <label class="j-text" for="join-code"><b>Join friends</b><span class="muted small">Enter the code from a friend's room, in any game</span></label>
      <input id="join-code" class="field code" bind:value={code} maxlength="4" placeholder="ABCD" autocomplete="off"
        autocapitalize="characters" spellcheck="false" aria-invalid={!!joinError} aria-describedby={joinError ? "join-error" : undefined}
        oninput={() => { code = code.toUpperCase().replace(/[^A-Z]/g, ""); joinError = ""; }} />
      <button class="btn primary" disabled={joining}>{joining ? "Joining…" : "Join"}</button>
    </form>
    {#if joinError}<p id="join-error" class="join-error small" role="alert">{joinError}</p>{/if}
    <div class="group">
      {#each GAMES as g (g.id)}
        <div class="g-row game">
          <span class="tile lg t-{g.tint}"><Icon name={g.icon} size={26} /></span>
          <div class="g-text">
            <h3>{g.name}</h3>
            <p class="muted small">{g.text}</p>
            <p class="sum small">{summary(g.id)}</p>
          </div>
          <button class="gear" onclick={() => openPrefs(g.id)} aria-label="{g.name} preferences" title="Preferences">
            <Icon name="gear" size={20} />
          </button>
          <button class="btn primary play" onclick={() => play(g.id)} disabled={!!starting} aria-label="Play {g.name}">
            {starting === g.id ? "Starting…" : "Play"}
          </button>
        </div>
      {/each}
    </div>

    <button class="create" onclick={() => (roomOpen = true)}><Icon name="plus" size={18} stroke={2.2} />Create a room</button>
  </div>


  <PrefsSheet bind:open={roomOpen} title="Create a room" closeLabel="Cancel"
    note="Pick a game. Friends join with the room's code, and you can change the game, words and bots in the room.">
    <div class="group">
      {#each ROOM_GAMES as g (g.id)}
        {@const tint = GAMES.find((x) => x.id === g.id).tint}
        <button class="g-row pick" onclick={() => create(g.id)} disabled={!!creating}>
          <span class="tile t-{tint}"><Icon name={g.icon} size={22} /></span>
          <span class="c-text"><b>{g.name}</b><span class="muted small">{g.modes.length ? modeName(g.id) : "10 pairs"}</span></span>
          {#if creating === g.id}<span class="muted small">Opening…</span>{:else}<span class="go"><Icon name="chevron" size={18} /></span>{/if}
        </button>
      {/each}
    </div>
  </PrefsSheet>

  <PrefsSheet bind:open={prefsOpen} title={prefsGame?.name || ""}
    note={prefsFor === "quiz" ? "10 words on your own, asked both ways. Saved for next time."
      : (prefsFor === "matching" ? "Always 10 pairs in 90 seconds. " : "") + "Saved for next time."}>
    {#snippet rules()}<GameRules game={prefsFor} />{/snippet}
    {#if prefsFor === "quiz"}
      <QuizPrefs />
    {/if}
    {#if prefsFor && prefsFor !== "quiz"}
      {@const p = playPrefs[prefsFor]}
      <div>
        <h3 class="section-title first">Play with</h3>
        <div class="group" role="radiogroup" aria-label="Play with">
          {#each OPPONENTS_FOR[prefsFor] as o (o)}
            <button class="g-row choice" class:on={p.opponents === o} role="radio" aria-checked={p.opponents === o}
              onclick={() => setOpponents(prefsFor, o)}>
              <span class="c-text"><b>{OPPONENTS[o].name}</b><span class="muted small">{OPPONENTS[o].text}</span></span>
              <span class="radio" aria-hidden="true"></span>
            </button>
          {/each}
        </div>
        {#if p.opponents === "random"}
          <div class="group bots-row">
            <button class="g-row choice" role="switch" aria-checked={p.bots} onclick={() => setBots(prefsFor, !p.bots)}>
              <span class="c-text"><b>Bots fill empty seats</b>
                <span class="muted small">{p.bots
                  ? "Alone for 10 s, you play against bots. With others, bots take the empty seats if everyone allows them."
                  : "Only real players. If nobody turns up, you can still choose bots after 30 s."}</span></span>
              <span class="switch" class:on={p.bots} aria-hidden="true"><i></i></span>
            </button>
          </div>
        {/if}
      </div>
    {/if}
    {#if MODES[prefsFor]?.length}
      <div>
        <h3 class="section-title">Game type</h3>
        <div class="group" role="radiogroup" aria-label="Game type">
          {#each MODES[prefsFor] as m (m.id)}
            <button class="g-row choice" class:on={playPrefs[prefsFor].mode === m.id} role="radio" aria-checked={playPrefs[prefsFor].mode === m.id}
              onclick={() => setMode(prefsFor, m.id)}>
              <span class="c-text"><b>{m.name}</b><span class="muted small">{m.text} {m.meta}.</span></span>
              <span class="radio" aria-hidden="true"></span>
            </button>
          {/each}
        </div>
      </div>
    {/if}
    {#if prefsFor && prefsFor !== "quiz"}
      <div>
        <h3 class="section-title">Words</h3>
        {#key prefsFor}
          <WordSourcePicker path={"/api/" + prefsFor + "/sources"} mode={playPrefs[prefsFor].mode || "standard"} bind:choice
            onchange={() => setWords(prefsFor, choice)}
            note={playPrefs[prefsFor].opponents === "random" ? "You're matched only with players who picked the same words, so a narrow pick can mean more bots." : ""} />
        {/key}
      </div>
    {/if}
  </PrefsSheet>
{/if}

<style>
  /* Shown only if a game's code takes a moment to arrive (it fades in late, so a quick load shows nothing). */
  .loading { min-height: 60dvh; display: grid; place-items: center; }
  .spinner { width: 34px; height: 34px; border-radius: 50%; border: 3px solid var(--fill); border-top-color: var(--accent);
    animation: spin 0.8s linear infinite, appear 0.2s 0.3s both; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes appear { from { opacity: 0; } }
  .link { border: 0; background: none; padding: 0; font: inherit; color: var(--accent); cursor: pointer; }
  .join { display: flex; align-items: center; gap: 0.9rem; padding: 0.8rem 0.9rem 0.8rem 1.1rem; margin-bottom: 1rem; flex-wrap: wrap; }
  .j-text { flex: 1 1 12rem; display: grid; gap: 0.15rem; min-width: 0; }
  .code { width: 6.5rem; font-family: var(--display); font-size: 1.1rem; font-weight: 650; letter-spacing: 0.25em; text-align: center; }
  @media (max-width: 520px) { .code { flex: 1; } }
  .join-error { color: var(--bad-ink); margin: -0.5rem 0 1rem 0.4rem; }
  .game { gap: 0.9rem; padding: 1rem 1rem 1rem 1.2rem; }
  .g-text { flex: 1; display: grid; gap: 0.15rem; min-width: 0; }
  .sum { color: var(--text-2); font-weight: 560; }
  .sum { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  @media (max-width: 520px) {
    .game { gap: 0.7rem; padding: 0.85rem 0.8rem 0.85rem 0.9rem; }
    .g-text > .muted { display: none; }
    .game .tile { width: 42px; height: 42px; border-radius: 12px; }
    .play { min-width: 0; padding: 0.5rem 0.95rem; }
  }
  .gear { display: grid; place-items: center; width: 38px; height: 38px; flex: none; border: 0; border-radius: 50%;
    background: var(--fill); color: var(--text-2); cursor: pointer; transition: background 0.2s, color 0.2s, transform 0.3s var(--spring); }
  .gear:hover { color: var(--accent); background: var(--accent-soft); }
  .gear:active { transform: scale(0.9); }
  .play { flex: none; padding: 0.55rem 1.15rem; min-width: 4.6rem; justify-content: center; }
  .create { display: inline-flex; align-items: center; gap: 0.45rem; margin: 1.1rem 0.2rem 0; padding: 0.45rem 0.3rem; border: 0;
    background: none; color: var(--accent); font: inherit; font-weight: 600; cursor: pointer; }
  .create:hover { text-decoration: underline; text-underline-offset: 3px; }
  .pick { gap: 0.9rem; }
  .go { display: grid; color: var(--text-3); }
  .first { margin-top: 0; }
  .bots-row { margin-top: 0.6rem; }
  .choice { gap: 0.9rem; }
  .c-text { flex: 1; display: grid; gap: 0.15rem; min-width: 0; }
  .c-text b { font-weight: 620; }
  .radio { width: 22px; height: 22px; border-radius: 50%; border: 2px solid var(--line-2); flex: none; transition: border 0.2s var(--spring); }
  .choice.on .radio { border: 7px solid var(--accent); }
  .switch { flex: none; width: 46px; height: 28px; border-radius: 14px; background: var(--line-2); position: relative; transition: background 0.25s; }
  .switch i { position: absolute; top: 3px; left: 3px; width: 22px; height: 22px; border-radius: 50%; background: #fff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25); transition: translate 0.3s var(--spring); }
  .switch.on { background: var(--accent); }
  .switch.on i { translate: 18px 0; }
</style>
