<!-- QuizPrefs.svelte - the Quiz's Preferences (REDESIGN 3P.12), shown in its sheet on Play like the other games:
     where the words come from (general topics or your courses, several at once), difficulty, and parts of speech.
     Leaving a choice empty means "all". Saved as soon as it changes; Play starts the Quiz with them.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { scale } from "svelte/transition";
  import { backOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import MultiSelect from "./MultiSelect.svelte";
  import { resource } from "../lib/app.svelte.js";
  import { quizPrefs, saveQuizPrefs } from "../lib/quizPrefs.svelte.js";

  const opts = resource("/api/quiz/options");
  const DIFF = [[null, "Any"], ["easy", "Easy · A1–B1"], ["medium", "Medium · B1–C1"], ["hard", "Hard · B2–C2"]];
  const POS = [["noun", "Nouns"], ["verb", "Verbs"], ["adjective", "Adjectives"], ["adverb", "Adverbs"]];
  const general = $derived(quizPrefs.from !== "courses");
  const themeItems = $derived((opts.data?.themes || []).map((t) => ({ id: t, label: t })));
  const courseItems = $derived((opts.data?.courses || []).map((c) => ({ id: c.id, label: c.name })));

  // Drop ticks for courses or topics that no longer exist (e.g. a course from another account on this device).
  $effect(() => {
    if (!opts.data) return;
    const c = quizPrefs.courses.filter((id) => opts.data.courses.some((x) => x.id === id));
    const t = quizPrefs.themes.filter((id) => opts.data.themes.includes(id));
    if (c.length !== quizPrefs.courses.length || t.length !== quizPrefs.themes.length) {
      quizPrefs.courses = c; quizPrefs.themes = t; saveQuizPrefs();
    }
  });

  function set(k, v) { quizPrefs[k] = v; saveQuizPrefs(); }
  function togglePos(p) { set("pos", quizPrefs.pos.includes(p) ? quizPrefs.pos.filter((x) => x !== p) : [...quizPrefs.pos, p]); }
</script>

<div class="quiz-prefs">
  <h3 class="section-title first">Words from</h3>
  <div class="from">
    <div class="segmented">
      <button class:on={general} onclick={() => set("from", "general")}>General words</button>
      <button class:on={!general} onclick={() => set("from", "courses")} disabled={opts.data && !courseItems.length}>My courses</button>
    </div>
    {#if !opts.data}
      <div class="sk" style="height: 48px"></div>
    {:else if general}
      <MultiSelect items={themeItems} bind:selected={quizPrefs.themes} allLabel="All topics" noun="topics" onchange={saveQuizPrefs} />
    {:else}
      <MultiSelect items={courseItems} bind:selected={quizPrefs.courses} allLabel="All my courses" noun="courses" onchange={saveQuizPrefs} />
    {/if}
  </div>

  <h3 class="section-title">Difficulty</h3>
  <div class="chips even">
    {#each DIFF as [v, label]}<button class="chip" class:on={quizPrefs.difficulty === v} onclick={() => set("difficulty", v)}>{label}</button>{/each}
  </div>

  <h3 class="section-title">Part of speech</h3>
  <div class="chips even">
    {#each POS as [v, label]}
      <button class="chip" class:on={quizPrefs.pos.includes(v)} onclick={() => togglePos(v)} aria-pressed={quizPrefs.pos.includes(v)}>
        {#if quizPrefs.pos.includes(v)}<span class="tick" in:scale={{ duration: 250, easing: backOut }}><Icon name="check" size={14} stroke={2.6} /></span>{/if}{label}
      </button>
    {/each}
  </div>
  <p class="muted small note">{quizPrefs.pos.length ? "Only these kinds of words." : "None picked: all kinds of words, mixed."}</p>

</div>

<style>
  .from { display: grid; gap: 0.7rem; }
  .from .segmented { justify-self: start; }
  /* Equal-width chips. The tick sits in the left padding, so ticking never changes a chip's width. */
  .chips.even { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .chips.even .chip { position: relative; padding: 0.5rem 0.8rem; text-align: center; white-space: nowrap; }
  .tick { position: absolute; left: 0.7rem; top: 50%; translate: 0 -50%; display: grid; }
  /* The dropdown and both chip rows always fill the column, so their edges line up at every width.
     Four chips per row while the longest label ("Medium · B1–C1") fits; on narrower screens, two per row. */
  .quiz-prefs { container-type: inline-size; display: grid; }
  @container (max-width: 540px) { .chips.even { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  .note { margin: 0.5rem 0.2rem 0; }
  .first { margin-top: 0; }
</style>
