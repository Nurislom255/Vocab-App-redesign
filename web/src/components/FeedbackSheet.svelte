<!-- FeedbackSheet.svelte - report a bug or suggest something. Opens from the corner button on every page and from
     every game's top bar (lib/feedback.svelte.js); a game keeps running behind it. Reports go to the admin page.
     Under the form: Contact developers, a link to the developer's Telegram.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { onMount, tick } from "svelte";
  import { fade, fly } from "svelte/transition";
  import { backOut, cubicOut } from "svelte/easing";
  import { toast } from "../lib/app.svelte.js";
  import { feedbackUI, closeFeedback, sendFeedback, TELEGRAM } from "../lib/feedback.svelte.js";
  import Icon from "../lib/Icon.svelte";

  const MAX = 1000;
  let kind = $state("bug"), text = $state(""), busy = $state(false), error = $state("");
  let narrow = $state(false), area = $state();

  $effect(() => {
    if (!feedbackUI.open) return;
    error = ""; busy = false;
    tick().then(() => area?.focus());
  });

  async function send(e) {
    e.preventDefault();
    if (busy) return;
    if (text.trim().length < 3) { error = "Write a few words first."; area?.focus(); return; }
    busy = true; error = "";
    try {
      await sendFeedback(kind, text);
      toast(kind === "bug" ? "Thanks! Your bug report was sent." : "Thanks! Your suggestion was sent.");
      text = ""; kind = "bug";
      closeFeedback();
    } catch (err) { error = err.message; }
    busy = false;
  }
  function onKey(e) { if (feedbackUI.open && e.key === "Escape" && !busy) { e.stopPropagation(); closeFeedback(); } }
  function portal(node) {
    document.body.appendChild(node);
    return { destroy() { node.remove(); } };
  }
  onMount(() => {
    const mq = matchMedia("(max-width: 700px)");
    const set = () => (narrow = mq.matches);
    set(); mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  });
</script>

<svelte:window onkeydown={onKey} />

{#if feedbackUI.open}
  <div class="scrim" use:portal transition:fade={{ duration: 200 }} onclick={() => !busy && closeFeedback()} aria-hidden="true"></div>
  <form class="sheet" use:portal role="dialog" aria-modal="true" aria-labelledby="fb-title" onsubmit={send}
    in:fly={narrow ? { y: 400, duration: 380, easing: cubicOut } : { y: 16, duration: 300, easing: backOut }}
    out:fly={{ y: narrow ? 400 : 12, duration: 220 }}>
    {#if narrow}<span class="grab" aria-hidden="true"></span>{/if}
    <div class="head">
      <h2 id="fb-title">Feedback</h2>
      <button type="button" class="x" onclick={closeFeedback} aria-label="Close" disabled={busy}><Icon name="x" size={18} stroke={2.2} /></button>
    </div>
    {#if feedbackUI.game}<p class="muted small ctx">From {feedbackUI.game}. The game keeps running behind this.</p>{/if}

    <div class="segmented kinds" role="radiogroup" aria-label="Report a bug or suggest something">
      <button type="button" role="radio" aria-checked={kind === "bug"} class:on={kind === "bug"} onclick={() => (kind = "bug")}>
        <Icon name="bug" size={16} />Bug</button>
      <button type="button" role="radio" aria-checked={kind === "idea"} class:on={kind === "idea"} onclick={() => (kind = "idea")}>
        <Icon name="quiz" size={16} />Suggestion</button>
    </div>

    <label class="label" for="fb-text">{kind === "bug" ? "What went wrong?" : "What would make the app better?"}</label>
    <textarea id="fb-text" class="field" rows="5" maxlength={MAX} bind:this={area} bind:value={text} disabled={busy}
      placeholder={kind === "bug" ? "What you did, what you expected, and what happened instead." : "Your idea, in a few sentences."}></textarea>
    <div class="row meta">
      {#if error}<p class="small bad" role="alert">{error}</p>{:else}<p class="muted small">We also send which page or game this came from.</p>{/if}
      <span class="muted small count">{text.length}/{MAX}</span>
    </div>

    <div class="row btns">
      <button type="button" class="btn" onclick={closeFeedback} disabled={busy}>Cancel</button>
      <button type="submit" class="btn primary" disabled={busy}>{busy ? "Sending…" : "Send"}</button>
    </div>

    <div class="contact">
      <span class="muted small">Prefer to talk? Contact developers</span>
      <a href={TELEGRAM.url} target="_blank" rel="noopener noreferrer"><Icon name="send" size={15} />{TELEGRAM.handle} on Telegram</a>
    </div>
  </form>
{/if}

<style>
  .scrim { position: fixed; inset: 0; z-index: 70; background: rgba(0, 0, 0, 0.35); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
  .sheet {
    position: fixed; z-index: 71; left: 50%; top: 50%; translate: -50% -50%; width: min(460px, calc(100vw - 2rem));
    max-height: 92dvh; overflow-y: auto; display: flex; flex-direction: column; gap: 0.6rem; padding: 1.3rem 1.4rem 1.1rem;
    border-radius: 24px; background: var(--surface); color: var(--text); box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);
    border: 1px solid var(--line, rgba(127, 127, 127, 0.18)); font-family: var(--sans); font-size: 1rem;
  }
  @media (max-width: 700px) {
    .sheet { top: auto; bottom: 0; translate: -50% 0; width: min(560px, 100vw); border-radius: 24px 24px 0 0;
      padding: 0.6rem 1.2rem calc(1rem + env(safe-area-inset-bottom)); }
  }
  .grab { width: 40px; height: 5px; border-radius: 3px; background: var(--text-3); opacity: 0.5; align-self: center; }
  .head { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
  h2 { font-size: 1.3rem; margin: 0; }
  .x { display: grid; place-items: center; width: 34px; height: 34px; border: 0; border-radius: 50%; background: var(--fill); color: var(--text-2); cursor: pointer; }
  .x:hover { color: var(--text); }
  .ctx { margin: -0.2rem 0 0; }
  .kinds { display: grid; grid-template-columns: 1fr 1fr; }
  .kinds button { display: inline-flex; align-items: center; justify-content: center; gap: 0.4rem; }
  .label { margin: 0.3rem 0 0 0.2rem; }
  textarea { resize: vertical; min-height: 6.5rem; font: inherit; }
  .meta { justify-content: space-between; gap: 0.8rem; align-items: baseline; flex-wrap: nowrap; }
  .meta p { margin: 0 0.2rem; min-width: 0; }
  .count { font-variant-numeric: tabular-nums; flex: none; }
  .bad { color: var(--bad); }
  .btns { justify-content: flex-end; gap: 0.6rem; margin-top: 0.2rem; }
  .contact {
    display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.3rem 0.8rem;
    margin-top: 0.5rem; padding-top: 0.8rem; border-top: 1px solid var(--line, rgba(127, 127, 127, 0.18));
  }
  .contact a { display: inline-flex; align-items: center; gap: 0.35rem; color: var(--accent); font-weight: 600; font-size: 0.92rem; }
  .contact a:hover { text-decoration: underline; text-underline-offset: 3px; }
</style>
