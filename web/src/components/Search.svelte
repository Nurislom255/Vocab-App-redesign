<!-- Search.svelte - the search dialog around SearchPanel.
     Opens from the search button next to the coins, or Ctrl/⌘ + K (also "/" outside text fields).
     On Home the search field is in the page, so there the keys focus that field instead and the corner button is hidden.
     Off during games and lesson tests (App.svelte doesn't mount it there), so it can't look up answers.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fade } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import SearchPanel from "./SearchPanel.svelte";
  import { searchUI } from "../lib/app.svelte.js";

  let lastFocus;

  $effect(() => {
    if (searchUI.open) {
      lastFocus = document.activeElement;
      document.body.style.overflow = "hidden";
    }
  });

  function close() {
    searchUI.open = false;
    document.body.style.overflow = "";
    lastFocus?.focus?.();
  }

  // The field on Home, when it's on screen.
  const inlineField = () => document.querySelector('[data-search-field="inline"]');

  function open() {
    const f = inlineField();
    if (f) { f.focus(); f.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
    else searchUI.open = true;
  }

  // Ctrl/⌘ + K anywhere; "/" when not typing in a field.
  function onGlobalKey(e) {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
    if (e.key === "Escape" && searchUI.open && !typing) { e.preventDefault(); close(); }
    else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); searchUI.open ? close() : open(); }
    else if (e.key === "/" && !typing && !searchUI.open) { e.preventDefault(); open(); }
  }

  // Opening: a small drop and grow, transform and opacity only (smooth on the GPU). The dialog is centred
  // with margins, not a transform, so this transform has nothing to fight with.
  function pop(node, { duration }) {
    return { duration, easing: cubicOut, css: (t) => `opacity: ${t}; transform: translateY(${(1 - t) * -12}px) scale(${0.965 + 0.035 * t})` };
  }

  function portal(node) {
    document.body.appendChild(node);
    return { destroy: () => node.remove() };
  }
</script>

<svelte:window onkeydown={onGlobalKey} onhashchange={() => searchUI.open && close()} />

{#if searchUI.open}
  <div class="scrim" use:portal transition:fade={{ duration: 220 }} onclick={close} aria-hidden="true"></div>
  <div class="dialog" use:portal role="dialog" aria-modal="true" aria-label="Search words"
    in:pop={{ duration: 280 }} out:pop={{ duration: 160 }}>
    <SearchPanel onclose={close} />
  </div>
{/if}

<style>
  .scrim { position: fixed; inset: 0; z-index: 90; background: rgba(0, 0, 0, 0.35); }
  .dialog {
    position: fixed; z-index: 91; left: 0; right: 0; margin: 0 auto; top: max(9vh, 56px);
    width: min(720px, calc(100vw - 24px)); max-height: min(540px, 80vh); display: flex; flex-direction: column;
    border-radius: 20px; overflow: hidden; transform-origin: 50% 0; will-change: transform, opacity;
    background: var(--surface);         /* solid: reading a definition over the page behind it is hard */
    border: 0.5px solid var(--line-2);
    box-shadow: 0 24px 70px rgba(0, 0, 0, 0.35), 0 4px 14px rgba(0, 0, 0, 0.18);
  }
  @media (max-width: 720px) {
    .dialog { top: calc(10px + env(safe-area-inset-top)); max-height: calc(100dvh - 20px - env(safe-area-inset-top)); height: calc(100dvh - 20px - env(safe-area-inset-top)); }
  }
</style>
