<!-- GameRules.svelte - each game's full rules ("How it works"), in one place: shown in the game's
     Preferences sheet on Play. With firstVisit, the rules open by themselves the first time.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import RulesInfo from "./RulesInfo.svelte";
  let { game, firstVisit = false } = $props();
  const TITLES = { cards: "How Card challenge works", matching: "How Matching works", mnemonics: "How Mnemonics works", quiz: "How the Quiz works" };
</script>

<RulesInfo id={game} title={TITLES[game]} {firstVisit}>
  {#if game === "cards"}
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
        <li><b>Twin:</b> throw this card and one more. Only players who get both right score; each one who misses either gives you +10.</li>
        <li><b>Duel:</b> pick one opponent; only they answer. A miss gives you +10, a right answer gives them +10.</li>
        <li><b>Lightning:</b> half the answer time (6 s).</li>
        <li><b>Steal:</b> take 20 from each player who misses it (+60 if all three miss), on top of the usual points. Nobody drops below 0.</li>
        <li><b>Safe throw:</b> you get +5 even if someone knows it.</li>
      </ul>
      <h3>Blitz</h3>
      <ul>
        <li>Nobody throws. Everyone gets the same <b>4 words</b>, 10 seconds each. <b>30 · 20 · 10</b> for the fastest three right answers.</li>
      </ul>
      <h3>Players</h3>
      <ul>
        <li><b>Random players</b> are matched by skill with players who picked the same words (gear on Play); bots take empty seats only if every player allows them. With <b>friends</b>, the host picks the words.</li>
        <li>Your <b>rating</b> only changes in games with <b>random players</b>. Games with friends don't change it.</li>
        <li><b>Different levels?</b> Most words come from the less advanced player's level, and points depend on how hard a word is for you: ×0.5 well below your level, up to ×1.5 above it.</li>
      </ul>
    <h3>Rewards</h3>
    <ul>
      <li><b>XP</b> = your score plus 40 · 30 · 20 · 10 for places 1–4. <b>Coins</b> = XP ÷ 10.</li>
      <li>Beat your own best score in this game type: <b>+20 XP</b>.</li>
      <li>If you've mastered almost all of the words you picked, you can still play, but the game gives <b>no coins or XP</b>. Setup tells you before you start.</li>
      <li>Leaving before the end gives nothing for that game.</li>
    </ul>
  {:else if game === "matching"}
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
        <li><b>Random players</b> are matched with players who picked the same words (gear on Play). With <b>friends</b>, the host picks the words. Bots take empty seats only if every player allows them.</li>
        <li>Your <b>rating</b> only changes in games with <b>random players</b>.</li>
        <li><b>Different levels?</b> Most words come from the less advanced player's level, and points depend on how hard a word is for you: ×0.5 well below your level, up to ×1.5 above it.</li>
      </ul>
    <h3>Rewards</h3>
    <ul>
      <li><b>XP</b> = your score (with others, plus 40 · 30 · 20 · 10 for places 1–4). <b>Coins</b> = XP ÷ 10.</li>
      <li>Beat your own best score: <b>+20 XP</b>.</li>
      <li>If you've mastered almost all of the words you picked, you can still play, but the game gives <b>no coins or XP</b>. Setup tells you before you start.</li>
      <li>Leaving before the end gives nothing for that game.</li>
    </ul>
  {:else if game === "mnemonics"}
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
        <li><b>Random players</b> play the mode and words you picked, with players who picked the same. With <b>friends</b>, the host picks. Bots take empty seats only if every player allows them.</li>
        <li>Your <b>rating</b> only changes in games with <b>random players</b>.</li>
        <li><b>Different levels?</b> Most words come from the less advanced player's level, points depend on how hard a word is for you (×0.5 well below your level, up to ×1.5 above it), and <b>most points</b> wins instead of most right answers.</li>
      </ul>
      <h3>Rewards</h3>
      <ul>
        <li><b>XP</b> = your points (with others, plus 40 · 30 · 20 · 10 for places 1–4). <b>Coins</b> = XP ÷ 10.</li>
        <li>Beat your own best score in this mode: <b>+20 XP</b>.</li>
        <li>If you've mastered almost all of the words you picked, the game gives <b>no coins or XP</b>. Leaving before the end gives nothing.</li>
      </ul>
  {:else if game === "quiz"}
      <p><b>10 words</b>, asked both ways: sometimes you get the word and pick its meaning, sometimes the other way round.</p>
      <h3>XP</h3>
      <ul>
        <li><b>10 · 20 · 30 XP</b> for a right answer on an A, B or C level word.</li>
        <li><b>+5 XP</b> for answering within 12 seconds. A ring around the timer shows the bonus time.</li>
        <li><b>Remove an option:</b> takes away one wrong option for <b>−10 XP</b> at once, up to twice per question.</li>
        <li>If removed options cost more than you won, the quiz gives no XP (never less than 0).</li>
      </ul>
      <h3>Rewards</h3>
      <ul>
        <li><b>Coins</b> = XP ÷ 10. Leaving before the end gives nothing.</li>
        <li>Every answer counts toward your daily goal. A word you answer right counts as <b>mastered</b>.</li>
      </ul>
  {/if}
</RulesInfo>
