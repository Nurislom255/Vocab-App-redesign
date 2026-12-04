<!-- Welcome.svelte - first visit: choose a name and start as a guest.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fly } from "svelte/transition";
  import { backOut, cubicOut } from "svelte/easing";
  import { attempt, signedIn } from "../lib/app.svelte.js";

  let name = $state("");
  let busy = $state(false);
  async function start(e) {
    e.preventDefault();
    if (name.trim().length < 2) return;
    busy = true;
    const r = await attempt("/api/guest", { name });
    busy = false;
    if (r) signedIn(r.token, r.user);
  }
</script>

<section class="welcome">
  <form class="box" onsubmit={start}>
    <span class="mark" in:fly={{ y: -20, duration: 700, easing: backOut }}>V</span>
    <h1 in:fly={{ y: 16, duration: 600, delay: 80, easing: cubicOut }}>Learn the words of your engineering courses</h1>
    <p class="muted lead" in:fly={{ y: 16, duration: 600, delay: 160, easing: cubicOut }}>
      Course vocabulary and a 30,000-word dictionary, with quick games to play alone or with friends.
    </p>
    <div class="ask" in:fly={{ y: 16, duration: 600, delay: 240, easing: cubicOut }}>
      <label class="label" for="w-name">What should we call you?</label>
      <input id="w-name" class="field" bind:value={name} maxlength="20" placeholder="Your name" autocomplete="nickname" />
      <button class="btn primary big" type="submit" disabled={busy || name.trim().length < 2}>Get started</button>
      <p class="muted small">You start as a guest. Create an account later to keep your progress. <a href="#/profile">Sign in</a></p>
    </div>
  </form>
</section>

<style>
  .welcome { min-height: 100dvh; display: grid; place-items: center; padding: 2rem 1.2rem; }
  .box { width: min(440px, 100%); display: grid; gap: 0.9rem; text-align: center; }
  .mark { width: 72px; height: 72px; margin: 0 auto 0.6rem; border-radius: 20px; background: var(--accent); color: #fff; display: grid; place-items: center; font-family: var(--serif); font-size: 2.3rem; box-shadow: 0 12px 30px color-mix(in srgb, var(--accent) 35%, transparent); }
  h1 { font-size: clamp(1.9rem, 6vw, 2.5rem); }
  .lead { font-size: 1.08rem; }
  .ask { display: grid; gap: 0.7rem; text-align: left; margin-top: 1rem; }
  .ask .btn { width: 100%; }
  .ask p { text-align: center; }
</style>
