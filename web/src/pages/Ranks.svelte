<!-- Ranks.svelte - leaderboards: XP today, this week, all time, and longest streaks.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import RulesInfo from "../components/RulesInfo.svelte";
  import Avatar from "../components/Avatar.svelte";
  import NameTag from "../components/NameTag.svelte";
  import { session, resource, prefetch } from "../lib/app.svelte.js";

  const TABS = [["daily", "Today"], ["weekly", "This week"], ["total", "All time"], ["streak", "Streaks"]];
  let tab = $state("weekly");
  let board = $state(resource("/api/leaderboard?tab=weekly"));
  function pick(t) { tab = t; board = resource("/api/leaderboard?tab=" + t); }
  TABS.forEach(([t]) => prefetch("/api/leaderboard?tab=" + t));
  const unit = $derived(tab === "streak" ? "days" : "XP");
</script>

<div class="page narrow">
  <header class="page-head">
    <h1>Ranks <RulesInfo id="ranks" title="How Ranks work">
      <ul>
        <li><b>XP</b> comes from games, the Quiz and lessons. <b>Today</b> resets at midnight, <b>This week</b> every Monday (Tashkent time), and <b>All time</b> never.</li>
        <li><b>Streaks</b>: answer at least one question every day to keep yours going. Missing a day starts it again.</li>
        <li>Guests don't appear here. <a href="#/profile">Create an account</a> to be ranked.</li>
      </ul>
    </RulesInfo></h1>
    <p class="muted">{tab === "streak" ? "Longest active daily streaks." : "XP earned from games and learning."}</p>
  </header>
  <div class="segmented" role="tablist">
    {#each TABS as [t, label]}<button role="tab" aria-selected={tab === t} class:on={tab === t} onclick={() => pick(t)}>{label}</button>{/each}
  </div>

  {#if session.user.guest}
    <div class="card guest"><Icon name="user" size={20} /><p>Guests don't appear on the board. <a href="#/profile">Create an account</a> to get ranked.</p></div>
  {/if}

  <div class="card board">
    {#if board.loading && !board.data}
      {#each Array(6) as _}<div class="r"><div class="sk" style="height: 26px; flex: 1"></div></div>{/each}
    {:else if board.data && board.data.rows.length}
      {#key tab}
        {#each board.data.rows as r, i (r.rank + "@" + r.username)}
          <div class="r" class:me={r.me} in:fly={{ y: 8, duration: 320, delay: Math.min(i, 10) * 30, easing: cubicOut }}>
            <span class="rank" class:top={r.rank <= 3} data-rank={r.rank}>{r.rank}</span>
            <Avatar name={r.name} look={r.look} size={32} />
            <span class="who"><span class="name"><NameTag name={r.name} look={r.look} />{#if r.me}<small>(you)</small>{/if}</span><span class="handle">@{r.username}</span></span>
            <span class="val">{r.value}<small>{unit}</small></span>
          </div>
        {/each}
      {/key}
    {:else}
      <p class="empty muted">Nobody here yet. Play a round to take first place.</p>
    {/if}
  </div>
</div>

<style>
  /* Four equal tabs in one row that fills the width; they never wrap to a second line. */
  .segmented { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); width: 100%; max-width: 520px; margin-bottom: 1rem; }
  .segmented button { padding: 0.45rem 0.3rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  @media (max-width: 380px) { .segmented button { font-size: 0.8rem; padding: 0.45rem 0.1rem; } }
  .guest { display: flex; gap: 0.7rem; align-items: center; margin-bottom: 1rem; padding: 0.9rem 1.1rem; color: var(--text-2); }
  .board { padding: 0.4rem; }
  .r { display: flex; align-items: center; gap: 0.8rem; padding: 0.65rem 0.8rem; border-radius: 12px; }
  .r.me { background: var(--accent-soft); }
  .rank { width: 28px; text-align: center; font-weight: 650; color: var(--text-3); font-variant-numeric: tabular-nums; }
  /* The top three: flat medal tints (gold, silver, bronze). */
  .rank.top { width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; font-size: 0.85rem; }
  .rank[data-rank="1"] { background: color-mix(in srgb, var(--c-gold) 18%, transparent); color: var(--c-gold); }
  .rank[data-rank="2"] { background: var(--fill-2); color: var(--text); }
  .rank[data-rank="3"] { background: color-mix(in srgb, var(--c-orange) 16%, transparent); color: var(--c-orange); }
  /* Display names can repeat, so the unique @username sits under each one. */
  .who { flex: 1; min-width: 0; display: grid; line-height: 1.25; }
  .name, .handle { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .name { font-weight: 560; display: flex; align-items: center; gap: 0.3rem; min-width: 0; }
  .handle { font-size: 0.8rem; color: var(--text-2); }
  .name small { margin-left: 0.3em; color: var(--text-2); font-weight: 400; }
  .val { font-weight: 650; font-variant-numeric: tabular-nums; }
  .val small { margin-left: 0.3em; color: var(--text-2); font-weight: 400; }
  .empty { padding: 2rem; text-align: center; }
</style>
