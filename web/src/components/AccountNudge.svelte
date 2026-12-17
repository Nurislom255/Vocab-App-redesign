<!-- AccountNudge.svelte - asks a guest to create an account. Optional: it never blocks anything. Shown on a menu page
     once the guest has finished a game, then at most every 3 days, never during a game or over another sheet.
     "Don't show again" turns it off on this device (a guest lives on one device).
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { onMount, tick } from "svelte";
  import { fade, fly } from "svelte/transition";
  import { backOut, cubicOut } from "svelte/easing";
  import { session, route, go, searchUI, plural } from "../lib/app.svelte.js";
  import { notices, onMenu } from "../lib/notices.svelte.js";
  import { feedbackUI } from "../lib/feedback.svelte.js";
  import Icon from "../lib/Icon.svelte";

  const EVERY = 3 * 24 * 60 * 60 * 1000;
  const key = (id) => "va-account-nudge-" + id;     // "never", or when it may show next (ms)
  let open = $state(false), narrow = $state(false), createBtn = $state();

  function due(u) {
    try {
      const v = localStorage.getItem(key(u.id));
      return v !== "never" && Date.now() >= Number(v || 0);
    } catch { return false; }
  }
  function later(value) { try { localStorage.setItem(key(session.user.id), String(value)); } catch { /* private mode */ } }

  // Re-checked on every page change and whenever the user's numbers change (after a game).
  $effect(() => {
    const u = session.user;
    const ready = u?.guest && u.gamesPlayed > 0 && u.unlocked.length && onMenu() && route.name !== "profile"
      && !notices.list.length && !feedbackUI.open && !searchUI.open;
    if (!ready || open || !due(u)) return;
    later(Date.now() + EVERY);     // counted as shown now, so leaving without a choice still waits 3 days
    open = true;
    tick().then(() => createBtn?.focus());
  });
  $effect(() => { if (!session.user?.guest) open = false; });

  function close(value) { if (value) later(value); open = false; }
  function create() { close(); go("#/profile"); }
  function signIn() { close(); go("#/profile/signin"); }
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

  const progress = $derived.by(() => {
    const u = session.user;
    if (!u) return "";
    const parts = [];
    if (u.totalXp) parts.push(u.totalXp.toLocaleString() + " XP");
    if (u.coins) parts.push(plural(u.coins, "coin"));
    if (u.streak > 1) parts.push("a " + u.streak + "-day streak");
    return parts.length > 1 ? parts.slice(0, -1).join(", ") + " and " + parts.at(-1) : parts[0] || "";
  });
</script>

<svelte:window onkeydown={onKey} />

{#if open && session.user}
  <div class="scrim" use:portal transition:fade={{ duration: 200 }} onclick={() => close()} aria-hidden="true"></div>
  <div class="sheet" use:portal role="dialog" aria-modal="true" aria-labelledby="nudge-title"
    in:fly={narrow ? { y: 400, duration: 380, easing: cubicOut } : { y: 16, duration: 300, easing: backOut }}
    out:fly={{ y: narrow ? 400 : 12, duration: 220 }}>
    {#if narrow}<span class="grab" aria-hidden="true"></span>{/if}
    <div class="head">
      <h2 id="nudge-title">Create an account to use more features</h2>
      <button class="x" onclick={() => close()} aria-label="Not now"><Icon name="x" size={18} stroke={2.2} /></button>
    </div>
    <p class="muted lead">You're playing as a guest{progress ? ", with " + progress : ""}. It's optional, and free.</p>
    <ul>
      <li><Icon name="lock" size={18} /><span><b>Keep your progress.</b> A guest unused for 30 days is removed with everything in it.</span></li>
      <li><Icon name="trophy" size={18} /><span><b>Appear in Ranks.</b> Guests aren't on the leaderboards.</span></li>
      <li><Icon name="phone" size={18} /><span><b>Play on any device.</b> Sign in on your phone and laptop with the same progress.</span></li>
      <li><Icon name="key" size={18} /><span><b>Never get locked out.</b> A recovery code resets your password if you forget it.</span></li>
    </ul>
    <div class="btns">
      <button class="btn primary big" bind:this={createBtn} onclick={create}>Create account</button>
      <button class="btn big" onclick={signIn}>I have an account</button>
    </div>
    <div class="row quiet">
      <button class="link" onclick={() => close()}>Not now</button>
      <button class="link" onclick={() => close("never")}>Don't show again</button>
    </div>
  </div>
{/if}

<style>
  .scrim { position: fixed; inset: 0; z-index: 70; background: rgba(0, 0, 0, 0.35); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
  .sheet {
    position: fixed; z-index: 71; left: 50%; top: 50%; translate: -50% -50%; width: min(440px, calc(100vw - 2rem));
    max-height: 92dvh; overflow-y: auto; display: flex; flex-direction: column; gap: 0.7rem; padding: 1.3rem 1.4rem 1rem;
    border-radius: 24px; background: var(--surface); color: var(--text); box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);
    border: 1px solid var(--line, rgba(127, 127, 127, 0.18)); font-family: var(--sans); font-size: 1rem;
  }
  @media (max-width: 700px) {
    .sheet { top: auto; bottom: 0; translate: -50% 0; width: min(560px, 100vw); border-radius: 24px 24px 0 0;
      padding: 0.6rem 1.2rem calc(0.8rem + env(safe-area-inset-bottom)); }
  }
  .grab { width: 40px; height: 5px; border-radius: 3px; background: var(--text-3); opacity: 0.5; align-self: center; }
  .head { display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; }
  h2 { font-size: 1.3rem; line-height: 1.25; margin: 0; }
  .x { display: grid; place-items: center; width: 34px; height: 34px; flex: none; border: 0; border-radius: 50%; background: var(--fill); color: var(--text-2); cursor: pointer; }
  .x:hover { color: var(--text); }
  .lead { margin: -0.2rem 0 0; line-height: 1.45; }
  ul { list-style: none; margin: 0.2rem 0; padding: 0; display: grid; gap: 0.75rem; }
  li { display: flex; gap: 0.75rem; align-items: flex-start; line-height: 1.4; color: var(--text-2); font-size: 0.95rem; }
  li :global(svg) { flex: none; margin-top: 0.1rem; color: var(--accent); }
  li b { color: var(--text); font-weight: 650; }
  .btns { display: grid; gap: 0.5rem; margin-top: 0.4rem; }
  .btns .btn { width: 100%; justify-content: center; }
  .quiet { justify-content: space-between; gap: 1rem; padding: 0 0.2rem; }
  .link { border: 0; background: none; padding: 0.4rem 0; font: inherit; font-size: 0.88rem; color: var(--text-2); cursor: pointer; }
  .link:hover { color: var(--text); text-decoration: underline; text-underline-offset: 3px; }
</style>
