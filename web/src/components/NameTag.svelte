<!-- NameTag.svelte - a player's name in their name color and name effect (fire, gamer tag or glitch), with their
     level and (optionally) the badges they show.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import Icon from "../lib/Icon.svelte";

  let { name = "", look = null, badges = true, level = true } = $props();
  // The gamer tag and fire need a bright fill; without a name color they get their own.
  const fill = $derived(look?.name || (look?.nfx === "gamer" ? "#5be33b" : look?.nfx === "fire" ? "#ffd27a" : null));
</script>

<span class="tag">
  <span class="nm" data-fx={look?.nfx || null} data-text={name} style={fill ? "color:" + fill : ""}>{name}</span>
  {#if level && look?.level}<span class="lv" title="Level {look.level}">{look.level}</span>{/if}
  {#if badges && look?.badges?.length}
    <span class="bd">
      {#each look.badges as b (b.id)}<span class="b" title={b.label}><Icon name={b.icon} size={13} stroke={2.2} /></span>{/each}
    </span>
  {/if}
</span>

<style>
  .tag { display: inline-flex; align-items: center; gap: 0.35rem; min-width: 0; max-width: 100%; }
  .nm { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .nm[data-fx] { overflow: visible; position: relative; isolation: isolate; }

  /* Fire: two layers of flame tongues rise and flicker behind the name. */
  .nm[data-fx="fire"] { padding: 0 0.2em; text-shadow: 0 0 2px #7a1e00, 0 0 6px #ff6a00; }
  .nm[data-fx="fire"]::before, .nm[data-fx="fire"]::after {
    content: ""; position: absolute; left: -0.1em; right: -0.1em; bottom: -0.1em; height: 2.7em; z-index: -1;
    transform-origin: 50% 100%; pointer-events: none; filter: blur(1.5px);
  }
  .nm[data-fx="fire"]::before {
    background:
      radial-gradient(20% 85% at 8% 100%, #ff3d00 0 50%, transparent 80%),
      radial-gradient(19% 115% at 27% 100%, #ff8a00 0 50%, transparent 80%),
      radial-gradient(20% 95% at 45% 100%, #ff4d00 0 50%, transparent 80%),
      radial-gradient(19% 125% at 63% 100%, #ff9e00 0 50%, transparent 80%),
      radial-gradient(20% 90% at 80% 100%, #ff3d00 0 50%, transparent 80%),
      radial-gradient(19% 105% at 95% 100%, #ff7a00 0 50%, transparent 80%);
    animation: flame-a 0.45s ease-in-out infinite alternate;
  }
  .nm[data-fx="fire"]::after {
    background:
      radial-gradient(14% 60% at 18% 100%, #ffd54a 0 45%, transparent 80%),
      radial-gradient(14% 80% at 50% 100%, #ffe27a 0 45%, transparent 80%),
      radial-gradient(14% 65% at 82% 100%, #ffd54a 0 45%, transparent 80%);
    animation: flame-b 0.6s ease-in-out infinite alternate;
  }
  @keyframes flame-a {
    0% { transform: scaleY(0.82) skewX(-4deg); opacity: 0.85; }
    100% { transform: scaleY(1.08) skewX(4deg); opacity: 1; }
  }
  @keyframes flame-b {
    0% { transform: scaleY(1.05) translateX(1px); opacity: 0.9; }
    100% { transform: scaleY(0.8) translateX(-1px); opacity: 0.7; }
  }

  /* Gamer tag: heavy italic capitals, a thick dark outline and motion streaks behind. */
  .nm[data-fx="gamer"] {
    display: inline-block; font-weight: 900; font-style: italic; text-transform: uppercase; letter-spacing: 0.02em;
    transform: skewX(-6deg); -webkit-text-stroke: 0.1em #111; paint-order: stroke fill; padding: 0 0.15em 0 0.4em;
    text-shadow: -0.18em 0 0 color-mix(in srgb, currentColor 45%, transparent), -0.36em 0 0 color-mix(in srgb, currentColor 20%, transparent);
  }

  /* Glitch: red and cyan copies jump out of place now and then. */
  .nm[data-fx="glitch"]::before, .nm[data-fx="glitch"]::after {
    content: attr(data-text); position: absolute; inset: 0; pointer-events: none; opacity: 0;
  }
  .nm[data-fx="glitch"]::before { color: #ff2d55; animation: glitch-a 2.6s steps(1) infinite; }
  .nm[data-fx="glitch"]::after { color: #00e5ff; animation: glitch-b 2.6s steps(1) infinite; }
  .nm[data-fx="glitch"] { animation: glitch-shake 2.6s steps(1) infinite; }
  @keyframes glitch-a {
    0%, 76%, 100% { opacity: 0; transform: none; clip-path: none; }
    78% { opacity: 0.9; transform: translate(-2px, -1px); clip-path: inset(0 0 55% 0); }
    82% { opacity: 0.9; transform: translate(2px, 1px); clip-path: inset(45% 0 0 0); }
    86% { opacity: 0.8; transform: translate(-1px, 0); clip-path: inset(20% 0 40% 0); }
    90% { opacity: 0; }
  }
  @keyframes glitch-b {
    0%, 77%, 100% { opacity: 0; transform: none; clip-path: none; }
    79% { opacity: 0.9; transform: translate(2px, 1px); clip-path: inset(50% 0 0 0); }
    83% { opacity: 0.9; transform: translate(-2px, 0); clip-path: inset(0 0 60% 0); }
    88% { opacity: 0; }
  }
  @keyframes glitch-shake { 0%, 77%, 100% { transform: none; } 79% { transform: translateX(1px); } 83% { transform: translateX(-1px); } 87% { transform: none; } }
  @media (prefers-reduced-motion: reduce) {
    .nm[data-fx]::before, .nm[data-fx]::after, .nm[data-fx="glitch"] { animation: none; }
  }
  .lv {
    flex: none; font-size: 0.68rem; font-weight: 700; line-height: 1; padding: 0.18rem 0.32rem; border-radius: 6px;
    color: var(--text-2); background: var(--fill); font-variant-numeric: tabular-nums;
  }
  .bd { display: inline-flex; gap: 0.15rem; color: var(--text-3); flex: none; }
  .b { display: inline-grid; place-items: center; }
</style>
