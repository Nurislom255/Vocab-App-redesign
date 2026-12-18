<!-- MultiSelect.svelte - a dropdown with checkboxes. Nothing ticked means "all".
     The list stays open while you tick; it closes on Done, a click outside, or Escape.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { tick } from "svelte";
  import { scale } from "svelte/transition";
  import { backOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";

  // items: [{ id, label, note?, over? }] (note: a short green text after the label; under: a small line below it). selected: ids (bindable). allLabel: shown when nothing is ticked. noun: "topics".
  let { items = [], selected = $bindable([]), allLabel = "All", noun = "items", onchange = () => {} } = $props();
  let open = $state(false);
  let query = $state("");
  let root, search = $state();

  const shown = $derived(query.trim()
    ? items.filter((i) => i.label.toLowerCase().includes(query.trim().toLowerCase()))
    : items);
  const summary = $derived.by(() => {
    const names = items.filter((i) => selected.includes(i.id)).map((i) => i.label);
    if (!names.length) return allLabel;
    if (names.length === 1) return names[0];
    return names.length + " " + noun + " · " + names.join(", ");
  });

  async function toggleOpen() {
    open = !open;
    query = "";
    if (open && items.length > 8) { await tick(); search?.focus(); }
  }
  function flip(id) {
    selected = selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id];
    onchange(selected);
  }
  function clear() { selected = []; onchange(selected); }

  function onDocDown(e) { if (open && root && !root.contains(e.target)) open = false; }
  function onDocKey(e) { if (open && e.key === "Escape") { e.stopPropagation(); open = false; } }
</script>

<svelte:document onpointerdown={onDocDown} onkeydown={onDocKey} />

<div class="ms" bind:this={root}>
  <button type="button" class="field trigger" class:open onclick={toggleOpen} aria-expanded={open}>
    <span class="sum" class:all={!selected.length}>{summary}</span>
    {#if selected.length}<span class="count">{selected.length}</span>{/if}
    <span class="chev"><Icon name="down" size={18} stroke={2.2} /></span>
  </button>

  {#if open}
    <div class="panel glass" in:scale={{ start: 0.96, duration: 220, easing: backOut, opacity: 0 }} out:scale={{ start: 0.96, duration: 140, opacity: 0 }}>
      {#if items.length > 8}
        <div class="search"><Icon name="search" size={16} /><input bind:this={search} bind:value={query} placeholder="Search {noun}" aria-label="Search {noun}" /></div>
      {/if}
      <div class="list" role="listbox" aria-multiselectable="true">
        <button type="button" class="opt" class:on={!selected.length} onclick={clear} role="option" aria-selected={!selected.length}>
          <span class="box">{#if !selected.length}<Icon name="check" size={13} stroke={3} />{/if}</span>{allLabel}
        </button>
        {#each shown as i (i.id)}
          {@const on = selected.includes(i.id)}
          <button type="button" class="opt" class:on onclick={() => flip(i.id)} role="option" aria-selected={on}>
            <span class="box">{#if on}<span in:scale={{ duration: 250, easing: backOut }}><Icon name="check" size={13} stroke={3} /></span>{/if}</span>
            <span class="lbl">{i.label}{#if i.under}<span class="when">{i.under}</span>{/if}</span>{#if i.note}<span class="note">{i.note}</span>{/if}
          </button>
        {:else}
          <p class="none">No {noun} match “{query}”.</p>
        {/each}
      </div>
      <div class="foot">
        <span class="muted small">{selected.length ? selected.length + " picked" : "Nothing picked means all " + noun}</span>
        <button type="button" class="btn primary small" onclick={() => (open = false)}>Done</button>
      </div>
    </div>
  {/if}
</div>

<style>
  .ms { position: relative; min-width: 0; }   /* a grid/flex child: don't grow to the full summary text */
  .trigger { min-width: 0; display: flex; align-items: center; gap: 0.5rem; text-align: left; cursor: pointer; color: var(--text); }
  .sum { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 530; }
  .sum.all { color: var(--text-2); font-weight: 450; }
  .count { background: var(--accent); color: #fff; font-size: 0.75rem; font-weight: 700; border-radius: 999px; min-width: 22px; height: 22px; display: grid; place-items: center; padding: 0 0.4rem; }
  .chev { color: var(--text-2); display: grid; transition: transform 0.3s var(--spring); }
  .trigger.open .chev { transform: rotate(180deg); }
  .panel {
    position: absolute; left: 0; right: 0; top: calc(100% + 6px); z-index: 40; transform-origin: top center;
    border-radius: 18px; padding: 0.4rem;
  }
  .search { display: flex; align-items: center; gap: 0.5rem; padding: 0.45rem 0.6rem; margin-bottom: 0.3rem; border-radius: 10px; background: var(--fill); color: var(--text-2); }
  .search input { flex: 1; border: 0; background: none; outline: none; color: var(--text); font: inherit; font-size: 0.93rem; }
  .list { max-height: 280px; overflow-y: auto; display: grid; gap: 1px; overscroll-behavior: contain; }
  .opt { display: flex; align-items: center; gap: 0.65rem; width: 100%; border: 0; background: none; color: var(--text); padding: 0.55rem 0.6rem; border-radius: 10px; font-size: 0.94rem; text-align: left; transition: background 0.15s; }
  .opt:hover { background: var(--fill); }
  .box { width: 20px; height: 20px; border-radius: 6px; flex: none; display: grid; place-items: center; box-shadow: inset 0 0 0 1.5px var(--fill-2); transition: background 0.2s, box-shadow 0.2s; }
  .opt.on .box { background: var(--accent); color: #fff; box-shadow: none; }
  .lbl { flex: 1; min-width: 0; }
  .note { flex: none; font-size: 0.8rem; font-weight: 600; color: var(--good-ink); font-variant-numeric: tabular-nums; }
  .none { padding: 0.6rem; color: var(--text-2); font-size: 0.9rem; }
  .foot { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; padding: 0.5rem 0.4rem 0.2rem; margin-top: 0.3rem; border-top: 0.5px solid var(--line); }
</style>
