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

  let { args = [] } = $props();
  if (!args[0]) quizFrom();     // a Quiz opened from here (or from Home) returns to Play
  const games = [
    { id: "quiz", name: "Quiz", icon: "quiz", tint: "blue", who: "Solo", text: "10 words, multiple choice. Harder words are worth more.", ready: true },
    { id: "cards", name: "Card challenge", icon: "cards", tint: "orange", who: "4 players", text: "Throw word cards at each other. Classic or Blitz.", ready: true },
    { id: "matching", name: "Matching", icon: "match", tint: "green", who: "Solo or 4 players", text: "Match 10 words to their meanings in 90 seconds.", ready: true },
    { id: "mnemonics", name: "Mnemonics", icon: "brain", tint: "purple", who: "Solo or 4 players", text: "Study 10 or 13 words against the clock, then recall them.", ready: true },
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
{:else if args[0] === "mnemonics" && args[1] === "go"}
  <MnemonicsGame />
{:else if args[0] === "mnemonics"}
  <MnemonicsSetup />
{:else}
  <div class="page">
    <header class="page-head">
      <h1>Play</h1>
    </header>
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
  .game { gap: 1rem; padding: 1rem 1.2rem; }
  .game.soon { opacity: 0.62; }
  .g-text { flex: 1; display: grid; gap: 0.2rem; min-width: 0; }
  .g-who { white-space: nowrap; }
  @media (max-width: 520px) { .g-who { display: none; } }
  .g-go { color: var(--text-3); transition: transform 0.4s var(--spring); }
  .game:hover .g-go { transform: translateX(3px); }
</style>
