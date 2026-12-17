<!-- Home.svelte - the greeting, a search bar (opens word search, so new players find it), one big "Play now",
     where you left off, three numbers, and the two ways in.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { quizFrom } from "../lib/quizPrefs.svelte.js";
  import Icon from "../lib/Icon.svelte";
  import { session, resource, greeting, searchUI, isMac } from "../lib/app.svelte.js";
  import { lastGame, playLast } from "../lib/lastGame.js";

  const d = resource("/api/dashboard");
  // Keep the sidebar (coins, streak) in step with the fresh numbers.
  $effect(() => { if (d.data) Object.assign(session.user, d.data.user); });
  const u = $derived(d.data ? d.data.user : session.user);
  const goal = $derived(Math.min(1, u.dailyGoal ? u.todayCount / u.dailyGoal : 0));
  const C = 2 * Math.PI * 30;
  const left = $derived(Math.max(0, u.dailyGoal - u.todayCount));
  quizFrom();   // a Quiz opened from Home returns to Play
  // Play now repeats the game last started on this device, with its settings; before any game, a quick Quiz.
  const last = lastGame();
  let starting = $state(false);
  async function play(e) {
    e.preventDefault();
    if (starting) return;
    starting = true;
    if (!(await playLast())) starting = false;
  }
</script>

<div class="page">
  <header class="page-head">
    <h1>{greeting()}, {u.name}</h1>
  </header>

  <button class="search-bar" onclick={() => (searchUI.open = true)} aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}>
    <Icon name="search" size={19} /><span class="grow">Search 70,000 words</span><kbd>{isMac ? "⌘" : "Ctrl"} K</kbd>
  </button>

  <a class="hero pressable" href={last ? "#/play/" + last.game : "#/play/quiz/go/now"} onclick={play} aria-busy={starting}>
    <div class="hero-text">
      <h2>{starting ? "Starting…" : "Play now"}</h2>
      <p>{last ? last.title + ": " + last.detail + "." : "10 general words, no setup. Start right away."}</p>
    </div>
    <span class="hero-go"><Icon name="arrow" size={26} stroke={2.2} /></span>
  </a>

  <!-- Today: the goal ring with the review button, and the three numbers below it, in one card. -->
  <section class="card today-card">
  <div class="today">
    <svg width="76" height="76" viewBox="0 0 76 76" role="img" aria-label="{u.todayCount} of {u.dailyGoal} words today">
      <circle cx="38" cy="38" r="30" class="ring-bg" />
      <circle cx="38" cy="38" r="30" class="ring-fg" stroke-dasharray={C} stroke-dashoffset={C * (1 - goal)} transform="rotate(-90 38 38)" />
      <text x="38" y="43" text-anchor="middle" class="ring-num">{u.todayCount}</text>
    </svg>
    <div class="today-text">
      <h3>{left ? "Daily goal: " + u.dailyGoal + " words" : "Daily goal done"}</h3>
      <p class="muted small">{left ? left + " more to go today." : "Your streak is safe for today."}</p>
    </div>
    <!-- Words answered wrong come back for review on their day; a quick quiz of up to 10 of them. -->
    {#if d.data && d.data.dueNow}
      <a class="btn review-btn" href="#/play/quiz/go/review" onclick={() => quizFrom("#/", "Home")}>
        <Icon name="refresh" size={17} />Review {Math.min(10, d.data.dueNow)}{d.data.dueNow > 10 ? " of " + d.data.dueNow : ""}
      </a>
    {/if}
  </div>
  <div class="stats">
    {#each [["flame", u.streak, "day streak", "t-orange"], ["star", d.data ? d.data.totals.mastered : null, "mastered", "t-blue"], ["coin", u.coins, "coins", "t-gold"]] as [icon, value, label, tone]}
      <div class="stat">
        <span class="tile sm {tone}"><Icon name={icon} size={18} /></span>
        <span class="s-text">
          {#if value === null}<span class="sk" style="height: 22px; width: 40px"></span>{:else}<b>{value}</b>{/if}
          <span class="muted small">{label}</span>
        </span>
      </div>
    {/each}
  </div>
  </section>

  <nav class="group ways" aria-label="Go to">
    <a class="g-row" href="#/play">
      <span class="tile sm t-orange"><Icon name="play" size={18} /></span>
      <span class="w-text"><b>Play</b><span class="muted small">Quiz, Card challenge, Matching and Mnemonics</span></span>
      <Icon name="chevron" size={18} />
    </a>
    <a class="g-row" href="#/learn">
      <span class="tile sm t-green"><Icon name="cap" size={18} /></span>
      <span class="w-text"><b>Learn</b><span class="muted small">Your courses, lessons and practice</span></span>
      <Icon name="chevron" size={18} />
    </a>
  </nav>
</div>

<style>
  /* Looks like a text field; the search dialog opens with its own field focused. */
  .search-bar {
    display: flex; align-items: center; gap: 0.7rem; width: 100%; margin: -0.6rem 0 1.2rem; padding: 0.85rem 1.1rem;
    border: 0.5px solid var(--line); border-radius: 14px; background: var(--surface); box-shadow: var(--shadow-1);
    color: var(--text-3); font: inherit; font-size: 1rem; text-align: left; cursor: text; transition: border-color 0.2s;
  }
  .search-bar:hover { border-color: var(--line-2); }
  .search-bar:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  .search-bar .grow { flex: 1; min-width: 0; }
  .search-bar kbd { font: inherit; font-size: 0.78rem; padding: 0.1rem 0.45rem; border-radius: 6px; background: var(--fill); color: var(--text-2); }
  @media (hover: none) { .search-bar kbd { display: none; } }
  .hero {
    display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1.6rem 1.7rem; border-radius: var(--r-xl);
    color: #fff; background: var(--accent); box-shadow: var(--shadow-1);
  }
  .hero:hover { background: var(--accent-hover); }
  .hero h2 { font-size: clamp(1.8rem, 4vw, 2.3rem); margin: 0.2rem 0 0.3rem; font-weight: 750; }
  .hero p { opacity: 0.88; }
  .hero-go { width: 58px; height: 58px; border-radius: 50%; background: rgba(255, 255, 255, 0.16); display: grid; place-items: center; flex: none; transition: transform 0.5s var(--spring); }
  .hero:hover .hero-go { transform: translateX(4px) scale(1.06); }

  .today-card { margin-top: 1rem; padding: 0; }
  .today { display: flex; align-items: center; gap: 1.1rem; padding: 1.1rem 1.3rem; }
  .ring-bg { fill: none; stroke: var(--fill); stroke-width: 8; }
  .ring-fg { fill: none; stroke: var(--good); stroke-width: 8; stroke-linecap: round; transition: stroke-dashoffset 1s var(--ease); }
  .ring-num { fill: var(--text); font-weight: 700; font-size: 18px; font-family: var(--display); }
  .today-text { display: grid; gap: 0.2rem; flex: 1; min-width: 0; }
  .review-btn { flex: none; gap: 0.4rem; white-space: nowrap; }
  @media (max-width: 520px) {
    .today { flex-wrap: wrap; }
    .review-btn { width: 100%; justify-content: center; }
  }

  /* The numbers: one row under the goal, split by hairlines. */
  .stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border-top: 0.5px solid var(--line); }
  .stat { display: flex; align-items: center; gap: 0.7rem; padding: 0.9rem 1.3rem; min-width: 0; }
  .stat + .stat { border-left: 0.5px solid var(--line); }
  .s-text { display: grid; line-height: 1.2; min-width: 0; }
  .stat b { font-family: var(--display); font-size: 1.3rem; font-weight: 700; letter-spacing: -0.02em; }

  .ways { margin-top: 1rem; }
  .ways .g-row { color: var(--text); }
  .ways .g-row > :global(svg) { color: var(--text-3); }
  .w-text { flex: 1; display: grid; gap: 0.1rem; min-width: 0; }

  @media (max-width: 760px) {
    .hero { padding: 1.3rem 1.3rem; }
    .stat { flex-direction: column; align-items: flex-start; gap: 0.45rem; padding: 0.8rem 0.9rem; }
    .stat b { font-size: 1.15rem; }
  }
</style>
