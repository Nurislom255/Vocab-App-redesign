<!-- VocabCard.svelte - "Your vocabulary" on Profile: about how many dictionary words the player knows,
     worked out from their game answers (server/vocab.js). The last result is kept on this device with its
     date, so opening Profile doesn't ask the server; Update gets a fresh one, at most once a day.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { onMount } from "svelte";
  import { api, attempt, session } from "../lib/app.svelte.js";

  const KEY = "va-vocab";
  let data = $state(null);          // { estimate, at, nextAt }
  let busy = $state(false);
  let now = $state(Date.now());

  function load() {
    try { const all = JSON.parse(localStorage.getItem(KEY) || "{}"); return all[session.user.id] || null; } catch { return null; }
  }
  function keep(d) {
    data = d; now = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify({ [session.user.id]: d })); } catch {}
  }

  onMount(() => {
    data = load();
    if (!data) api("/api/vocab").then(keep).catch(() => {});
    const t = setInterval(() => (now = Date.now()), 60000);
    return () => clearInterval(t);
  });

  async function update() {
    busy = true;
    const r = await attempt("/api/vocab/update", {});
    if (r) keep(r);
    busy = false;
  }

  const est = $derived(data?.estimate);
  const waitMs = $derived(data?.nextAt ? data.nextAt - now : 0);
  const fmt = (n) => n.toLocaleString("en-US");
  function ago(t) {
    const m = Math.round((now - t) / 60000);
    if (m < 1) return "just now";
    if (m < 60) return m + " min ago";
    const h = Math.round(m / 60);
    if (h < 24) return h + (h === 1 ? " hour ago" : " hours ago");
    const d = Math.round(h / 24);
    return d + (d === 1 ? " day ago" : " days ago");
  }
  const waitLabel = $derived(waitMs > 3600000 ? "in " + Math.round(waitMs / 3600000) + " h" : "in " + Math.max(1, Math.ceil(waitMs / 60000)) + " min");
</script>

<section class="card vocab" aria-labelledby="vocab-title">
  <h2 id="vocab-title">Your vocabulary</h2>

  {#if !est}
    <p class="muted">See about how many English words you know, worked out from your answers in games.</p>
  {:else if !est.ready}
    <p class="muted">Answer {est.need - est.answered} more different word{est.need - est.answered === 1 ? "" : "s"} in games to see your estimate.</p>
    <div class="track" role="progressbar" aria-valuemin="0" aria-valuemax={est.need} aria-valuenow={est.answered}>
      <span style="width: {Math.min(100, (est.answered / est.need) * 100)}%"></span>
    </div>
  {:else}
    <p class="big">about <b>{fmt(est.words)}</b> words</p>
    <p class="muted small">likely {fmt(est.low)}–{fmt(est.high)}, out of {fmt(est.total)} in the dictionary</p>
    <ul class="levels">
      {#each est.levels as l}
        <li>
          <span class="lv" title={l.level === "Rare" ? "Other Open English WordNet words, guessed from your C2 answers" : null}>{l.level}</span>
          <span class="track"><span style="width: {l.share * 100}%"></span></span>
          <span class="num">{fmt(l.known)}<small>&nbsp;/&nbsp;{fmt(l.size)}</small></span>
        </li>
      {/each}
    </ul>
    <p class="muted small">Based on {est.answered} words you've answered. Play more and it gets more exact.</p>
  {/if}

  <div class="foot">
    <span class="muted small">{data?.at ? "Updated " + ago(data.at) : ""}</span>
    {#if waitMs > 0}
      <button class="btn small" disabled>Update {waitLabel}</button>
    {:else}
      <button class="btn small primary" onclick={update} disabled={busy}>{est ? "Update" : "Work it out"}</button>
    {/if}
  </div>
</section>

<style>
  .vocab { padding: 1.1rem 1.2rem; margin-top: 1rem; display: grid; gap: 0.5rem; }
  h2 { margin: 0; font-size: 1.05rem; }
  p { margin: 0; }
  .big { font-size: 1.05rem; }
  .big b { font-family: var(--display); font-size: 2rem; letter-spacing: -0.01em; }
  .small { font-size: 0.82rem; }
  .levels { list-style: none; margin: 0.4rem 0; padding: 0; display: grid; gap: 0.45rem; }
  .levels li { display: grid; grid-template-columns: 2.6rem 1fr 7.5rem; align-items: center; gap: 0.6rem; }
  .lv { font-weight: 650; font-size: 0.85rem; color: var(--text-2); }
  .num { text-align: right; font-variant-numeric: tabular-nums; font-size: 0.88rem; }
  .num small { color: var(--text-3); }
  .track { display: block; height: 8px; border-radius: 99px; background: var(--fill-2, rgba(127, 127, 127, 0.18)); overflow: hidden; }
  .track > span { display: block; height: 100%; border-radius: inherit; background: var(--accent); transition: width 0.5s; }
  .foot { display: flex; align-items: center; justify-content: space-between; gap: 0.8rem; margin-top: 0.3rem; }
</style>
