<!-- QuizSetup.svelte - Quiz options: where the words come from (general topics or your courses, several at once),
     difficulty, and parts of speech. Leaving a choice empty means "all". The server decides which way
     each question goes (word → meaning or meaning → word).
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fly, scale } from "svelte/transition";
  import { cubicOut, backOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import RulesInfo from "../components/RulesInfo.svelte";
  import MultiSelect from "../components/MultiSelect.svelte";
  import { resource } from "../lib/app.svelte.js";
  import { quizPrefs, saveQuizPrefs, quizOrigin } from "../lib/quizPrefs.svelte.js";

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

  const summary = $derived.by(() => {
    const parts = [];
    const picked = general ? quizPrefs.themes : quizPrefs.courses;
    if (picked.length === 1) parts.push(general ? picked[0] : courseItems.find((c) => c.id === picked[0])?.label || "1 course");
    else if (picked.length) parts.push(picked.length + (general ? " topics" : " courses"));
    else parts.push(general ? "General words" : "All your courses");
    if (quizPrefs.difficulty) parts.push(quizPrefs.difficulty[0].toUpperCase() + quizPrefs.difficulty.slice(1));
    if (quizPrefs.pos.length) parts.push(quizPrefs.pos.map((p) => p + "s").join(", "));
    return parts.join(" · ");
  });

  function set(k, v) { quizPrefs[k] = v; saveQuizPrefs(); }
  function togglePos(p) { set("pos", quizPrefs.pos.includes(p) ? quizPrefs.pos.filter((x) => x !== p) : [...quizPrefs.pos, p]); }
</script>

<div class="page narrow">
  <a class="back" href={quizOrigin.hash}><Icon name="back" size={20} />{quizOrigin.label}</a>
  <header class="page-head">
    <h1>Quiz <RulesInfo id="quiz" title="How the Quiz works" firstVisit>
      <p><b>10 words</b>, asked both ways: sometimes you get the word and pick its meaning, sometimes the other way round.</p>
      <h3>XP</h3>
      <ul>
        <li><b>10 · 20 · 30 XP</b> for a right answer on an A, B or C level word.</li>
        <li><b>+5 XP</b> for answering within 12 seconds. A ring around the timer shows the bonus time.</li>
        <li><b>Remove an option:</b> takes away one wrong option for <b>−10 XP</b> at once, up to twice per question.</li>
        <li>If removed options cost more than you won, the quiz gives no XP (never less than 0).</li>
      </ul>
      <h3>Rewards</h3>
      <ul>
        <li><b>Coins</b> = XP ÷ 10. Leaving before the end gives nothing.</li>
        <li>Every answer counts toward your daily goal. A word you answer right counts as <b>mastered</b>.</li>
      </ul>
    </RulesInfo></h1>
    <p class="muted">10 words, asked both ways.</p>
  </header>

  <h3 class="section-title">Words from</h3>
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

  <div class="startbar glass" in:fly={{ y: 30, duration: 450, easing: cubicOut }}>
    <span class="sum">{summary}</span>
    <a class="btn primary big" href="#/play/quiz/go">Start<Icon name="arrow" size={18} stroke={2.2} /></a>
  </div>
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
  .page { container-type: inline-size; }
  @container (max-width: 540px) { .chips.even { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  .note { margin: 0.5rem 0.2rem 0; }
  .startbar {
    position: sticky; bottom: 1rem; margin-top: 1.5rem; display: flex; align-items: center; gap: 1rem; padding: 0.7rem 0.7rem 0.7rem 1.3rem;
    border-radius: var(--r-lg);
  }
  /* Same corners as the lists above; the button's corners follow the bar's inner edge. */
  .startbar :global(.btn) { border-radius: calc(var(--r-lg) - 0.7rem); }
  .sum { flex: 1; font-weight: 560; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  @media (max-width: 760px) { .startbar { bottom: calc(var(--tabbar) + 0.8rem + env(safe-area-inset-bottom)); } }
</style>
