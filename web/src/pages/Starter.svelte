<!-- Starter.svelte - pick up to 2 free libraries on the first visit.
     (Choosing a major and year comes with the new course content.)
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fly, scale } from "svelte/transition";
  import { backOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import { resource, attempt, refreshUser, toast } from "../lib/app.svelte.js";

  const lib = resource("/api/library");
  let picked = $state([]);
  const firstYear = $derived(lib.data ? lib.data.subjects.filter((s) => s.year === 1) : []);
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
  <header class="page-head">
    <h1>Pick your first two libraries</h1>
    <p class="muted">They're free. You'll earn coins in games to unlock the rest.</p>
  </header>
  <div class="grid">
    {#if lib.loading && !lib.data}
      {#each Array(6) as _}<div class="sk" style="height: 92px"></div>{/each}
    {:else}
      {#each firstYear as s, i (s.id)}
        <button class="card pressable pick" class:on={picked.includes(s.id)} onclick={() => toggle(s.id)}
          in:fly={{ y: 14, duration: 420, delay: i * 50 }}>
          <span class="name">{s.name}</span>
          <span class="muted small">{s.words} words · semester {s.semester}</span>
          {#if picked.includes(s.id)}<span class="tick" in:scale={{ duration: 350, easing: backOut }}><Icon name="check" size={16} stroke={2.6} /></span>{/if}
        </button>
      {/each}
    {/if}
  </div>
  <div class="go">
    <button class="btn primary big" disabled={!picked.length} onclick={done}>
      {picked.length ? "Start with " + picked.length + (picked.length === 1 ? " library" : " libraries") : "Pick a library"}
    </button>
  </div>
</div>

<style>
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap: 0.9rem; }
  .pick { position: relative; text-align: left; display: grid; gap: 0.3rem; border: 0; outline: 2px solid transparent; transition: outline-color 0.2s, transform 0.35s var(--spring), box-shadow 0.25s; }
  .pick.on { outline-color: var(--accent); }
  .name { font-weight: 600; padding-right: 1.8rem; }
  .tick { position: absolute; top: 0.9rem; right: 0.9rem; width: 26px; height: 26px; border-radius: 50%; background: var(--accent); color: #fff; display: grid; place-items: center; }
  .go { display: flex; justify-content: flex-end; margin-top: 1.6rem; }
</style>
