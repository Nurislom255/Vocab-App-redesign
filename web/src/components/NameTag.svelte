<!-- NameTag.svelte - a player's name in their name color, with their level and (optionally) the badges they show.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import Icon from "../lib/Icon.svelte";

  let { name = "", look = null, badges = true, level = true } = $props();
</script>

<span class="tag">
  <span class="nm" style={look?.name ? "color:" + look.name : ""}>{name}</span>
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
  .lv {
    flex: none; font-size: 0.68rem; font-weight: 700; line-height: 1; padding: 0.18rem 0.32rem; border-radius: 6px;
    color: var(--text-2); background: var(--fill); font-variant-numeric: tabular-nums;
  }
  .bd { display: inline-flex; gap: 0.15rem; color: var(--text-3); flex: none; }
  .b { display: inline-grid; place-items: center; }
</style>
