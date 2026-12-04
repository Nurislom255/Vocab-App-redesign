<!-- Saved.svelte - saved words. #/saved lists your folders (make, rename, delete);
     #/saved/<id> shows the words in one folder, each with its meaning and example.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { tick } from "svelte";
  import { fly, slide, scale } from "svelte/transition";
  import { flip } from "svelte/animate";
  import { cubicOut, backOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import { resource, toast } from "../lib/app.svelte.js";
  import { saved, loadFolders, newFolder, renameFolder, deleteFolder, saveWord } from "../lib/saved.svelte.js";

  let { args = [] } = $props();
  const folderId = $derived(args[0] ? Number(args[0]) : null);

  // Folder list
  loadFolders(true);
  let creating = $state(false), newName = $state("");
  let editing = $state(null), editName = $state("");
  let confirming = $state(null);
  let menuFor = $state(null);
  let input = $state();

  async function startCreate() { creating = true; newName = ""; await tick(); input?.focus(); }
  async function create(e) {
    e.preventDefault();
    if (!newName.trim()) return;
    if (await newFolder(newName.trim())) { creating = false; toast("Folder created. Save now puts words there."); }
  }
  async function startRename(f) { menuFor = null; editing = f.id; editName = f.name; await tick(); input?.focus(); input?.select(); }
  async function rename(e) {
    e.preventDefault();
    if (await renameFolder(editing, editName.trim())) { editing = null; if (folder) folder = resource("/api/saved/folder?id=" + folderId); }
  }
  async function remove(f) {
    if (await deleteFolder(f.id)) { confirming = null; toast("Deleted " + f.name); if (folderId === f.id) location.hash = "#/saved"; }
  }

  // One folder
  let folder = $state(null);
  $effect(() => { folder = folderId ? resource("/api/saved/folder?id=" + folderId) : null; });
  let gone = $state([]);
  const words = $derived(folder?.data ? folder.data.words.filter((w) => !gone.includes(w.uuid)) : []);
  async function unsave(w) {
    gone = [...gone, w.uuid];
    const r = await saveWord(w.uuid, folderId, false);
    if (!r) gone = gone.filter((u) => u !== w.uuid);
  }
  const levelTone = (lv) => !lv ? "" : lv[0] === "A" ? "good" : lv[0] === "B" ? "accent" : "gold";
  const countOf = (id) => saved.folders?.find((f) => f.id === id)?.count ?? 0;

  function onDocDown(e) { if (menuFor && !e.target.closest?.(".row-menu")) menuFor = null; }
</script>

<svelte:document onpointerdown={onDocDown} />

<div class="page narrow">
  {#if !folderId}
    <a class="back" href="#/learn"><Icon name="back" size={20} />Learn</a>
    <header class="page-head head-row">
      <div>
        <h1>Saved words</h1>
        <p class="muted">The Save button puts words in <b class="ink">{saved.defaultName}</b>, the folder you picked last.</p>
      </div>
      <button class="btn" onclick={startCreate}><Icon name="plus" size={17} stroke={2.2} />New folder</button>
    </header>

    {#if creating}
      <form class="card new" onsubmit={create} transition:slide={{ duration: 250, easing: cubicOut }}>
        <span class="f-icon"><Icon name="folder" size={19} /></span>
        <input class="field" bind:this={input} bind:value={newName} maxlength="40" placeholder="Folder name" aria-label="Folder name"
          onkeydown={(e) => e.key === "Escape" && (creating = false)} />
        <button class="btn primary small" type="submit" disabled={!newName.trim()}>Create</button>
        <button class="btn small" type="button" onclick={() => (creating = false)}>Cancel</button>
      </form>
    {/if}

    <div class="card list">
      {#if !saved.folders}
        {#each Array(3) as _}<div class="item"><div class="sk" style="height: 40px; flex: 1"></div></div>{/each}
      {:else if !saved.folders.length}
        <div class="empty">
          <span class="e-icon"><Icon name="bookmark" size={26} /></span>
          <b>No saved words yet</b>
          <p class="muted small">When a word catches your eye in a game, press Save under the answer. It lands here.</p>
        </div>
      {:else}
        {#each saved.folders as f, i (f.id)}
          <div class="item" animate:flip={{ duration: 300 }} in:fly={{ y: 10, duration: 350, delay: i * 30, easing: cubicOut }} out:slide={{ duration: 220 }}>
            {#if editing === f.id}
              <form class="rename" onsubmit={rename}>
                <span class="f-icon"><Icon name="folder" size={19} /></span>
                <input class="field" bind:this={input} bind:value={editName} maxlength="40" aria-label="Folder name"
                  onkeydown={(e) => e.key === "Escape" && (editing = null)} />
                <button class="btn primary small" type="submit" disabled={!editName.trim()}>Save</button>
                <button class="btn small" type="button" onclick={() => (editing = null)}>Cancel</button>
              </form>
            {:else if confirming === f.id}
              <div class="confirm" in:fly={{ x: 12, duration: 250 }}>
                <span>Delete <b>{f.name}</b>{f.count ? " and its " + f.count + (f.count === 1 ? " word" : " words") : ""}? This can't be undone.</span>
                <button class="btn small danger" onclick={() => remove(f)}>Delete</button>
                <button class="btn small" onclick={() => (confirming = null)}>Cancel</button>
              </div>
            {:else}
              <a class="open" href="#/saved/{f.id}">
                <span class="f-icon"><Icon name="folder" size={19} /></span>
                <span class="f-main"><span class="f-name">{f.name}</span><span class="muted small">{f.count} {f.count === 1 ? "word" : "words"}</span></span>
                {#if f.id === saved.defaultId}<span class="def-tag">Default</span>{/if}
              </a>
              <div class="row-menu">
                <button class="icon-btn" aria-label="Folder options" onclick={() => (menuFor = menuFor === f.id ? null : f.id)}><Icon name="more" size={20} /></button>
                {#if menuFor === f.id}
                  <div class="pop glass" in:scale={{ start: 0.9, duration: 200, easing: backOut, opacity: 0 }} out:scale={{ start: 0.9, duration: 140, opacity: 0 }}>
                    <button onclick={() => startRename(f)}><Icon name="pencil" size={16} />Rename</button>
                    <button class="danger" onclick={() => { menuFor = null; confirming = f.id; }}><Icon name="trash" size={16} />Delete</button>
                  </div>
                {/if}
              </div>
            {/if}
          </div>
        {/each}
      {/if}
    </div>

  {:else}
    <a class="back" href="#/saved"><Icon name="back" size={20} />Saved words</a>
    <header class="page-head head-row">
      <div>
        <h1>{folder?.data?.name || saved.folders?.find((f) => f.id === folderId)?.name || " "}</h1>
        <p class="muted">{words.length} {words.length === 1 ? "word" : "words"}{folderId === saved.defaultId ? " · Save puts new words here" : ""}</p>
      </div>
    </header>

    {#if folder?.error}
      <p class="muted">{folder.error} <a href="#/saved">Back to your folders</a></p>
    {:else if !folder?.data}
      {#each Array(Math.min(4, countOf(folderId) || 3)) as _}<div class="sk" style="height: 96px; margin-bottom: 0.7rem; border-radius: 18px"></div>{/each}
    {:else if !words.length}
      <div class="card empty">
        <span class="e-icon"><Icon name="bookmark" size={26} /></span>
        <b>This folder is empty</b>
        <p class="muted small">Pick this folder from the arrow next to Save in a game, and the words you save will appear here.</p>
      </div>
    {:else}
      <div class="words">
        {#each words as w, i (w.uuid)}
          <article class="card word" animate:flip={{ duration: 320 }} in:fly={{ y: 12, duration: 380, delay: Math.min(i, 8) * 35, easing: cubicOut }} out:scale={{ start: 0.95, duration: 220 }}>
            <div class="w-head">
              <h3>{w.word}</h3>
              <span class="muted small">{w.pos}</span>
              {#if w.level}<span class="pill {levelTone(w.level)}">{w.level}</span>{/if}
              <button class="icon-btn on" aria-label="Remove {w.word} from this folder" title="Remove from this folder" onclick={() => unsave(w)}><Icon name="bookmark-fill" size={18} /></button>
            </div>
            {#if w.definitions?.[0]}<p class="def">{w.definitions[0]}</p>{/if}
            {#if w.examples?.[0]}<p class="ex">“{w.examples[0]}”</p>{/if}
          </article>
        {/each}
      </div>
    {/if}
  {/if}
</div>

<style>
  .head-row { display: flex; align-items: flex-end; justify-content: space-between; gap: 1rem; flex-wrap: wrap; }
  .ink { color: var(--text); font-weight: 600; }
  .list { padding: 0.3rem 0; }
  .item { position: relative; display: flex; align-items: center; gap: 0.5rem; padding: 0.35rem 0.6rem 0.35rem 0.6rem; min-height: 62px; }
  .item + .item { border-top: 0.5px solid var(--line); }
  .open { flex: 1; display: flex; align-items: center; gap: 0.9rem; padding: 0.45rem 0.6rem; border-radius: 12px; color: var(--text); min-width: 0; transition: background 0.15s; }
  .open:hover { background: var(--fill); }
  .f-icon { width: 36px; height: 36px; border-radius: 10px; display: grid; place-items: center; background: var(--accent-soft); color: var(--accent); flex: none; }
  .f-main { display: grid; min-width: 0; flex: 1; }
  .f-name { font-weight: 560; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .def-tag { font-size: 0.7rem; font-weight: 650; color: var(--accent); background: var(--accent-soft); border-radius: 999px; padding: 0.12rem 0.5rem; flex: none; }
  .icon-btn { width: 36px; height: 36px; border-radius: 50%; border: 0; background: none; color: var(--text-2); display: grid; place-items: center; transition: background 0.15s, transform 0.3s var(--spring); flex: none; }
  .icon-btn:hover { background: var(--fill); color: var(--text); }
  .icon-btn:active { transform: scale(0.88); }
  .icon-btn.on { color: var(--accent); }
  .row-menu { position: relative; }
  .pop {
    position: absolute; right: 0; top: calc(100% + 4px); z-index: 20; min-width: 160px; padding: 0.35rem; border-radius: 14px; transform-origin: top right;

  }
  .pop button { display: flex; align-items: center; gap: 0.6rem; width: 100%; border: 0; background: none; color: var(--text); padding: 0.55rem 0.7rem; border-radius: 9px; font-size: 0.93rem; }
  .pop button:hover { background: var(--fill); }
  .pop .danger { color: var(--bad); }
  .new, .rename { display: flex; align-items: center; gap: 0.5rem; flex: 1; }
  .new { padding: 0.6rem 0.8rem; margin-bottom: 0.8rem; }
  .rename { padding: 0.2rem 0.2rem; }
  .new .field, .rename .field { padding: 0.55rem 0.8rem; flex: 1; min-width: 0; }
  .confirm { display: flex; align-items: center; gap: 0.5rem; flex: 1; padding: 0.3rem 0.4rem 0.3rem 0.6rem; flex-wrap: wrap; }
  .confirm span { flex: 1; min-width: 180px; font-size: 0.92rem; }
  .empty { display: grid; justify-items: center; text-align: center; gap: 0.35rem; padding: 2.2rem 1.5rem; }
  .e-icon { width: 54px; height: 54px; border-radius: 16px; display: grid; place-items: center; background: var(--fill); color: var(--text-2); margin-bottom: 0.4rem; }
  .words { display: grid; gap: 0.7rem; }
  .word { padding: 1rem 1.2rem 1.1rem; display: grid; gap: 0.35rem; }
  .w-head { display: flex; align-items: center; gap: 0.6rem; }
  .w-head h3 { font-family: var(--display); font-size: 1.25rem; font-weight: 700; letter-spacing: -0.02em; }
  .w-head .icon-btn { margin-left: auto; margin-right: -0.5rem; }
  .def { font-family: var(--serif); font-size: 1.02rem; line-height: 1.45; }
  .ex { font-family: var(--serif); font-style: italic; color: var(--text-2); font-size: 0.95rem; }
  @media (max-width: 760px) { .new { flex-wrap: wrap; } }
</style>
