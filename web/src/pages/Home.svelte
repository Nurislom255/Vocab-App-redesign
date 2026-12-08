<!-- Home.svelte - one big "Play now", where you left off, three numbers, and the two ways in.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { quizFrom } from "../lib/quizPrefs.svelte.js";
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import { session, resource, greeting, plural } from "../lib/app.svelte.js";

  const d = resource("/api/dashboard");
  // Keep the sidebar (coins, streak) in step with the fresh numbers.
  $effect(() => { if (d.data) Object.assign(session.user, d.data.user); });
  const u = $derived(d.data ? d.data.user : session.user);
  const goal = $derived(Math.min(1, u.dailyGoal ? u.todayCount / u.dailyGoal : 0));
  const C = 2 * Math.PI * 30;
  const left = $derived(Math.max(0, u.dailyGoal - u.todayCount));
  quizFrom();   // a Quiz opened from Home returns to Play
</script>

<div class="page">
  <header class="page-head">
    <h1>{greeting()}, {u.name}</h1>
    <p class="muted">{u.todayCount ? "You've answered " + plural(u.todayCount, "word") + " today." : "Ready for a quick round?"}</p>
  </header>

  <a class="hero pressable" href="#/play/quiz/go/now">
    <div class="hero-text">
      <span class="hero-kicker"><Icon name="quiz" size={16} stroke={2.2} />Quiz</span>
      <h2>Play now</h2>
      <p>10 general words, no setup. Start right away.</p>
    </div>
    <span class="hero-go"><Icon name="arrow" size={26} stroke={2.2} /></span>
  </a>

  <section class="card today">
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
  </section>

  <section class="stats">
    {#each [["flame", u.streak, u.streak === 1 ? "day streak" : "day streak", "gold"], ["star", d.data ? d.data.totals.mastered : null, "mastered", "accent"], ["coin", u.coins, "coins", ""]] as [icon, value, label, tone], i}
      <div class="stat card" in:fly={{ y: 12, duration: 420, delay: 60 * i, easing: cubicOut }}>
        <span class="stat-icon {tone}"><Icon name={icon} size={20} /></span>
        {#if value === null}<span class="sk" style="height: 28px; width: 50px"></span>{:else}<b>{value}</b>{/if}
        <span class="muted small">{label}</span>
      </div>
    {/each}
  </section>

  <section class="ways">
    <a class="card pressable way" href="#/play">
      <span class="way-icon play"><Icon name="play" size={22} /></span>
      <h3>Play</h3>
      <p class="muted small">Quiz, Card challenge, Matching and Mnemonics.</p>
    </a>
    <a class="card pressable way" href="#/learn">
      <span class="way-icon learn"><Icon name="cap" size={22} /></span>
      <h3>Learn</h3>
      <p class="muted small">Your courses, lessons and practice.</p>
    </a>
  </section>
</div>

<style>
  .hero {
    display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1.6rem 1.7rem; border-radius: var(--r-xl);
    color: #fff; background: linear-gradient(135deg, #0a84ff 0%, #5e5ce6 100%); box-shadow: 0 14px 36px rgba(10, 132, 255, 0.3);
  }
  .hero:hover { box-shadow: 0 20px 44px rgba(10, 132, 255, 0.38); }
  .hero-kicker { display: inline-flex; align-items: center; gap: 0.3rem; font-size: 0.82rem; font-weight: 650; opacity: 0.9; text-transform: uppercase; letter-spacing: 0.05em; }
  .hero h2 { font-size: clamp(1.8rem, 4vw, 2.3rem); margin: 0.2rem 0 0.3rem; font-weight: 750; }
  .hero p { opacity: 0.88; }
  .hero-go { width: 58px; height: 58px; border-radius: 50%; background: rgba(255, 255, 255, 0.2); display: grid; place-items: center; flex: none; transition: transform 0.5s var(--spring); }
  .hero:hover .hero-go { transform: translateX(4px) scale(1.06); }

  .today { display: flex; align-items: center; gap: 1.1rem; margin-top: 1rem; }
  .ring-bg { fill: none; stroke: var(--fill); stroke-width: 8; }
  .ring-fg { fill: none; stroke: var(--good); stroke-width: 8; stroke-linecap: round; transition: stroke-dashoffset 1s var(--ease); }
  .ring-num { fill: var(--text); font-weight: 700; font-size: 18px; font-family: var(--display); }
  .today-text { display: grid; gap: 0.2rem; flex: 1; min-width: 0; }
  .review-btn { flex: none; gap: 0.4rem; white-space: nowrap; }
  @media (max-width: 520px) {
    .today { flex-wrap: wrap; }
    .review-btn { width: 100%; justify-content: center; }
  }

  .stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.8rem; margin-top: 1rem; }
  .stat { display: grid; gap: 0.15rem; padding: 1rem 1.1rem; }
  .stat b { font-family: var(--display); font-size: 1.6rem; font-weight: 700; letter-spacing: -0.02em; line-height: 1.2; }
  .stat-icon { width: 34px; height: 34px; border-radius: 10px; display: grid; place-items: center; background: var(--fill); margin-bottom: 0.4rem; }
  .stat-icon.gold { background: var(--gold-soft); color: var(--gold); }
  .stat-icon.accent { background: var(--accent-soft); color: var(--accent); }

  .ways { display: grid; grid-template-columns: 1fr 1fr; gap: 0.8rem; margin-top: 1rem; }
  .way { display: grid; gap: 0.3rem; color: var(--text); }
  .way-icon { width: 44px; height: 44px; border-radius: 13px; display: grid; place-items: center; margin-bottom: 0.5rem; color: #fff; }
  .way-icon.play { background: linear-gradient(140deg, #ff9f0a, #ff375f); }
  .way-icon.learn { background: linear-gradient(140deg, #30d158, #0a84ff); }

  @media (max-width: 760px) {
    .hero { padding: 1.3rem 1.3rem; }
    .stats { gap: 0.5rem; }
    .stat { padding: 0.85rem 0.8rem; }
    .stat b { font-size: 1.35rem; }
  }
</style>
