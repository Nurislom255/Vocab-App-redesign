<!-- RulesInfo.svelte - the ⓘ next to a page title. It opens a sheet with the page's full rules ("How it works"),
     so pages don't carry long descriptions. With `firstVisit`, the sheet opens by itself the first time the player
     visits the page; after "Got it" only the ⓘ remains (remembered on this device).
     Use: <h1>Matching <RulesInfo id="matching" title="How Matching works" firstVisit>…rules…</RulesInfo></h1>
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { onMount } from "svelte";
  import { fade, fly, scale } from "svelte/transition";
  import { backOut, cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";

  let { id, title, firstVisit = false, children } = $props();
  const KEY = "va-rules-seen";
  let open = $state(false);
  let okBtn = $state();
  let narrow = $state(false);

  const seen = () => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; } };
  function markSeen() {
    const list = seen();
    if (!list.includes(id)) localStorage.setItem(KEY, JSON.stringify([...list, id]));
  }
  async function show() { open = true; await Promise.resolve(); okBtn?.focus(); }
  function close() { open = false; markSeen(); }
  // preventDefault tells a sheet underneath (Preferences) that this Escape was used.
  function onKey(e) { if (open && e.key === "Escape") { e.preventDefault(); close(); } }
  // The sheet is moved to <body>, so no page layer (or the phone tab bar) can sit on top of it.
  function portal(node) {
    document.body.appendChild(node);
    return { destroy() { node.remove(); } };
  }

  onMount(() => {
    // The layout itself follows the window in CSS; this only picks the slide direction and the grab handle.
    const mq = matchMedia("(max-width: 700px)");
    const set = () => (narrow = mq.matches);
    set(); mq.addEventListener("change", set);
    if (firstVisit && !seen().includes(id)) setTimeout(show, 350);   // after the page has slid in
    return () => mq.removeEventListener("change", set);
  });
</script>

<svelte:window onkeydown={onKey} onhashchange={() => open && close()} />

<button class="info" onclick={show} aria-label={title} title={title}><Icon name="info" size={18} stroke={2} /></button>

{#if open}
  <div class="scrim" use:portal transition:fade={{ duration: 200 }} onclick={close} aria-hidden="true"></div>
  <div class="sheet" use:portal role="dialog" aria-modal="true" aria-labelledby="rules-{id}"
    in:fly={narrow ? { y: 400, duration: 380, easing: cubicOut } : { y: 16, duration: 300, easing: backOut }}
    out:fly={{ y: narrow ? 400 : 12, duration: 220 }}>
    {#if narrow}<span class="grab" aria-hidden="true"></span>{/if}
    <h2 id="rules-{id}">{title}</h2>
    <div class="body">{@render children()}</div>
    <button class="btn primary big" bind:this={okBtn} onclick={close}>Got it</button>
  </div>
{/if}

<style>
  .info {
    display: inline-grid; place-items: center; width: 30px; height: 30px; flex: none;
    border-radius: 50%; border: 0; background: var(--fill); color: var(--text-2); transition: background 0.2s, color 0.2s, transform 0.3s var(--spring);
  }
  .info:hover { color: var(--accent); background: var(--accent-soft); }
  .info:active { transform: scale(0.9); }

  .scrim { position: fixed; inset: 0; z-index: 60; background: rgba(0, 0, 0, 0.35); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
  .sheet {
    position: fixed; z-index: 61; left: 50%; top: 50%; translate: -50% -50%; width: min(480px, calc(100vw - 2rem));
    max-height: min(80dvh, 720px); display: flex; flex-direction: column; gap: 0.9rem;
    padding: 1.4rem 1.4rem 1.2rem; border-radius: 24px; text-align: left; background: var(--surface); color: var(--text);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35); border: 1px solid var(--line, rgba(127, 127, 127, 0.18)); font-family: var(--sans); font-size: 1rem; font-weight: 400;
  }
  /* Phones: a sheet from the bottom, never wider than a phone. */
  @media (max-width: 700px) {
    .sheet { top: auto; bottom: 0; translate: -50% 0; width: min(560px, 100vw); max-height: 85dvh; border-radius: 24px 24px 0 0;
      padding: 0.6rem 1.2rem calc(1.1rem + env(safe-area-inset-bottom)); }
  }
  .grab { flex: none; width: 40px; height: 5px; border-radius: 3px; background: var(--text-3); opacity: 0.5; align-self: center; }
  h2, .sheet > .btn { flex: none; }
  h2 { font-size: 1.3rem; }
  .body { flex: 1 1 auto; min-height: 0; overflow-y: auto; color: var(--text-2); line-height: 1.5; font-size: 0.95rem; display: grid; gap: 0.8rem; align-content: start; }
  .body :global(h3) { font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-3); margin: 0.3rem 0 -0.4rem; }
  .body :global(ul) { margin: 0; padding-left: 1.1rem; display: grid; gap: 0.35rem; }
  .body :global(b) { color: var(--text); font-weight: 650; }
  .body :global(p) { margin: 0; }
</style>
