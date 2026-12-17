<!-- PrefsSheet.svelte - a game's Preferences on Play (REDESIGN 3P.2): the choices a player changes rarely, saved
     as soon as they're picked. Also the game picker of Create a room (3P.4). A sheet from the bottom on phones, a panel in the middle on wider screens (like the
     rules sheet). Closes with Done, Escape or a tap outside it; focus goes back to the button that opened it.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { onMount, tick } from "svelte";
  import { fade, fly } from "svelte/transition";
  import { backOut, cubicOut } from "svelte/easing";

  let { open = $bindable(false), title, note = "", closeLabel = "Done", rules, children } = $props();
  let narrow = $state(false);
  let sheet = $state();
  let opener = null;

  $effect(() => {
    if (!open) return;
    opener = document.activeElement;
    tick().then(() => (sheet?.querySelector("button.on, button, input") || sheet)?.focus());
  });
  function close() {
    open = false;
    opener?.focus?.({ preventScroll: true });
  }
  // Escape closes the rules sheet first when it's open on top of this one: it marks the key as used, and this
  // checks once every listener has run (a microtask would run between listeners).
  function onKey(e) {
    if (open && e.key === "Escape") setTimeout(() => { if (open && !e.defaultPrevented) close(); });
  }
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

<svelte:window onkeydown={onKey} onhashchange={() => open && close()} />

{#if open}
  <div class="scrim" use:portal transition:fade={{ duration: 200 }} onclick={close} aria-hidden="true"></div>
  <div class="sheet" use:portal bind:this={sheet} role="dialog" aria-modal="true" aria-labelledby="prefs-title" tabindex="-1"
    in:fly={narrow ? { y: 400, duration: 380, easing: cubicOut } : { y: 16, duration: 300, easing: backOut }}
    out:fly={{ y: narrow ? 400 : 12, duration: 220 }}>
    {#if narrow}<span class="grab" aria-hidden="true"></span>{/if}
    <div class="head">
      <h2 id="prefs-title">{title}</h2>
      {#if rules}{@render rules()}{/if}
      <button class="done" onclick={close}>{closeLabel}</button>
    </div>
    {#if note}<p class="muted small note">{note}</p>{/if}
    <div class="body">{@render children()}</div>
  </div>
{/if}

<style>
  .scrim { position: fixed; inset: 0; z-index: 60; background: rgba(0, 0, 0, 0.35); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
  .sheet {
    position: fixed; z-index: 61; left: 50%; top: 50%; translate: -50% -50%; width: min(460px, calc(100vw - 2rem));
    max-height: min(80dvh, 680px); display: flex; flex-direction: column; gap: 0.8rem; overflow-y: auto;
    padding: 1.3rem 1.3rem 1.4rem; border-radius: 24px; background: var(--surface); color: var(--text);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35); border: 1px solid var(--line, rgba(127, 127, 127, 0.18)); font-family: var(--sans); font-size: 1rem;
  }
  .sheet:focus { outline: none; }
  @media (max-width: 700px) {
    .sheet { top: auto; bottom: 0; translate: -50% 0; width: min(560px, 100vw); max-height: 85dvh; border-radius: 24px 24px 0 0;
      padding: 0.6rem 1.2rem calc(1.3rem + env(safe-area-inset-bottom)); }
  }
  .grab { flex: none; width: 40px; height: 5px; border-radius: 3px; background: var(--text-3); opacity: 0.5; align-self: center; }
  .head { display: flex; align-items: center; gap: 0.6rem; }
  h2 { font-size: 1.25rem; flex: 1; min-width: 0; }
  .done { border: 0; background: none; color: var(--accent); font: inherit; font-weight: 600; padding: 0.3rem 0.2rem; cursor: pointer; }
  .note { margin: -0.4rem 0 0; }
  .body { display: grid; gap: 0.9rem; }
</style>
