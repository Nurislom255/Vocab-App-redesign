<!-- SearchPanel.svelte - word search: type a word, see exact and similar matches (typos too), read its card, save it.
     Two looks: inside the search dialog (Search.svelte), and inline on Home, where the field sits in the page and
     results open right under it once you type.
     Wide screens: results on the left, the word card on the right. Phones: the list, then the card with a Back button.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { tick, onMount } from "svelte";
  import { fade } from "svelte/transition";
  import Icon from "../lib/Icon.svelte";
  import SaveButton from "./SaveButton.svelte";
  import { api, toast, isMac } from "../lib/app.svelte.js";

  // inline: the Home field. onclose: the dialog's close (Escape, the esc button).
  let { inline = false, onclose = () => {} } = $props();

  let query = $state("");
  let results = $state({ exact: [], similar: [], query: "" });
  let showSimilar = $state(false);
  let active = $state(0);
  let showCard = $state(false);       // phones: the card replaces the list
  let loading = $state(false);
  let input = $state(), listEl = $state();
  let timer;

  // With exact matches, similar ones wait behind a toggle; without, the similar ones are the results.
  const rows = $derived(results.exact.length ? (showSimilar ? [...results.exact, ...results.similar] : results.exact) : results.similar);
  const selected = $derived(rows[active] || null);
  const levelTone = (lv) => !lv ? "" : lv[0] === "A" ? "good" : lv[0] === "B" ? "accent" : "gold";

  onMount(() => { if (!inline) tick().then(() => input?.focus()); });

  function clear() {
    clearTimeout(timer);
    query = ""; results = { exact: [], similar: [], query: "" }; showSimilar = false; active = 0; showCard = false; loading = false;
  }

  function onInput() {
    clearTimeout(timer);
    showCard = false;
    const q = query.trim();
    if (!q) { results = { exact: [], similar: [], query: "" }; loading = false; return; }
    loading = true;
    timer = setTimeout(() => run(q), 120);
  }

  async function run(q) {
    try {
      const data = await api("/api/search?q=" + encodeURIComponent(q));
      if (data.query !== query.trim()) return;        // a newer search is on its way
      results = data; active = 0; showSimilar = false;
    } catch (e) { toast(e.message, "error"); }
    loading = false;
  }

  function pick(i) { active = i; showCard = true; }

  // Phones: swipe left on the list to open the highlighted word, right on the card to go back.
  let sx = 0, sy = 0;
  function swipeStart(e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }
  function swipeEnd(e) {
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx > 0) showCard = false; else if (selected) showCard = true;
  }

  async function move(d) {
    if (!rows.length) return;
    active = (active + d + rows.length) % rows.length;
    await tick();
    listEl?.querySelector(".row.on")?.scrollIntoView({ block: "nearest" });
  }

  function onKey(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      if (showCard && matchMedia("(max-width: 720px)").matches) showCard = false;
      else if (inline) { query.trim() ? clear() : input.blur(); }
      else onclose();
    }
    else if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Enter" && selected) { e.preventDefault(); showCard = true; }
  }
</script>

<div class="panel" class:inline>
  <div class="s-bar">
    <Icon name="search" size={inline ? 19 : 22} />
    <input bind:this={input} bind:value={query} oninput={onInput} onkeydown={onKey} type="search" data-search-field={inline ? "inline" : undefined}
      placeholder={inline ? "Search 70,000 words" : "Search 70,000 words and course terms"} aria-label="Search words" autocomplete="off" spellcheck="false"
      role="combobox" aria-expanded={rows.length > 0} aria-controls="search-results" aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"} />
    {#if !inline}
      <button class="esc" onclick={onclose} aria-label="Close search"><span class="key">esc</span><span class="x"><Icon name="x" size={18} /></span></button>
    {:else if query}
      <button class="esc clear" onclick={() => { clear(); input.focus(); }} aria-label="Clear search"><Icon name="x" size={16} /></button>
    {:else}
      <kbd class="shortcut">{isMac ? "⌘" : "Ctrl"} K</kbd>
    {/if}
  </div>

  {#if !inline || query.trim()}
  <div class="results">
    <div class="body" class:card-open={showCard} ontouchstart={swipeStart} ontouchend={swipeEnd}>
      {#if !query.trim()}
        <div class="empty">
          <span class="tile t-blue e-icon"><Icon name="book" size={24} /></span>
          <p class="e-title">Look up any word</p>
          <p class="muted e-sub">Meanings, examples and levels for 70,000 English words and your course terms.</p>
          <div class="tries">
            <span class="muted">Try</span>
            {#each ["eigenvalue", "serendipity", "recursion"] as t}
              <button class="chip" onclick={() => { query = t; onInput(); input?.focus(); }}>{t}</button>
            {/each}
          </div>
        </div>
      {:else if !loading && !rows.length && !results.similar.length}
        <div class="empty">
          <span class="tile t-blue e-icon"><Icon name="search" size={24} /></span>
          <p class="e-title">No words match “{query.trim()}”</p>
          <p class="muted e-sub">Check the spelling, or try a shorter part of the word.</p>
        </div>
      {:else}
        <ul class="list" id="search-results" role="listbox" aria-label="Results" bind:this={listEl}>
          {#if results.exact.length}
            <li class="label">{results.exact.length > 1 ? "Exact matches" : "Exact match"}</li>
            {#each results.exact as c, i (c.uuid)}
              {@render row(c, i)}
            {/each}
            {#if results.similar.length}
              <li class="toggle"><button onclick={() => { showSimilar = !showSimilar; }}>
                {showSimilar ? "Hide" : "Show"} {results.similar.length} similar <span class="flip" class:up={showSimilar}><Icon name="down" size={15} /></span></button></li>
            {/if}
            {#if showSimilar}
              {#each results.similar as c, j (c.uuid)}
                {@render row(c, results.exact.length + j)}
              {/each}
            {/if}
          {:else}
            <li class="label">No exact match · similar words</li>
            {#each results.similar as c, i (c.uuid)}
              {@render row(c, i)}
            {/each}
          {/if}
        </ul>

        <div class="preview">
          {#if selected}
            {#key selected.uuid}
              <article class="word" in:fade={{ duration: 160 }}>
                <button class="back" onclick={() => (showCard = false)}><Icon name="back" size={17} />Results</button>
                <div class="w-head">
                  <div>
                    <h3>{selected.word}</h3>
                    <p class="meta">
                      <span>{selected.pos}</span>
                      {#if selected.level}<span class="pill {levelTone(selected.level)}">{selected.level}</span>{/if}
                      {#if selected.subjectName}<span class="pill">{selected.subjectName}</span>{/if}
                    </p>
                  </div>
                  {#if !selected.locked}<SaveButton word={selected.uuid} up={false} floating />{/if}
                </div>
                {#if selected.locked}
                  <div class="locked">
                    <Icon name="lock" size={22} />
                    <p>This word is in <b>{selected.subjectName}</b>, which you haven't unlocked yet.</p>
                    <a class="btn small" href="#/learn">Open Learn</a>
                  </div>
                {:else}
                  <ol class="defs">
                    {#each selected.definitions as d}<li>{d}</li>{/each}
                  </ol>
                  {#if selected.examples.length}
                    <div class="examples">
                      {#each selected.examples as x}<p>“{x}”</p>{/each}
                    </div>
                  {/if}
                {/if}
              </article>
            {/key}
          {/if}
        </div>
      {/if}
    </div>
    {#if !inline}
    <div class="hints" aria-hidden="true">
      <span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> open</span><span><kbd>esc</kbd> {inline ? "clear" : "close"}</span>
    </div>

    {/if}
  </div>
  {/if}
</div>

{#snippet row(c, i)}
  <li class="row" class:on={i === active} role="option" aria-selected={i === active}
    onpointermove={() => { if (active !== i) active = i; }} onclick={() => pick(i)}>
    <span class="r-word">{c.word}</span>
    <span class="r-pos">{c.pos}</span>
    {#if c.subjectName}<span class="r-tag">{c.subjectName}</span>{/if}
    {#if c.locked}<Icon name="lock" size={14} />{/if}
    {#if c.isSaved}<span class="r-saved" title="Saved"><Icon name="bookmark-fill" size={14} /></span>{/if}
  </li>
{/snippet}

<style>
  .panel { display: flex; flex-direction: column; flex: 1; min-height: 0; }
  .results { display: flex; flex-direction: column; flex: 1; min-height: 0; }
  /* Like Spotlight: one roomy bar with large light text. */
  .s-bar { display: flex; align-items: center; gap: 0.85rem; min-height: 60px; padding: 0 1.1rem 0 1.3rem; border-bottom: 0.5px solid var(--line); color: var(--text-2); background: transparent; }
  .s-bar input {
    flex: 1; min-width: 0; height: 60px; border: 0; padding: 0; background: transparent; box-shadow: none; -webkit-appearance: none; appearance: none;
    font-size: 1.3rem; font-weight: 400; letter-spacing: -0.015em; color: var(--text); outline: none;
  }
  .s-bar input:focus-visible { outline: none; }
  .s-bar input::-webkit-search-cancel-button { display: none; }
  .s-bar input::placeholder { color: var(--text-3); }
  .esc { border: 0; background: var(--fill); color: var(--text-2); border-radius: 8px; padding: 0.2rem 0.5rem; font-size: 0.75rem; font-weight: 600; }
  .esc .x { display: none; }
  .body { flex: 1; min-height: 230px; display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); }
  .empty { grid-column: 1 / -1; padding: 1.9rem 1.6rem 1.8rem; display: grid; justify-items: center; align-content: start; text-align: center; gap: 0.45rem; }
  .empty p { margin: 0; }
  .e-icon { margin-bottom: 0.35rem; }
  .e-title { font-size: 1.1rem; font-weight: 650; }
  .e-sub { max-width: 34ch; line-height: 1.45; font-size: 0.92rem; }
  .tries { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 0.45rem; margin-top: 0.9rem; font-size: 0.88rem; }
  .hints { display: flex; justify-content: flex-end; gap: 1.1rem; padding: 0.6rem 1.25rem; border-top: 0.5px solid var(--line); font-size: 0.76rem; color: var(--text-3); }
  .hints span { display: inline-flex; align-items: center; gap: 0.25rem; }
  kbd { font: inherit; font-size: 0.72rem; font-weight: 600; min-width: 1.4rem; text-align: center; padding: 0.08rem 0.35rem; border-radius: 6px; background: var(--fill); color: var(--text-2); }
  .list { list-style: none; margin: 0; padding: 0.4rem; overflow-y: auto; border-right: 0.5px solid var(--line); }
  .label { padding: 0.6rem 0.7rem 0.3rem; font-size: 0.75rem; font-weight: 650; color: var(--text-3); text-transform: uppercase; letter-spacing: 0.04em; }
  .toggle button { border: 0; background: none; color: var(--accent); font-size: 0.85rem; font-weight: 600; padding: 0.5rem 0.7rem; display: inline-flex; align-items: center; gap: 0.25rem; }
  .flip { display: inline-flex; transition: transform 0.25s var(--ease); }
  .flip.up { transform: rotate(180deg); }
  .row { display: flex; align-items: center; gap: 0.5rem; padding: 0.55rem 0.7rem; border-radius: 11px; cursor: pointer; min-width: 0; }
  .row.on { background: var(--fill); }
  .r-word { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .r-pos { font-size: 0.8rem; color: var(--text-3); }
  .r-tag { font-size: 0.72rem; color: var(--text-2); background: var(--fill); border-radius: 99px; padding: 0.1rem 0.5rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 9rem; }
  .r-saved { margin-left: auto; color: var(--accent); display: inline-flex; }
  .preview { overflow-y: auto; padding: 1.1rem 1.3rem; }
  .word { display: grid; gap: 0.8rem; }
  .back { display: none; }
  .w-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 0.8rem; }
  h3 { margin: 0; font-size: 1.6rem; font-family: var(--display); }
  .meta { margin: 0.25rem 0 0; display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem; color: var(--text-2); font-size: 0.88rem; }
  .defs { margin: 0; padding-left: 1.2rem; display: grid; gap: 0.45rem; line-height: 1.45; }
  .examples { display: grid; gap: 0.35rem; border-left: 2px solid var(--line); padding-left: 0.8rem; color: var(--text-2); font-style: italic; }
  .examples p { margin: 0; }
  .locked { display: grid; justify-items: start; gap: 0.6rem; color: var(--text-2); }
  .locked p { margin: 0; }

  @media (max-width: 720px) {
    .esc .key { display: none; }
    .hints { display: none; }
    .esc .x { display: inline-flex; }
    .esc { width: 32px; height: 32px; padding: 0; border-radius: 50%; display: grid; place-items: center; flex: none; }
    .esc .x { line-height: 0; }
    .empty { flex: 0 0 100%; padding-top: 2.6rem; }
    .s-bar { min-height: 54px; padding: 0 0.9rem 0 1.05rem; gap: 0.7rem; }
    .s-bar input { height: 54px; font-size: 1.15rem; }
    /* Two screens side by side, gliding like Matching's columns: the list, then the word card. */
    .body { display: flex; overflow: hidden; }
    .list, .preview { flex: 0 0 100%; min-width: 0; transition: transform 0.42s var(--spring); }
    .list { border-right: 0; }
    .body.card-open .list, .body.card-open .preview { transform: translateX(-100%); }
    .back { display: inline-flex; align-items: center; gap: 0.2rem; border: 0; background: none; color: var(--accent); font-weight: 600; padding: 0; justify-self: start; }
  }

  /* Inline (Home): the field looks like the page's other fields; results drop in under it, in the page. */
  .inline { margin: -0.6rem 0 1.2rem; gap: 0.6rem; }
  .inline .s-bar {
    min-height: 0; padding: 0 0.7rem 0 1.1rem; gap: 0.7rem; border: 0.5px solid var(--line); border-radius: 14px;
    background: var(--surface); box-shadow: var(--shadow-1); transition: border-color 0.2s;
  }
  .inline .s-bar:hover { border-color: var(--line-2); }
  .inline .s-bar:focus-within { border-color: var(--accent); }
  .inline .s-bar input { height: 50px; font-size: 1rem; letter-spacing: 0; }
  .shortcut { font-size: 0.78rem; padding: 0.1rem 0.45rem; margin-right: 0.3rem; }
  @media (hover: none) { .shortcut { display: none; } }
  .clear { width: 30px; height: 30px; padding: 0; border-radius: 50%; display: grid; place-items: center; flex: none; }
  .inline .results {
    border: 0.5px solid var(--line); border-radius: 16px; background: var(--surface); box-shadow: var(--shadow-1);
    overflow: hidden; max-height: min(460px, 70vh);
  }
  .inline .body { min-height: 180px; }
  @media (max-width: 720px) {
    .inline .s-bar { min-height: 0; padding: 0 0.6rem 0 1rem; }
    .inline .s-bar input { height: 48px; font-size: 1rem; }
    .inline .results { max-height: 70vh; }
    .inline .body { min-height: 260px; }
  }
</style>
