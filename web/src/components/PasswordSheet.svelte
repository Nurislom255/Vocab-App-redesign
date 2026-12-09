<!-- PasswordSheet.svelte - Settings → Change password: current password, then the new one twice. On success every
     other device is signed out; this one stays signed in.
     Props: open (bindable).
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { onMount, tick } from "svelte";
  import { fade, fly } from "svelte/transition";
  import { backOut, cubicOut } from "svelte/easing";
  import { api, toast, plural } from "../lib/app.svelte.js";

  let { open = $bindable(false) } = $props();
  let current = $state(""), next = $state(""), again = $state("");
  let error = $state("");
  let busy = $state(false);
  let narrow = $state(false);
  let first = $state();

  const short = $derived(next.length > 0 && next.length < 6);
  const mismatch = $derived(again.length > 0 && again !== next);
  const ready = $derived(current.length > 0 && next.length >= 6 && again === next);

  $effect(() => {
    if (!open) return;
    current = ""; next = ""; again = ""; error = ""; busy = false;
    tick().then(() => first?.focus());
  });

  function close() { if (!busy) open = false; }
  async function save(e) {
    e.preventDefault();
    if (!ready || busy) return;
    busy = true; error = "";
    try {
      const r = await api("/api/account/password", { current, next });
      open = false;
      toast(r.signedOut ? "Password changed. Signed out " + plural(r.signedOut, "other device") + "." : "Password changed.");
    } catch (err) {
      error = err.message;
    }
    busy = false;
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
  <form class="sheet" use:portal role="dialog" aria-modal="true" aria-labelledby="pw-title" onsubmit={save}
    in:fly={narrow ? { y: 400, duration: 380, easing: cubicOut } : { y: 16, duration: 300, easing: backOut }}
    out:fly={{ y: narrow ? 400 : 12, duration: 220 }}>
    {#if narrow}<span class="grab" aria-hidden="true"></span>{/if}
    <h2 id="pw-title">Change password</h2>
    <p class="body">Your other devices will be signed out. This one stays signed in.</p>

    <label class="label" for="pw-current">Current password</label>
    <input id="pw-current" class="field" type="password" autocomplete="current-password" bind:this={first} bind:value={current} disabled={busy} />

    <label class="label" for="pw-new">New password</label>
    <input id="pw-new" class="field" type="password" autocomplete="new-password" bind:value={next} disabled={busy}
      aria-describedby="pw-hint" />
    <p id="pw-hint" class="hint small" class:bad={short}>At least 6 characters.</p>

    <label class="label" for="pw-again">New password again</label>
    <input id="pw-again" class="field" type="password" autocomplete="new-password" bind:value={again} disabled={busy} />
    {#if mismatch}<p class="hint small bad">The two new passwords don't match.</p>{/if}

    {#if error}<p class="hint small bad" role="alert">{error}</p>{/if}
    <div class="row btns">
      <button type="button" class="btn" onclick={close} disabled={busy}>Cancel</button>
      <button type="submit" class="btn primary" disabled={!ready || busy}>{busy ? "Saving…" : "Change password"}</button>
    </div>
  </form>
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
  h2 { font-size: 1.3rem; }
  .body { margin: 0 0 0.3rem; color: var(--text-2); line-height: 1.5; font-size: 0.95rem; }
  .label { margin: 0.3rem 0 0 0.2rem; }
  .hint { margin: 0 0.2rem; color: var(--text-2); }
  .hint.bad { color: var(--bad); }
  .btns { justify-content: flex-end; gap: 0.6rem; margin-top: 0.5rem; }
</style>
