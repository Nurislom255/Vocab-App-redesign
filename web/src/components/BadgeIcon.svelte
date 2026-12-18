<!-- BadgeIcon.svelte - a badge's round icon, in the look of its tier: 1 plain, 2 bronze (tinted disc, bronze ring),
     3 gold (solid gold disc, an outer ring set off by a see-through gap, a heavier icon). Used in the Store, on Profile and next to names.
     Colors come from --badge-* in app.css, with light and dark mode values.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import Icon from "../lib/Icon.svelte";

  // size: the disc's width in px; locked: not earned yet (faded, but still showing its tier).
  let { icon, tier = 1, size = 36, locked = false, title = null } = $props();
  const iconSize = $derived(Math.round(size * (tier === 3 ? 0.48 : 0.5)));
</script>

<span class="bi t{tier}" class:locked style="--s:{size}px" {title}>
  <Icon name={icon} size={iconSize} stroke={tier === 3 ? 2.4 : tier === 2 ? 2.1 : 2} />
</span>

<style>
  .bi { width: var(--s); height: var(--s); flex: none; border-radius: 50%; display: inline-grid; place-items: center;
    background: var(--fill); color: var(--text-3); }
  .t2 { color: var(--badge-bronze); background: color-mix(in srgb, var(--badge-bronze) 16%, transparent);
    box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--badge-bronze) 70%, transparent); }
  .t3 { color: var(--badge-gold-ink); background: var(--badge-gold);
    box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--badge-gold-ink) 22%, transparent);
    outline: max(1px, calc(var(--s) * 0.045)) solid var(--badge-gold); outline-offset: max(1px, calc(var(--s) * 0.06)); }
  .locked { opacity: 0.45; filter: saturate(0.7); }
</style>
