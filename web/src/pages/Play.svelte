<!-- Play.svelte - the list of games. Each game opens its own setup with only the options it needs.
     #/play            -> game list
     #/play/quiz       -> Quiz setup
     #/play/quiz/go    -> Quiz with the last (or default) settings
     #/play/cards      -> Card challenge setup
     #/play/cards/table -> Card challenge: waiting, friends room, table, results
     #/play/matching   -> Matching setup
     #/play/matching/board -> Matching: waiting, friends room, board, results
     #/play/mnemonics  -> Mnemonics setup
     #/play/mnemonics/go -> Mnemonics: waiting, friends room, study, recall, results
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import Icon from "../lib/Icon.svelte";
  import QuizSetup from "./QuizSetup.svelte";
  import Quiz from "./Quiz.svelte";
  import CardsSetup from "./CardsSetup.svelte";
  import CardTable from "./CardTable.svelte";
  import MatchingSetup from "./MatchingSetup.svelte";
  import MatchingBoard from "./MatchingBoard.svelte";
  import MnemonicsSetup from "./MnemonicsSetup.svelte";
  import MnemonicsGame from "./MnemonicsGame.svelte";

  import { quizFrom } from "../lib/quizPrefs.svelte.js";
  import { api, go } from "../lib/app.svelte.js";
  import { joinRoom as joinCards } from "../lib/cards.svelte.js";
  import { joinMatching } from "../lib/matching.svelte.js";
  import { joinMnemonics } from "../lib/mnemonics.svelte.js";

  let { args = [] } = $props();
  if (!args[0]) quizFrom();     // a Quiz opened from here (or from Home) returns to Play
  const games = [
    { id: "quiz", name: "Quiz", icon: "quiz", tint: "blue", who: "Solo", text: "10 words, multiple choice. Harder words are worth more.", ready: true },
    { id: "cards", name: "Card challenge", icon: "cards", tint: "orange", who: "4 players", text: "Throw word cards at each other. Classic or Blitz.", ready: true },
    { id: "matching", name: "Matching", icon: "match", tint: "green", who: "Solo or 4 players", text: "Match 10 words to their meanings in 90 seconds.", ready: true },
    { id: "mnemonics", name: "Mnemonics", icon: "brain", tint: "purple", who: "Solo or 4 players", text: "Study 10 or 13 words against the clock, then recall them.", ready: true },
  ];

  // Join friends (REDESIGN 3P.3): one box for any game's room code. The server says which game the code is for,
  // then that game's own join runs (it checks the room is still open) and the player lands at its table.
  const JOIN = {
    cards: [joinCards, "#/play/cards/table"],
    matching: [joinMatching, "#/play/matching/board"],
    mnemonics: [joinMnemonics, "#/play/mnemonics/go"],
  };
  let code = $state(""), joining = $state(false), joinError = $state("");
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

{#if args[0] === "quiz" && args[1] === "go"}
  <Quiz useDefaults={args[2] === "now"} review={args[2] === "review"} />
{:else if args[0] === "quiz"}
  <QuizSetup />
{:else if args[0] === "cards" && args[1] === "table"}
  <CardTable />
{:else if args[0] === "cards"}
  <CardsSetup />
{:else if args[0] === "matching" && args[1] === "board"}
  <MatchingBoard />
{:else if args[0] === "matching"}
  <MatchingSetup />
{:else if args[0] === "mnemonics" && args[1] === "go"}
  <MnemonicsGame />
{:else if args[0] === "mnemonics"}
  <MnemonicsSetup />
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
      {#each games as g (g.id)}
        <svelte:element this={g.ready ? "a" : "div"} href={g.ready ? "#/play/" + g.id : undefined} class="g-row game" class:soon={!g.ready}>
          <span class="tile lg t-{g.tint}"><Icon name={g.icon} size={26} /></span>
          <div class="g-text">
            <h3>{g.name}</h3>
            <p class="muted small">{g.text}</p>
          </div>
          <span class="g-who muted small">{g.ready ? g.who : "Next build"}</span>
          {#if g.ready}<span class="g-go"><Icon name="chevron" size={20} /></span>{/if}
        </svelte:element>
      {/each}
    </div>
  </div>
{/if}

<style>
  .join { display: flex; align-items: center; gap: 0.9rem; padding: 0.8rem 0.9rem 0.8rem 1.1rem; margin-bottom: 1rem; flex-wrap: wrap; }
  .j-text { flex: 1 1 12rem; display: grid; gap: 0.15rem; min-width: 0; }
  .code { width: 6.5rem; font-family: var(--display); font-size: 1.1rem; font-weight: 650; letter-spacing: 0.25em; text-align: center; }
  @media (max-width: 520px) { .code { flex: 1; } }
  .join-error { color: var(--bad-ink); margin: -0.5rem 0 1rem 0.4rem; }
  .game { gap: 1rem; padding: 1rem 1.2rem; }
  .game.soon { opacity: 0.62; }
  .g-text { flex: 1; display: grid; gap: 0.2rem; min-width: 0; }
  .g-who { white-space: nowrap; }
  @media (max-width: 520px) { .g-who { display: none; } }
  .g-go { color: var(--text-3); transition: transform 0.4s var(--spring); }
  .game:hover .g-go { transform: translateX(3px); }
</style>
