<!-- DangerConfirm.svelte - the confirmation sheet for Settings → Your data: "clear" (back to a new account) or
     "delete" (remove the account). Accounts confirm with their password; guests, who have none, type CLEAR or DELETE.
     Props: action ("clear" | "delete", or null when closed; bindable, set to null to close).
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { onMount, tick } from "svelte";
  import { fade, fly } from "svelte/transition";
  import { backOut, cubicOut } from "svelte/easing";
  import { session, clearAccountData, deleteAccount } from "../lib/app.svelte.js";

  let { action = $bindable(null) } = $props();
  let value = $state("");
  let error = $state("");
  let busy = $state(false);
  let narrow = $state(false);
  let input = $state();

  const guest = $derived(!!session.user?.guest);
  const word = $derived(action === "delete" ? "DELETE" : "CLEAR");
  const ready = $derived(guest ? value.trim().toUpperCase() === word : value.length > 0);
  const text = $derived(action === "delete"
    ? { title: "Delete your account?", button: "Delete account",
        body: "This removes your account and everything in it: progress, coins, libraries, saved words and your place in Ranks, on every device." }
    : { title: "Clear all your data?", button: "Clear data",
        body: "This removes your progress, XP, streak, rating, coins, unlocked libraries and saved words. Your " + (guest ? "name" : "account, name") + " and settings stay, and you pick two free libraries again." });

  $effect(() => {
    if (!action) return;
    value = ""; error = ""; busy = false;
    tick().then(() => input?.focus());
  });

  function close() { if (!busy) action = null; }
  async function confirm(e) {
    e.preventDefault();
    if (!ready || busy) return;
    busy = true; error = "";
    try {
      const proof = guest ? { confirm: value.trim().toUpperCase() } : { password: value };
      await (action === "delete" ? deleteAccount(proof) : clearAccountData(proof));   // reloads the page
    } catch (err) {
      error = err.message; busy = false;
    }
  }
  function onKey(e) { if (action && e.key === "Escape") close(); }
  // Moved to <body>, so no page layer (or the phone tab bar) can sit on top of it.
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

{#if action}
  <div class="scrim" use:portal transition:fade={{ duration: 200 }} onclick={close} aria-hidden="true"></div>
  <!-- "new-password" stops browsers and password managers from filling in the saved password: the player must type it. -->
  <form class="sheet" use:portal autocomplete="off" role="dialog" aria-modal="true" aria-labelledby="danger-title" onsubmit={confirm}
    in:fly={narrow ? { y: 400, duration: 380, easing: cubicOut } : { y: 16, duration: 300, easing: backOut }}
    out:fly={{ y: narrow ? 400 : 12, duration: 220 }}>
    {#if narrow}<span class="grab" aria-hidden="true"></span>{/if}
    <h2 id="danger-title">{text.title}</h2>
    <p class="body">{text.body} <b>This can't be undone.</b></p>
    <label class="label" for="danger-input">{guest ? "Type " + word + " to confirm" : "Enter your password to confirm"}</label>
    <input id="danger-input" class="field" bind:this={input} bind:value disabled={busy}
      type={guest ? "text" : "password"} name="confirm-{action}" autocomplete={guest ? "off" : "new-password"}
      data-lpignore="true" data-1p-ignore autocapitalize={guest ? "characters" : "off"}
      spellcheck="false" placeholder={guest ? word : "Password"} />
    {#if error}<p class="err small" role="alert">{error}</p>{/if}
    <div class="row btns">
      <button type="button" class="btn" onclick={close} disabled={busy}>Cancel</button>
      <button type="submit" class="btn solid-danger" disabled={!ready || busy}>{busy ? "Working…" : text.button}</button>
    </div>
  </form>
{/if}

<style>
  .scrim { position: fixed; inset: 0; z-index: 60; background: rgba(0, 0, 0, 0.35); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
  .sheet {
    position: fixed; z-index: 61; left: 50%; top: 50%; translate: -50% -50%; width: min(440px, calc(100vw - 2rem));
    display: flex; flex-direction: column; gap: 0.8rem; padding: 1.4rem 1.4rem 1.2rem; border-radius: 24px;
    background: var(--surface); color: var(--text); box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);
    border: 1px solid var(--line, rgba(127, 127, 127, 0.18)); font-family: var(--sans); font-size: 1rem;
  }
  @media (max-width: 700px) {
    .sheet { top: auto; bottom: 0; translate: -50% 0; width: min(560px, 100vw); border-radius: 24px 24px 0 0;
      padding: 0.6rem 1.2rem calc(1.1rem + env(safe-area-inset-bottom)); }
  }
  .grab { width: 40px; height: 5px; border-radius: 3px; background: var(--text-3); opacity: 0.5; align-self: center; }
  h2 { font-size: 1.3rem; }
  .body { margin: 0; color: var(--text-2); line-height: 1.5; font-size: 0.95rem; }
  .body b { color: var(--text); font-weight: 650; }
  .label { margin: 0.2rem 0 -0.4rem 0.2rem; }
  .err { margin: 0 0.2rem; color: var(--bad); }
  .btns { justify-content: flex-end; gap: 0.6rem; margin-top: 0.3rem; }
  .solid-danger { background: var(--bad); color: #fff; }
  .solid-danger:disabled { opacity: 0.45; }
</style>
