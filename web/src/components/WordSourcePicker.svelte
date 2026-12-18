<!-- WordSourcePicker.svelte - "Words from" for the multiplayer games (REDESIGN 3.4b, 3.5d): General words (topics)
     or My courses, then a dropdown to tick several (nothing ticked = all). Each topic and course shows how many
     of its words you have mastered. If the pick has fewer unmastered words than one game needs, it warns that
     the game gives no coins or XP (the server decides for sure).
     Props: path (the game's sources endpoint), mode (key into its "need"), choice (bindable:
     { from, themes, courses }), label and replay (bindable outputs for the start bar), note (shown under it),
     onchange (called after every change, e.g. to save the choice).
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fly } from "svelte/transition";
  import Icon from "../lib/Icon.svelte";
  import MultiSelect from "./MultiSelect.svelte";
  import { resource, courseWhen } from "../lib/app.svelte.js";

  let { path, mode, choice = $bindable(), label = $bindable(""), replay = $bindable(false), note = "", onchange = () => {} } = $props();

  const src = resource(path);
  const noCourses = $derived(src.data && !src.data.courses.length);
  const general = $derived(choice.from !== "courses" || noCourses);
  const mastered = (x) => x.mastered + "/" + x.total + " mastered";
  const themeItems = $derived((src.data?.themes || []).map((t) => ({ id: t.id, label: t.name, note: mastered(t) })));
  const courseItems = $derived((src.data?.courses || []).map((c) => ({ id: c.id, label: c.name, note: courseWhen(c) + " · " + mastered(c) })));

  // Drop ticks for topics or courses that are gone (e.g. picked on another account on this device).
  $effect(() => {
    if (!src.data) return;
    if (noCourses && choice.from === "courses") choice.from = "general";
    const t = choice.themes.filter((id) => src.data.themes.some((x) => x.id === id));
    const c = choice.courses.filter((id) => src.data.courses.some((x) => x.id === id));
    if (t.length !== choice.themes.length) choice.themes = t;
    if (c.length !== choice.courses.length) choice.courses = c;
  });
  $effect(() => {
    if (!src.data) { replay = false; return; }
    const list = general ? src.data.themes : src.data.courses;
    const ids = general ? choice.themes : choice.courses;
    if (general && !ids.length) { replay = false; return; }        // all general words never run out
    const picked = ids.length ? list.filter((x) => ids.includes(x.id)) : list;
    replay = picked.reduce((n, x) => n + x.total - x.mastered, 0) < src.data.need[mode];
  });
  $effect(() => {
    const ids = general ? choice.themes : choice.courses;
    const items = general ? themeItems : courseItems;
    label = ids.length === 1 ? items.find((i) => i.id === ids[0])?.label || "1 pick"
      : ids.length ? ids.length + (general ? " topics" : " courses")
      : general ? "General words" : "All my courses";
  });

  function setFrom(f) { choice.from = f; onchange(); }
</script>

<div class="from" in:fly={{ y: 10, duration: 300 }}>
  <div class="segmented">
    <button class:on={general} onclick={() => setFrom("general")}>General words</button>
    <button class:on={!general} onclick={() => setFrom("courses")} disabled={noCourses}>My courses</button>
  </div>
  {#if !src.data}
    <div class="sk" style="height: 48px"></div>
  {:else if general}
    <MultiSelect items={themeItems} bind:selected={choice.themes} allLabel="All topics" noun="topics" onchange={onchange} />
  {:else}
    <MultiSelect items={courseItems} bind:selected={choice.courses} allLabel="All my courses" noun="courses" onchange={onchange} />
  {/if}
  {#if replay}
    <p class="replay small" in:fly={{ y: 6, duration: 250 }}><Icon name="star" size={16} />You've mastered almost all of these words. You can still play, but the game gives no coins or XP. Pick other words for rewards.</p>
  {:else if note}
    <p class="muted small">{note}</p>
  {/if}
</div>

<style>
  .from { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.7rem; min-width: 0; }
  .from .segmented { justify-self: start; }
  .replay { display: flex; gap: 0.5rem; align-items: flex-start; padding: 0.65rem 0.9rem; border-radius: 12px; background: var(--fill); color: var(--text-2); }
  .replay :global(svg) { flex: none; margin-top: 0.1rem; }
</style>
