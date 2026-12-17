<!-- Avatar.svelte - a player's picture (REDESIGN 3.16c): the initial or an icon on their color, with their frame.
     look comes from the server (server/looks.js lookOf); without one it falls back to a plain gray initial.
     fill: take the size of the parent (game seats size their avatars themselves); the frame is then a thin fixed ring.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import Icon from "../lib/Icon.svelte";

  let { name = "?", look = null, size = 32, fill = false } = $props();
  const initial = $derived((name || "?").trim()[0]?.toUpperCase() || "?");
</script>

<span class="av" class:plain={!look} class:fill data-frame={look?.frame || null}
  style="--size: {size}px; --bg: {look?.color || 'var(--fill-2)'}" aria-hidden="true">
  {#if look?.icon}<Icon name={look.icon} size={Math.round(size * 0.52)} />{:else}<span class="ini">{initial}</span>{/if}
</span>

<style>
  .av {
    width: var(--size); height: var(--size); flex: none; border-radius: 50%; display: inline-grid; place-items: center;
    background: var(--bg); color: #fff; font-weight: 650; font-size: calc(var(--size) * 0.42); line-height: 1;
    position: relative;
  }
  .av.plain { color: var(--text); }
  .av.fill { width: 100%; height: 100%; font-size: inherit; }
  .av.fill :global(svg) { width: 55%; height: 55%; }
  .av.fill[data-frame]::after { inset: -3px; border-width: 2px !important; box-shadow: none !important; }
  .ini { transform: translateY(0.02em); }
  /* Frames: a ring just outside the circle, so the picture itself keeps its size. */
  .av[data-frame]::after { content: ""; position: absolute; inset: calc(var(--size) * -0.09); border-radius: 50%; pointer-events: none; }
  .av[data-frame="silver"]::after { border: max(2px, calc(var(--size) * 0.05)) solid #b8c0cc; }
  .av[data-frame="gold"]::after { border: max(2px, calc(var(--size) * 0.06)) solid #d9a520; }
  .av[data-frame="dashed"]::after { border: max(2px, calc(var(--size) * 0.05)) dashed var(--bg); }
  .av[data-frame="double"]::after {
    border: max(1.5px, calc(var(--size) * 0.035)) solid #d9a520;
    box-shadow: 0 0 0 max(1.5px, calc(var(--size) * 0.035)) var(--surface), 0 0 0 max(3px, calc(var(--size) * 0.07)) #d9a520;
  }
</style>
