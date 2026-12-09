<!-- Toasts.svelte - short messages that slide up from the bottom.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fly } from "svelte/transition";
  import { flip } from "svelte/animate";
  import { backOut } from "svelte/easing";
  import { toasts } from "../lib/app.svelte.js";
</script>

<div class="toasts" role="status" aria-live="polite">
  {#each toasts as t (t.id)}
    <div class="toast glass {t.kind}" animate:flip={{ duration: 250 }} in:fly={{ y: 30, duration: 380, easing: backOut }} out:fly={{ y: 16, duration: 200 }}>{t.message}</div>
  {/each}
</div>

<style>
  .toasts { position: fixed; left: 50%; bottom: calc(1.4rem + env(safe-area-inset-bottom)); transform: translateX(-50%); z-index: 80; display: grid; gap: 0.5rem; justify-items: center; pointer-events: none; }
  .toast {
    position: relative; color: var(--text); padding: 0.7rem 1.15rem; border-radius: 999px; font-weight: 550; font-size: 0.92rem;
    max-width: min(90vw, 460px); text-align: center;
  }
  .toast.error { background: var(--bad); color: #fff; border-color: transparent; }
  @media (max-width: 760px) { .toasts { bottom: calc(var(--tabbar) + 1rem + env(safe-area-inset-bottom)); } }
</style>
