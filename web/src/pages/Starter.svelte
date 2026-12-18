<!-- Starter.svelte - the first visit (REDESIGN 3.13): pick your major, then up to 2 free libraries from your
     major's first-year courses.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import Icon from "../lib/Icon.svelte";
  import { resource, attempt, refreshUser, toast, session, MAJORS, chooseMajor, courseWhen } from "../lib/app.svelte.js";

  let lib = $state(resource("/api/library"));
  let picked = $state([]);
  let picking = $state(false);
  const major = $derived(session.user?.major);
  const firstYear = $derived(lib.data ? lib.data.subjects.filter((s) => s.mine && s.year === 1) : []);

  async function pickMajor(m) {
    picking = true;
    if (await chooseMajor(m)) { picked = []; lib = resource("/api/library"); }
    picking = false;
  }
  function toggle(id) {
    if (picked.includes(id)) picked = picked.filter((x) => x !== id);
    else if (picked.length < 2) picked = [...picked, id];
    else toast("You can pick 2 for free. Unlock others with coins later.");
  }
  async function done() {
    if (await attempt("/api/starter", { subjects: picked })) { await refreshUser(); location.hash = "#/"; }
  }
</script>

<div class="page narrow">
  {#if !major}
    <header class="page-head">
      <h1>Which major are you in?</h1>
      <p class="muted">We'll show your major's courses first. You can change it later in Settings.</p>
    </header>
    <div class="group">
      {#each MAJORS as [m, label] (m)}
        <button class="g-row" disabled={picking} onclick={() => pickMajor(m)}>
          <span class="grow"><b>{label}</b></span>
          <Icon name="chevron" size={18} />
        </button>
      {/each}
    </div>
  {:else}
    <header class="page-head">
      <h1>Pick your first two libraries</h1>
      <p class="muted">They're free. You'll earn coins in games to unlock the rest.</p>
    </header>
    <div class="group">
      {#if lib.loading && !lib.data}
        {#each Array(3) as _}<div class="g-row"><div class="sk" style="height: 40px; flex: 1"></div></div>{/each}
      {:else}
        {#each firstYear as s (s.id)}
          <button class="g-row pick" class:on={picked.includes(s.id)} onclick={() => toggle(s.id)} aria-pressed={picked.includes(s.id)}>
            <span class="tile sm t-blue"><Icon name="book" size={18} /></span>
            <span class="p-text"><span class="when">{courseWhen(s)}</span><b>{s.name}</b><span class="muted small">{s.words} words</span></span>
            <span class="check" aria-hidden="true">{#if picked.includes(s.id)}<Icon name="check" size={15} stroke={2.6} />{/if}</span>
          </button>
        {/each}
      {/if}
    </div>
    <div class="go">
      <button class="btn primary big" disabled={!picked.length} onclick={done}>
        {picked.length ? "Start with " + picked.length + (picked.length === 1 ? " library" : " libraries") : "Pick a library"}
      </button>
    </div>
  {/if}
</div>

<style>
  .grow { flex: 1; }
  .g-row > :global(svg) { color: var(--text-3); }
  .p-text { flex: 1; display: grid; gap: 0.1rem; min-width: 0; }
  .check { width: 24px; height: 24px; flex: none; border-radius: 50%; border: 2px solid var(--text-3); display: grid; place-items: center; color: #fff; }
  .pick.on .check { border-color: var(--accent); background: var(--accent); }
  .go { display: flex; justify-content: flex-end; margin-top: 1.6rem; }
</style>
