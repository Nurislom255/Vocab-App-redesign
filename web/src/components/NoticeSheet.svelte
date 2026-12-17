<!-- NoticeSheet.svelte - tells the player about a gift, a deduction or another change from the administrators
     (progress reset, new rating, a library, a new name), one at a time, and only on a menu page
     (lib/notices.svelte.js). A deduction or a change can be reported as a mistake.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { onMount, tick } from "svelte";
  import { fade, fly } from "svelte/transition";
  import { backOut, cubicOut } from "svelte/easing";
  import { session, toast } from "../lib/app.svelte.js";
  import { notices, onMenu, startNotices, dismissNotice, reportNotice, amounts } from "../lib/notices.svelte.js";
  import Icon from "../lib/Icon.svelte";

  const current = $derived(session.user?.unlocked.length && onMenu() ? notices.list[0] : null);
  let reporting = $state(false), text = $state(""), busy = $state(false), error = $state("");
  let narrow = $state(false);
  let okBtn = $state(), area = $state();

  $effect(() => {
    if (!current) return;
    reporting = false; text = ""; error = ""; busy = false;
    tick().then(() => okBtn?.focus());
  });
  $effect(() => { if (session.user) startNotices(); });

  async function ok() {
    if (busy || !current) return;
    busy = true;
    await dismissNotice(current);
    busy = false;
  }
  async function startReport() {
    reporting = true;
    await tick();
    area?.focus();
  }
  async function send(e) {
    e.preventDefault();
    if (busy || !current) return;
    busy = true; error = "";
    try {
      await reportNotice(current, text);
      toast("Report sent. The administrators will look at it.");
    } catch (err) { error = err.message; }
    busy = false;
  }
  function onKey(e) { if (current && e.key === "Escape" && !reporting) ok(); }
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

{#if current}
  {#key current.id}
    <div class="scrim" use:portal transition:fade={{ duration: 200 }} aria-hidden="true"></div>
    <form class="sheet" use:portal role="dialog" aria-modal="true" aria-labelledby="notice-title" onsubmit={send}
      in:fly={narrow ? { y: 400, duration: 380, easing: cubicOut } : { y: 16, duration: 300, easing: backOut }}
      out:fly={{ y: narrow ? 400 : 12, duration: 220 }}>
      {#if narrow}<span class="grab" aria-hidden="true"></span>{/if}
      <span class="mark" class:bad={current.deduction} aria-hidden="true"><Icon name={current.reply ? "feedback" : current.change ? "info" : current.deduction ? "alert" : "gift"} size={26} /></span>
      {#if current.reply}
        <h2 id="notice-title">A reply to your {current.reply.kind === "idea" ? "suggestion" : "bug report"}</h2>
        <p class="body small">You wrote{current.reply.at ? " on " + new Date(current.reply.at).toLocaleDateString([], { day: "numeric", month: "long" }) : ""}:
          <span class="quote">“{current.reply.text.length > 160 ? current.reply.text.slice(0, 157).trimEnd() + "…" : current.reply.text}”</span></p>
      {:else if current.change}
        <h2 id="notice-title">Your account changed</h2>
        <p class="body">{current.text}</p>
      {:else if current.deduction}
        <h2 id="notice-title">Your balance changed</h2>
        <p class="body">The administrators subtracted <b>{amounts(current)}</b>.</p>
      {:else}
        <h2 id="notice-title">A gift for you</h2>
        <p class="body">You received <b>{amounts(current)}</b> as a gift.</p>
      {/if}
      {#if current.reason}
        <p class="reason"><span class="small muted">Message from the administrators</span>{current.reason}</p>
      {/if}

      {#if reporting}
        <label class="label" for="notice-report">What happened? (optional)</label>
        <textarea id="notice-report" class="field" rows="3" maxlength="300" bind:this={area} bind:value={text} disabled={busy}
          placeholder="For example: I didn't do anything wrong."></textarea>
        {#if error}<p class="hint small bad" role="alert">{error}</p>{/if}
        <div class="row btns">
          <button type="button" class="btn" onclick={() => (reporting = false)} disabled={busy}>Back</button>
          <button type="submit" class="btn primary" disabled={busy}>{busy ? "Sending…" : "Send report"}</button>
        </div>
      {:else}
        <div class="row btns">
          {#if !current.reply && (current.deduction || current.change)}
            <button type="button" class="btn" onclick={startReport} disabled={busy}>This is a mistake</button>
          {/if}
          <button type="button" class="btn primary" bind:this={okBtn} onclick={ok} disabled={busy}>{current.reply || current.deduction || current.change ? "OK" : "Thanks"}</button>
        </div>
      {/if}
    </form>
  {/key}
{/if}

<style>
  .scrim { position: fixed; inset: 0; z-index: 70; background: rgba(0, 0, 0, 0.35); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
  .sheet {
    position: fixed; z-index: 71; left: 50%; top: 50%; translate: -50% -50%; width: min(420px, calc(100vw - 2rem));
    max-height: 90dvh; overflow-y: auto; display: flex; flex-direction: column; gap: 0.55rem; padding: 1.5rem 1.4rem 1.2rem;
    border-radius: 24px; background: var(--surface); color: var(--text); box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);
    border: 1px solid var(--line, rgba(127, 127, 127, 0.18)); font-family: var(--sans); font-size: 1rem;
  }
  @media (max-width: 700px) {
    .sheet { top: auto; bottom: 0; translate: -50% 0; width: min(560px, 100vw); border-radius: 24px 24px 0 0;
      padding: 0.6rem 1.2rem calc(1.1rem + env(safe-area-inset-bottom)); }
  }
  .grab { width: 40px; height: 5px; border-radius: 3px; background: var(--text-3); opacity: 0.5; align-self: center; }
  .mark { color: var(--accent); display: grid; margin-top: 0.3rem; }
  .mark.bad { color: var(--bad); }
  h2 { font-size: 1.3rem; }
  .body { margin: 0; color: var(--text-2); line-height: 1.5; }
  .body b { color: var(--text); font-weight: 650; }
  .quote { display: block; margin-top: 0.2rem; color: var(--text); overflow-wrap: anywhere; }
  .reason { margin: 0.2rem 0 0; padding: 0.15rem 0 0.15rem 0.8rem; border-left: 3px solid var(--line, rgba(127, 127, 127, 0.3));
    display: grid; gap: 0.15rem; line-height: 1.45; overflow-wrap: anywhere; }
  .label { margin: 0.4rem 0 0 0.2rem; }
  textarea { resize: vertical; min-height: 4.5rem; font: inherit; }
  .hint { margin: 0 0.2rem; }
  .hint.bad { color: var(--bad); }
  .btns { justify-content: flex-end; gap: 0.6rem; margin-top: 0.6rem; flex-wrap: wrap; }
</style>
