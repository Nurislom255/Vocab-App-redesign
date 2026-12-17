<!-- RecoveryCodeSheet.svelte - shows a recovery code once (REDESIGN 3.16a): after creating an account, after using a
     code to reset the password, and from Settings → Make a new recovery code (which asks the password first).
     The code resets a forgotten password on the sign-in form ("Forgot password?"); there is no email.
     Props: open (bindable); code (a code to show, or "" to ask the password and make one); onclose(shown), where
     shown says whether a code was shown.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { onMount, tick } from "svelte";
  import { fade, fly } from "svelte/transition";
  import { backOut, cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import { api, toast, refreshUser, invalidate } from "../lib/app.svelte.js";

  let { open = $bindable(false), code = "", onclose = () => {} } = $props();
  let shown = $state("");          // the code on screen
  let password = $state(""), error = $state(""), busy = $state(false);
  let narrow = $state(false), first = $state();

  $effect(() => {
    if (!open) return;
    shown = code; password = ""; error = ""; busy = false;
    if (!code) tick().then(() => first?.focus());
  });

  // While a code is on screen the sheet closes only with "I've saved it", so it isn't lost by a stray tap.
  function close() { if (busy || shown) return; open = false; onclose(false); }
  function done() { open = false; onclose(true); }

  async function make(e) {
    e.preventDefault();
    if (!password || busy) return;
    busy = true; error = "";
    try {
      shown = (await api("/api/account/recovery", { password })).recoveryCode;
      invalidate("/api/dashboard");     // Home copies its user from there; it would still say "no code"
      refreshUser().catch(() => {});
    } catch (err) { error = err.message; }
    busy = false;
  }
  async function copy() {
    try { await navigator.clipboard.writeText(shown); toast("Recovery code copied"); }
    catch { toast("Couldn't copy. Write the code down instead.", "error"); }
  }
  function onKey(e) { if (open && e.key === "Escape") close(); }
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

{#if open}
  <div class="scrim" use:portal transition:fade={{ duration: 200 }} onclick={close} aria-hidden="true"></div>
  <div class="sheet" use:portal role="dialog" aria-modal="true" aria-labelledby="rc-title"
    in:fly={narrow ? { y: 400, duration: 380, easing: cubicOut } : { y: 16, duration: 300, easing: backOut }}
    out:fly={{ y: narrow ? 400 : 12, duration: 220 }}>
    {#if narrow}<span class="grab" aria-hidden="true"></span>{/if}
    {#if shown}
      <h2 id="rc-title">Your recovery code</h2>
      <p class="body">If you forget your password, sign in with "Forgot password?" and this code. Save it somewhere safe,
        like a note or a photo. <b>It's shown only once.</b></p>
      <div class="code-row">
        <code class="code">{shown}</code>
        <button class="btn" onclick={copy}><Icon name="copy" size={17} />Copy</button>
      </div>
      <p class="hint small">A new code replaces this one, and using it gives you a new one.</p>
      <div class="row btns">
        <button class="btn primary" onclick={done}>I've saved it</button>
      </div>
    {:else}
      <form class="ask" onsubmit={make}>
        <h2 id="rc-title">New recovery code</h2>
        <p class="body">Your old code, if you have one, will stop working.</p>
        <label class="label" for="rc-pass">Password</label>
        <input id="rc-pass" class="field" type="password" autocomplete="current-password" bind:this={first} bind:value={password} disabled={busy} />
        {#if error}<p class="hint small bad" role="alert">{error}</p>{/if}
        <div class="row btns">
          <button type="button" class="btn" onclick={close} disabled={busy}>Cancel</button>
          <button type="submit" class="btn primary" disabled={!password || busy}>{busy ? "Making…" : "Make code"}</button>
        </div>
      </form>
    {/if}
  </div>
{/if}

<style>
  .scrim { position: fixed; inset: 0; z-index: 60; background: rgba(0, 0, 0, 0.35); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
  .sheet {
    position: fixed; z-index: 61; left: 50%; top: 50%; translate: -50% -50%; width: min(440px, calc(100vw - 2rem));
    max-height: 90dvh; overflow-y: auto; display: flex; flex-direction: column; gap: 0.55rem; padding: 1.4rem 1.4rem 1.2rem;
    border-radius: 24px; background: var(--surface); color: var(--text); box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);
    border: 1px solid var(--line, rgba(127, 127, 127, 0.18)); font-family: var(--sans); font-size: 1rem;
  }
  @media (max-width: 700px) {
    .sheet { top: auto; bottom: 0; translate: -50% 0; width: min(560px, 100vw); border-radius: 24px 24px 0 0;
      padding: 0.6rem 1.2rem calc(1.1rem + env(safe-area-inset-bottom)); }
  }
  .grab { width: 40px; height: 5px; border-radius: 3px; background: var(--text-3); opacity: 0.5; align-self: center; }
  .ask { display: flex; flex-direction: column; gap: 0.55rem; }
  h2 { font-size: 1.3rem; }
  .body { margin: 0 0 0.3rem; color: var(--text-2); line-height: 1.5; font-size: 0.95rem; }
  .body b { color: var(--text); font-weight: 620; }
  .code-row { display: flex; align-items: center; gap: 0.6rem; }
  .code { flex: 1; min-width: 0; padding: 0.75rem 0.9rem; border-radius: 12px; background: var(--fill); text-align: center;
    font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace; font-size: 1.25rem; font-weight: 600; letter-spacing: 0.08em;
    user-select: all; }
  .code-row .btn { flex: none; display: inline-flex; align-items: center; gap: 0.35rem; }
  .label { margin: 0.3rem 0 0 0.2rem; }
  .hint { margin: 0 0.2rem; color: var(--text-2); }
  .hint.bad { color: var(--bad); }
  .btns { justify-content: flex-end; gap: 0.6rem; margin-top: 0.5rem; }
</style>
