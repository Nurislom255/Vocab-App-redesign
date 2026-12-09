<!-- Lesson.svelte - one short lesson: the reading (Markdown with math and code), then "Check yourself" questions.
     The first answer to each question counts; a right first answer earns XP and coins.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fly, scale } from "svelte/transition";
  import { cubicOut, backOut } from "svelte/easing";
  import "katex/dist/katex.min.css";
  import Icon from "../lib/Icon.svelte";
  import { api, refreshUser, invalidate, toast } from "../lib/app.svelte.js";
  import { renderMarkdown, renderInline } from "../lib/markdown.js";

  let { id } = $props();
  let lesson = $state(null);
  let failed = $state(null);
  let results = $state({});          // question index → { choice, correct, answer, why, reward }
  let busy = $state(false);

  const course = id.split("/")[0];
  const TIER = { short: "Quick lesson", full: "Quick lesson", hard: "Full lesson" };

  api("/api/lesson?id=" + encodeURIComponent(id))
    .then((l) => {
      lesson = l;
      for (const a of l.answered) results[a.q] = { choice: a.choice, correct: a.correct, answer: a.answer, why: a.why, reward: null };
    })
    .catch((e) => (failed = e.message));

  const html = $derived(lesson ? renderMarkdown(lesson.body) : "");
  const answeredCount = $derived(Object.keys(results).length);

  async function choose(q, choice) {
    if (busy || results[q]) return;
    busy = true;
    try {
      const r = await api("/api/lesson/answer", { id, q, choice });
      results[q] = { choice, correct: r.correct, answer: r.answer, why: r.why, reward: r.reward };
      if (r.reward) refreshUser();
      if (r.done) invalidate("/api/course", "/api/library");
    } catch (e) { toast(e.message, "error"); }
    busy = false;
  }

  function optionState(q, i) {
    const r = results[q];
    if (!r) return "";
    if (i === r.answer) return "right";
    if (i === r.choice) return "wrong";
    return "dim";
  }
</script>

<div class="page narrow lesson">
  <a class="crumb" href={"#/learn/" + course}><Icon name="back" size={16} />{lesson?.courseName ?? "Course"}</a>

  {#if failed}
    <div class="card empty"><p>{failed}</p><a class="btn" href="#/learn">Back to Learn</a></div>
  {:else if !lesson}
    <div class="sk" style="height: 2.4rem; width: 60%; margin-bottom: 1rem"></div>
    {#each Array(6) as _}<div class="sk" style="height: 1rem; margin: 0.7rem 0"></div>{/each}
  {:else}
    <header class="page-head">
      <span class="eyebrow">Week {lesson.week}{lesson.topic ? " · " + lesson.topic : ""}</span>
      <h1>{lesson.title}</h1>
      <p class="muted small meta"><Icon name="clock" size={14} />{lesson.minutes} min · {TIER[lesson.tier] ?? lesson.tier}</p>
    </header>

    <article class="prose">{@html html}</article>

    <h2 class="check-title">Check yourself</h2>
    <p class="muted small">Your first answer counts: +{lesson.reward.xp} XP and +{lesson.reward.coins} coins for each right one.</p>

    {#each lesson.questions as question, q}
      {@const r = results[q]}
      <section class="card question">
        <p class="q-text"><span class="q-num">{q + 1}</span><span>{@html renderInline(question.text)}</span></p>
        <div class="options">
          {#each question.options as opt, i}
            <button class="option {optionState(q, i)}" disabled={!!r || busy} onclick={() => choose(q, i)}>
              <span class="o-mark">
                {#if r && i === r.answer}<Icon name="check" size={15} stroke={2.6} />
                {:else if r && i === r.choice}<Icon name="x" size={15} stroke={2.6} />
                {:else}{String.fromCharCode(65 + i)}{/if}
              </span>
              <span class="o-text">{@html renderInline(opt)}</span>
            </button>
          {/each}
        </div>
        {#if r}
          <div class="why" class:ok={r.correct} in:fly={{ y: 8, duration: 300, easing: cubicOut }}>
            <b>{r.correct ? "Right." : "Not quite."}</b> {@html renderInline(r.why)}
            {#if r.reward}<span class="reward" in:scale={{ start: 0.6, duration: 380, easing: backOut }}>+{r.reward.xp} XP · +{r.reward.coins} <Icon name="coin" size={13} /></span>{/if}
          </div>
        {/if}
      </section>
    {/each}

    {@const t = lesson.test}
    <div class="card finish" class:passed={t.passed}>
      <span class="f-icon">{#if t.passed}<Icon name="check" size={22} stroke={2.4} />{:else}<Icon name="target" size={22} />{/if}</span>
      <div class="f-main">
        {#if t.passed}
          <b>Lesson finished · best {t.best}/{t.size}</b>
          <span class="muted small">{lesson.next ? "Up next: " + lesson.next.title : "That was the last lesson in this course for now."}</span>
        {:else}
          <b>Final test · {t.size} questions</b>
          <span class="muted small">Pass with {t.pass} of {t.size} to finish this lesson{t.attempts ? ` · your best so far is ${t.best}` : ""}. First pass: +{t.reward.xp} XP and +{t.reward.coins} coins.</span>
        {/if}
      </div>
      <div class="f-actions">
        {#if t.passed}
          <a class="btn" href={"#/learn/" + id + "/test"}>Retake test</a>
          {#if lesson.next}<a class="btn primary" href={"#/learn/" + lesson.next.id}>Next lesson<Icon name="arrow" size={15} /></a>
          {:else}<a class="btn primary" href={"#/learn/" + course}>Course</a>{/if}
        {:else}
          <a class="btn primary" href={"#/learn/" + id + "/test"}>{t.attempts ? "Retake the test" : "Take the test"}<Icon name="arrow" size={15} /></a>
        {/if}
      </div>
    </div>
  {/if}
</div>

<style>
  .crumb { display: inline-flex; align-items: center; gap: 0.2rem; color: var(--accent); font-weight: 500; margin: 0 0 0.9rem -0.25rem; }
  .eyebrow { color: var(--accent); font-weight: 600; font-size: 0.85rem; letter-spacing: 0.01em; }
  .meta { display: inline-flex; align-items: center; gap: 0.35rem; }

  /* The reading */
  .prose { font-size: 1.06rem; line-height: 1.65; }
  .prose :global(h2) { font-size: 1.25rem; margin: 2rem 0 0.6rem; letter-spacing: -0.01em; }
  .prose :global(h3) { font-size: 1.05rem; margin: 1.4rem 0 0.4rem; }
  .prose :global(p) { margin: 0.7rem 0; }
  .prose :global(ul), .prose :global(ol) { padding-left: 1.3rem; margin: 0.6rem 0; }
  .prose :global(li) { margin: 0.3rem 0; }
  .prose :global(strong) { font-weight: 640; }
  .prose :global(blockquote) {
    margin: 1rem 0; padding: 0.7rem 1rem; border-radius: 12px; background: var(--accent-soft); border-left: 3px solid var(--accent);
  }
  .prose :global(blockquote p) { margin: 0.2rem 0; }
  .prose :global(code) {
    font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace; font-size: 0.9em;
    background: var(--fill); padding: 0.1em 0.35em; border-radius: 6px;
  }
  .prose :global(pre) {
    background: var(--fill); border-radius: 14px; padding: 0.9rem 1.1rem; overflow-x: auto; margin: 1rem 0;
    border: 0.5px solid var(--line); line-height: 1.5;
  }
  .prose :global(pre code) { background: none; padding: 0; font-size: 0.88rem; }
  .prose :global(table) { border-collapse: collapse; margin: 1rem 0; font-size: 0.95rem; display: block; overflow-x: auto; }
  .prose :global(th), .prose :global(td) { border-bottom: 0.5px solid var(--line); padding: 0.45rem 0.8rem; text-align: left; }
  .prose :global(.katex-display) { overflow-x: auto; overflow-y: hidden; padding: 0.3rem 0; margin: 0.9rem 0; }
  .prose :global(.katex) { font-size: 1.08em; }

  /* Check yourself */
  .check-title { font-size: 1.25rem; margin: 2.6rem 0 0.2rem; }
  .question { padding: 1.1rem 1.2rem; margin-top: 1rem; }
  .q-text { display: flex; gap: 0.7rem; font-weight: 560; margin: 0 0 0.9rem; line-height: 1.45; }
  .q-num {
    flex: none; width: 24px; height: 24px; border-radius: 50%; display: grid; place-items: center;
    background: var(--accent-soft); color: var(--accent); font-size: 0.8rem; font-weight: 700; margin-top: 0.05rem;
  }
  .options { display: grid; gap: 0.5rem; }
  .option {
    display: flex; align-items: center; gap: 0.75rem; text-align: left; width: 100%; font: inherit; color: var(--text);
    padding: 0.7rem 0.9rem; border-radius: 14px; border: 0.5px solid var(--line); background: var(--fill); cursor: pointer;
    transition: background 0.2s, border-color 0.2s, opacity 0.2s, transform 0.15s;
  }
  .option:not(:disabled):hover { border-color: var(--accent); }
  .option:not(:disabled):active { transform: scale(0.99); }
  .option:disabled { cursor: default; }
  .o-mark {
    flex: none; width: 26px; height: 26px; border-radius: 8px; display: grid; place-items: center;
    font-size: 0.8rem; font-weight: 650; color: var(--text-2); background: var(--fill-2);
  }
  .o-text { flex: 1; min-width: 0; }
  .option.right { border-color: var(--good); background: var(--good-soft); }
  .option.right .o-mark { background: var(--good); color: #fff; }
  .option.wrong { border-color: var(--bad); background: var(--bad-soft); }
  .option.wrong .o-mark { background: var(--bad); color: #fff; }
  .option.dim { opacity: 0.5; }
  .why { margin-top: 0.9rem; padding: 0.75rem 0.9rem; border-radius: 12px; background: var(--gold-soft); line-height: 1.5; }
  .why.ok { background: var(--good-soft); }
  .reward {
    display: inline-flex; align-items: center; gap: 0.25rem; margin-left: 0.4rem; padding: 0.1rem 0.55rem; border-radius: 99px;
    background: var(--good); color: #fff; font-size: 0.8rem; font-weight: 650; white-space: nowrap;
  }

  .finish { display: flex; align-items: center; gap: 0.9rem; padding: 1.1rem 1.2rem; margin-top: 2rem; flex-wrap: wrap; }
  .f-icon { width: 44px; height: 44px; border-radius: 12px; display: grid; place-items: center; flex: none; background: color-mix(in srgb, var(--c-blue) 15%, transparent); color: var(--c-blue); }
  .finish.passed .f-icon { background: color-mix(in srgb, var(--c-green) 15%, transparent); color: var(--c-green); }
  .f-main { flex: 1; display: grid; gap: 0.15rem; min-width: 180px; }
  .f-actions { display: flex; gap: 0.5rem; }
  .empty { display: grid; justify-items: center; gap: 0.9rem; padding: 2rem; text-align: center; }
</style>
