<!-- Play.svelte - the list of games. Each game opens its own setup with only the options it needs.
     #/play            -> game list
     #/play/quiz       -> Quiz setup
     #/play/quiz/go    -> Quiz with the last (or default) settings
     #/play/cards      -> Card challenge setup
     #/play/cards/table -> Card challenge: waiting, friends room, table, results
     #/play/matching   -> Matching setup
     #/play/matching/board -> Matching: waiting, friends room, board, results
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import QuizSetup from "./QuizSetup.svelte";
  import Quiz from "./Quiz.svelte";
  import CardsSetup from "./CardsSetup.svelte";
  import CardTable from "./CardTable.svelte";
  import MatchingSetup from "./MatchingSetup.svelte";
  import MatchingBoard from "./MatchingBoard.svelte";

  import { quizFrom } from "../lib/quizPrefs.svelte.js";

  let { args = [] } = $props();
  if (!args[0]) quizFrom();     // a Quiz opened from here (or from Home) returns to Play
  const games = [
    { id: "quiz", name: "Quiz", icon: "quiz", tint: "blue", who: "Solo", text: "10 words, multiple choice. Harder words are worth more.", ready: true },
    { id: "cards", name: "Card challenge", icon: "cards", tint: "orange", who: "4 players", text: "Throw word cards at each other. Classic or Blitz.", ready: true },
    { id: "matching", name: "Matching", icon: "match", tint: "green", who: "Solo or 4 players", text: "Match 10 words to their meanings in 90 seconds.", ready: true },
    { id: "mnemonics", name: "Mnemonics", icon: "brain", tint: "purple", who: "Solo or 4 players", text: "Memorize words against the clock, then test yourself.", ready: false },
  ];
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
{:else}
  <div class="page">
    <header class="page-head">
      <h1>Play</h1>
      <p class="muted">Pick a game. Each one only asks what it needs.</p>
    </header>
    <div class="games">
      {#each games as g, i (g.id)}
        <svelte:element this={g.ready ? "a" : "div"} href={g.ready ? "#/play/" + g.id : undefined}
          class="card game {g.ready ? 'pressable' : 'soon'}" in:fly={{ y: 14, duration: 420, delay: i * 60, easing: cubicOut }}>
          <span class="g-icon {g.tint}"><Icon name={g.icon} size={26} /></span>
          <div class="g-text">
            <div class="row"><h3>{g.name}</h3><span class="pill">{g.who}</span></div>
            <p class="muted small">{g.text}</p>
          </div>
          {#if g.ready}<span class="g-go"><Icon name="chevron" size={20} /></span>{:else}<span class="pill gold">Next build</span>{/if}
        </svelte:element>
      {/each}
    </div>
  </div>
{/if}

<style>
  .games { display: grid; gap: 0.8rem; }
  .game { display: flex; align-items: center; gap: 1rem; color: var(--text); padding: 1.15rem 1.25rem; }
  .game.soon { opacity: 0.62; }
  .g-icon { width: 54px; height: 54px; border-radius: 16px; display: grid; place-items: center; color: #fff; flex: none; }
  .g-icon.blue { background: linear-gradient(140deg, #5ac8fa, #007aff); }
  .g-icon.orange { background: linear-gradient(140deg, #ffcc00, #ff9500); }
  .g-icon.green { background: linear-gradient(140deg, #34c759, #00a86b); }
  .g-icon.purple { background: linear-gradient(140deg, #bf5af2, #5e5ce6); }
  .g-text { flex: 1; display: grid; gap: 0.2rem; min-width: 0; }
  .g-go { color: var(--text-3); transition: transform 0.4s var(--spring); }
  .game:hover .g-go { transform: translateX(3px); }
</style>
