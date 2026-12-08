<!-- SaveButton.svelte - a split button for saving a word.
     The main part saves to the default folder (the one picked most recently) in one click.
     The arrow opens "Save to": every folder with a tick where the word already is, and a way to make a new folder.
     Picking a folder there makes it the new default, like a tool remembering its last setting.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { onMount, tick } from "svelte";
  import { scale, slide } from "svelte/transition";
  import { backOut, cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import { api } from "../lib/app.svelte.js";
  import { saved, loadFolders, saveWord, newFolder } from "../lib/saved.svelte.js";

  // word: the word's id. savedIn: ids of the folders already holding it, when the caller knows them.
  // floating: draw the menu over everything (fixed to the window), for places that clip, like the search dialog.
  let { word, savedIn = null, up = true, floating = false } = $props();
  let menuEl = $state(), pos = $state("");
  let inFolders = $state(savedIn ? [...savedIn] : []);
  let open = $state(false);
  let creating = $state(false);
  let newName = $state("");
  let busy = $state(false);
  let popped = $state(0);          // bumps to replay the bookmark animation
  let root, input = $state();

  const inDefault = $derived(saved.defaultId != null && inFolders.includes(saved.defaultId));

  onMount(async () => {
    loadFolders();
    if (!savedIn) {
      try { inFolders = (await api("/api/saved/word?id=" + encodeURIComponent(word))).saved; } catch { /* keep empty */ }
    }
  });

  async function run(fn) {
    if (busy) return;
    busy = true;
    const r = await fn();
    if (r) inFolders = r;
    busy = false;
  }

  function quickSave() {
    run(async () => {
      const r = await saveWord(word, saved.defaultId, !inDefault);
      if (r && r.includes(saved.defaultId)) popped++;
      return r;
    });
  }

  function toggle(f) {
    const on = !inFolders.includes(f.id);
    run(async () => {
      const r = await saveWord(word, f.id, on);
      if (r && on) popped++;
      return r;
    });
  }

  async function startCreate() {
    creating = true; newName = "";
    await tick();
    input?.focus();
  }

  function create(e) {
    e.preventDefault();
    const name = newName.trim();
    if (!name) return;
    run(async () => {
      const id = await newFolder(name);
      if (!id) return null;
      creating = false;
      popped++;
      return saveWord(word, id, true);
    });
  }

  function onDocDown(e) { if (open && root && !root.contains(e.target) && !menuEl?.contains(e.target)) { open = false; creating = false; } }

  // Floating menu: right-aligned under the button (above it when there's no room below), kept on screen.
  function place() {
    const r = root.getBoundingClientRect(), w = Math.min(300, innerWidth - 16);
    const left = Math.max(8, Math.min(r.right - w, innerWidth - w - 8));
    const below = innerHeight - r.bottom > 320;
    pos = `left: ${left}px; width: ${w}px; ` + (below ? `top: ${r.bottom + 8}px;` : `bottom: ${innerHeight - r.top + 8}px;`);
  }
  // Keep a floating menu attached to its button when something scrolls or the window resizes.
  $effect(() => {
    if (!floating || !open) return;
    const follow = () => place();
    addEventListener("scroll", follow, true);
    addEventListener("resize", follow);
    return () => { removeEventListener("scroll", follow, true); removeEventListener("resize", follow); };
  });
  function toggleMenu() { open = !open; creating = false; if (open && floating) place(); }
  function portal(node) {
    if (!floating) return;
    document.body.appendChild(node);
    return { destroy: () => node.remove() };
  }
  function onDocKey(e) {
    if (!open || e.key !== "Escape") return;
    e.stopPropagation();
    if (creating) creating = false; else open = false;
  }
</script>

<svelte:document onpointerdown={onDocDown} onkeydown={onDocKey} />

<div class="save" bind:this={root}>
  <div class="split" class:on={inDefault}>
    <button class="main" onclick={quickSave} disabled={busy}
      title={inDefault ? "Remove from " + saved.defaultName : "Save to " + saved.defaultName}>
      {#key popped}<span class="bm" class:pop={popped > 0}><Icon name={inDefault ? "bookmark-fill" : "bookmark"} size={17} /></span>{/key}
      <span class="lbl">{inDefault ? "Saved" : "Save"}</span>
    </button>
    <span class="sep"></span>
    <button class="arrow" class:open onclick={toggleMenu} aria-label="Choose a folder" aria-expanded={open}>
      <Icon name="down" size={16} stroke={2.2} />
    </button>
  </div>

  {#if open}
    <div class="menu glass" class:up={up && !floating} class:floating style={floating ? pos : null} bind:this={menuEl} use:portal role="dialog" aria-label="Save to a folder"
      in:scale={{ start: 0.92, duration: 260, easing: backOut, opacity: 0 }} out:scale={{ start: 0.92, duration: 140, opacity: 0 }}>
      <p class="m-title">Save to</p>
      <div class="m-list">
        {#if !saved.folders}
          <div class="sk" style="height: 38px"></div><div class="sk" style="height: 38px"></div>
        {:else if !saved.folders.length}
          <p class="empty">No folders yet. Make one below, or press Save and we'll make “Saved words” for you.</p>
        {:else}
          {#each saved.folders as f (f.id)}
            {@const has = inFolders.includes(f.id)}
            <button class="m-item" class:has onclick={() => toggle(f)} disabled={busy}>
              <span class="tick">{#if has}<span in:scale={{ duration: 300, easing: backOut }}><Icon name="check" size={14} stroke={3} /></span>{/if}</span>
              <span class="f-name">{f.name}</span>
              {#if f.id === saved.defaultId}<span class="def-tag">Default</span>{/if}
              <span class="f-count">{f.count}</span>
            </button>
          {/each}
        {/if}
      </div>
      {#if creating}
        <form class="new" onsubmit={create} transition:slide={{ duration: 220, easing: cubicOut }}>
          <input class="field" bind:this={input} bind:value={newName} maxlength="40" placeholder="Folder name" aria-label="New folder name" />
          <button class="btn primary small" type="submit" disabled={!newName.trim() || busy}>Create</button>
        </form>
      {:else}
        <button class="m-item add" onclick={startCreate}><span class="tick plus"><Icon name="plus" size={15} stroke={2.2} /></span>New folder</button>
      {/if}
      <div class="m-foot">
        <p><b>Save</b> puts words in <b>“{saved.defaultName}”</b>. When you pick another folder here, it becomes the new default.</p>
      </div>
    </div>
  {/if}
</div>

<style>
  .save { position: relative; display: inline-block; }
  .split {
    display: inline-flex; align-items: stretch; border-radius: 999px; background: var(--fill); overflow: hidden;
    transition: background 0.25s var(--ease), color 0.25s;
  }
  .split.on { background: var(--accent-soft); color: var(--accent); }
  .split button { border: 0; background: none; color: inherit; display: inline-flex; align-items: center; transition: background 0.2s; }
  .split button:hover:enabled { background: var(--fill); }
  .main { gap: 0.45rem; padding: 0.6rem 0.85rem 0.6rem 1rem; font-weight: 600; font-size: 0.92rem; }
  .main:active:enabled { transform: scale(0.96); }
  .arrow { padding: 0 0.7rem 0 0.55rem; }
  .arrow :global(svg) { transition: transform 0.3s var(--spring); }
  .arrow.open :global(svg) { transform: rotate(180deg); }
  .sep { width: 1px; margin: 0.5rem 0; background: currentColor; opacity: 0.18; }
  .bm { display: inline-grid; }
  .bm.pop { animation: pop 0.5s var(--spring); }
  @keyframes pop { 0% { transform: scale(0.6); } 50% { transform: scale(1.3) rotate(-8deg); } 100% { transform: scale(1); } }

  .menu {
    position: absolute; left: 0; z-index: 30; width: min(300px, calc(100vw - 2rem)); padding: 0.5rem;
    border-radius: 20px;
    top: calc(100% + 8px); transform-origin: top left; text-align: left;
  }
  /* Floating over a dialog: solid, so the text underneath doesn't show through. */
  .menu.floating {
    position: fixed; z-index: 120; transform-origin: top right;
    background: color-mix(in srgb, var(--surface-2) 100%, transparent); -webkit-backdrop-filter: none; backdrop-filter: none;
    box-shadow: 0 0 0 0.5px var(--line-2), 0 18px 50px rgba(0, 0, 0, 0.35), 0 3px 10px rgba(0, 0, 0, 0.18);
  }
  :global([data-theme="dark"]) .menu.floating { background: #2c2c2e; }
  .menu.up { top: auto; bottom: calc(100% + 8px); transform-origin: bottom left; }
  .m-title { font-size: 0.75rem; font-weight: 650; color: var(--text-2); text-transform: uppercase; letter-spacing: 0.04em; padding: 0.35rem 0.6rem 0.4rem; }
  .m-list { display: grid; gap: 2px; max-height: 220px; overflow-y: auto; }
  .m-list .sk { margin: 2px 0; border-radius: 10px; }
  .m-item {
    display: flex; align-items: center; gap: 0.6rem; width: 100%; border: 0; background: none; color: var(--text);
    padding: 0.55rem 0.6rem; border-radius: 10px; font-size: 0.93rem; text-align: left; transition: background 0.15s;
  }
  .m-item:hover:enabled { background: var(--fill); }
  .tick { width: 20px; height: 20px; border-radius: 6px; flex: none; display: grid; place-items: center; box-shadow: inset 0 0 0 1.5px var(--fill-2); transition: background 0.2s, box-shadow 0.2s; }
  .m-item.has .tick { background: var(--accent); color: #fff; box-shadow: none; }
  .tick.plus { box-shadow: none; color: var(--accent); }
  .add { color: var(--accent); font-weight: 560; margin-top: 2px; }
  .f-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .def-tag { font-size: 0.68rem; font-weight: 650; color: var(--accent); background: var(--accent-soft); border-radius: 999px; padding: 0.1rem 0.45rem; }
  .f-count { color: var(--text-3); font-size: 0.82rem; font-variant-numeric: tabular-nums; }
  .empty { color: var(--text-2); font-size: 0.85rem; padding: 0.3rem 0.6rem 0.5rem; }
  .new { display: flex; gap: 0.4rem; padding: 0.35rem 0.2rem 0.2rem; }
  .new .field { padding: 0.5rem 0.75rem; font-size: 0.92rem; border-radius: 10px; }
  .m-foot { margin-top: 0.4rem; padding: 0.6rem 0.6rem 0.3rem; border-top: 0.5px solid var(--line); font-size: 0.78rem; color: var(--text-2); line-height: 1.4; display: grid; gap: 0.35rem; }
  .m-foot b { color: var(--text); font-weight: 600; }
</style>
