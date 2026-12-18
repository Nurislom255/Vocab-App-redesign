<!-- NameTag.svelte - a player's name in their name color and name effect (fire, gamer tag or glitch), with their
     level and (optionally) the badges they show.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import BadgeIcon from "./BadgeIcon.svelte";

  let { name = "", look = null, badges = true, level = true } = $props();
  // The gamer tag needs a bright fill; without a name color it gets its own (fire's is in the CSS, per theme).
  const fill = $derived(look?.name || (look?.nfx === "gamer" ? "#5be33b" : null));
</script>

<span class="tag">
  <span class="nm" data-fx={look?.nfx || null} data-text={name} style={fill ? "color:" + fill : ""}>{name}</span>
  {#if level && look?.level}<span class="lv" title="Level {look.level}">{look.level}</span>{/if}
  {#if badges && look?.badges?.length}
    <span class="bd">
      {#each look.badges as b (b.id)}<BadgeIcon icon={b.icon} tier={b.tier} size={18} title={b.label} />{/each}
    </span>
  {/if}
</span>

<style>
  .tag { display: inline-flex; align-items: center; gap: 0.35rem; min-width: 0; max-width: 100%; }
  .nm { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .nm[data-fx] { overflow: visible; position: relative; isolation: isolate; }

  /* Fire: flames rise from each letter's own shape (stacked glows, yellow to red, going up) and flicker. */
  .nm[data-fx="fire"] {
    padding-top: 0.5em; margin-top: -0.5em;
    text-shadow: 0 0 0.12em #fff3c4, 0 -0.08em 0.16em #ffd23a, 0.03em -0.18em 0.22em #ffa51f,
      -0.04em -0.3em 0.3em #ff6a00, 0.04em -0.45em 0.4em #e8300a, 0 -0.6em 0.5em rgba(170, 20, 0, 0.6);
    animation: flicker 0.9s steps(1) infinite;
  }
  /* Without a name color: pale gold letters on dark, ember red on light (pale ones vanish there). */
  .nm[data-fx="fire"]:not([style*="color"]) { color: #fff1c9; }
  :global(:root:not([data-theme="dark"])) .nm[data-fx="fire"]:not([style*="color"]) { color: #a42400; }
  /* On light backgrounds: no white core, flames start higher, so the letters stay sharp. */
  :global(:root:not([data-theme="dark"])) .nm[data-fx="fire"] { animation-name: flicker-light; }
  @keyframes flicker-light {
    0% { text-shadow: 0 -0.14em 0.12em #ffc21a, 0.03em -0.26em 0.2em #ff8a00, -0.03em -0.4em 0.3em #f04a0a; }
    25% { text-shadow: 0.02em -0.16em 0.11em #ffc21a, -0.03em -0.3em 0.18em #ff8a00, 0.04em -0.46em 0.28em #f04a0a; }
    50% { text-shadow: -0.02em -0.13em 0.13em #ffc21a, 0.02em -0.24em 0.21em #ff8a00, -0.02em -0.37em 0.31em #f04a0a; }
    75% { text-shadow: 0.01em -0.15em 0.11em #ffc21a, 0.04em -0.28em 0.19em #ff8a00, -0.04em -0.44em 0.29em #f04a0a; }
  }
  @keyframes flicker {
    0% { text-shadow: 0 0 0.12em #fff3c4, 0 -0.08em 0.16em #ffd23a, 0.03em -0.18em 0.22em #ffa51f,
      -0.04em -0.3em 0.3em #ff6a00, 0.04em -0.45em 0.4em #e8300a, 0 -0.6em 0.5em rgba(170, 20, 0, 0.6); }
    25% { text-shadow: 0 0 0.12em #fff3c4, 0.02em -0.1em 0.15em #ffd23a, -0.03em -0.22em 0.2em #ffa51f,
      0.04em -0.34em 0.28em #ff6a00, -0.05em -0.5em 0.38em #e8300a, 0.02em -0.66em 0.48em rgba(170, 20, 0, 0.55); }
    50% { text-shadow: 0 0 0.12em #fff3c4, -0.02em -0.07em 0.17em #ffd23a, 0.02em -0.16em 0.24em #ffa51f,
      -0.02em -0.27em 0.32em #ff6a00, 0.03em -0.4em 0.42em #e8300a, -0.02em -0.55em 0.52em rgba(170, 20, 0, 0.6); }
    75% { text-shadow: 0 0 0.12em #fff3c4, 0.01em -0.11em 0.15em #ffd23a, 0.04em -0.2em 0.21em #ffa51f,
      -0.05em -0.33em 0.29em #ff6a00, 0.02em -0.48em 0.4em #e8300a, 0 -0.64em 0.5em rgba(170, 20, 0, 0.55); }
  }

  /* Gamer tag: heavy italic capitals, a thick dark outline and motion streaks behind. */
  .nm[data-fx="gamer"] {
    display: inline-block; font-weight: 900; font-style: italic; text-transform: uppercase; letter-spacing: 0.02em;
    transform: skewX(-6deg); -webkit-text-stroke: 0.1em #111; paint-order: stroke fill; padding: 0 0.15em 0 0.4em;
    text-shadow: -0.18em 0 0 color-mix(in srgb, currentColor 45%, transparent), -0.36em 0 0 color-mix(in srgb, currentColor 20%, transparent);
  }

  /* Glitch: red and cyan copies jump out of place about once a second, at uneven gaps (a short burst, then a long one). */
  .nm[data-fx="glitch"]::before, .nm[data-fx="glitch"]::after {
    content: attr(data-text); position: absolute; inset: 0; pointer-events: none; opacity: 0;
  }
  .nm[data-fx="glitch"]::before { color: #ff2d55; animation: glitch-a 2.2s steps(1) infinite; }
  .nm[data-fx="glitch"]::after { color: #00e5ff; animation: glitch-b 2.2s steps(1) infinite; }
  .nm[data-fx="glitch"] { animation: glitch-shake 2.2s steps(1) infinite; }
  @keyframes glitch-a {
    0%, 30%, 40%, 70%, 92%, 100% { opacity: 0; transform: none; clip-path: none; }
    32% { opacity: 0.9; transform: translate(2px, 0); clip-path: inset(30% 0 35% 0); }
    36% { opacity: 0.8; transform: translate(-1px, 1px); clip-path: inset(0 0 60% 0); }
    72% { opacity: 0.9; transform: translate(-2px, -1px); clip-path: inset(0 0 55% 0); }
    77% { opacity: 0.9; transform: translate(2px, 1px); clip-path: inset(45% 0 0 0); }
    82% { opacity: 0.8; transform: translate(-1px, 0); clip-path: inset(20% 0 40% 0); }
    87% { opacity: 0.9; transform: translate(1px, -1px); clip-path: inset(60% 0 0 0); }
  }
  @keyframes glitch-b {
    0%, 31%, 39%, 71%, 90%, 100% { opacity: 0; transform: none; clip-path: none; }
    33% { opacity: 0.9; transform: translate(-2px, 1px); clip-path: inset(0 0 50% 0); }
    73% { opacity: 0.9; transform: translate(2px, 1px); clip-path: inset(50% 0 0 0); }
    79% { opacity: 0.9; transform: translate(-2px, 0); clip-path: inset(0 0 60% 0); }
    85% { opacity: 0.8; transform: translate(1px, 0); clip-path: inset(35% 0 25% 0); }
  }
  @keyframes glitch-shake {
    0%, 31%, 37%, 71%, 89%, 100% { transform: none; }
    33% { transform: translateX(-1px); } 73% { transform: translateX(1px); } 78% { transform: translateX(-1px); } 84% { transform: translateX(1px); }
  }
  @media (prefers-reduced-motion: reduce) {
    .nm[data-fx]::before, .nm[data-fx]::after, .nm[data-fx="glitch"], .nm[data-fx="fire"] { animation: none; }
  }
  .lv {
    flex: none; font-size: 0.68rem; font-weight: 700; line-height: 1; padding: 0.18rem 0.32rem; border-radius: 6px;
    color: var(--text-2); background: var(--fill); font-variant-numeric: tabular-nums;
  }
  .bd { display: inline-flex; align-items: center; gap: 0.3rem; flex: none; padding: 2px; }
</style>
