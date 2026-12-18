<!-- Store.svelte - spend coins on how you look (REDESIGN 3.16c-e): avatar color and picture, frame, name color, win
     effect, and badges (earned ones to show, Store ones to buy). Opened from the coin pill, Profile and Settings.
     Tap something you own to use it; tap something else to see its price, then Buy. Guests use free items only.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fly, slide } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import Avatar from "../components/Avatar.svelte";
  import NameTag from "../components/NameTag.svelte";
  import { session, api, toast, refreshUser, invalidate } from "../lib/app.svelte.js";
  import { playWin } from "../lib/winEffect.svelte.js";

  const TABS = [["avatar", "Avatar"], ["frame", "Frame"], ["name", "Name color"], ["nfx", "Name effect"], ["effect", "Win effect"], ["badges", "Badges"]];
  let { args = [] } = $props();
  // #/store/badges (from Profile) opens on that tab.
  let tab = $state(TABS.some(([id]) => id === args[0]) ? args[0] : "avatar");
  let data = $state(null), failed = $state(null), busy = $state(false);
  let chosen = $state(null);          // an item not owned yet, waiting for Buy

  async function load() {
    failed = null;
    try { data = await api("/api/store"); } catch (e) { failed = e.message; }
  }
  load();

  const byKind = (k) => (data ? data.items.filter((i) => i.kind === k) : []);
  const inUse = (i) => data && data.using[i.kind] === i.id;
  const priceLabel = (i) => (i.price ? i.price.toLocaleString() : "Free");

  async function apply(r) {
    data = r;
    await refreshUser().catch(() => {});
    invalidate("/api/leaderboard");
  }
  async function useItem(kind, id) {
    if (busy) return;
    busy = true;
    try { await apply(await api("/api/store/use", { kind, id })); } catch (e) { toast(e.message, "error"); }
    busy = false;
  }
  function tap(i) {
    if (i.owned) { chosen = null; if (!inUse(i)) useItem(i.kind, i.id); return; }
    chosen = chosen?.id === i.id ? null : i;
  }
  async function buy() {
    if (!chosen || busy) return;
    const i = chosen;
    busy = true;
    try {
      let r = await api("/api/store/buy", { id: i.id });
      if (i.kind !== "badge") r = await api("/api/store/use", { kind: i.kind, id: i.id });
      await apply(r);
      chosen = null;
      toast(i.label + (i.kind === "badge" ? " is yours. Show it from Badges." : " is yours."));
    } catch (e) { toast(e.message, "error"); }
    busy = false;
  }
  async function toggleBadge(b) {
    if (!b.earnedAt || busy) return;
    const shown = data.badges.filter((x) => x.shown).map((x) => x.id);
    const next = b.shown ? shown.filter((id) => id !== b.id) : [...shown, b.id];
    if (next.length > 3) { toast("You can show up to 3 badges. Hide one first."); return; }
    busy = true;
    try { await apply(await api("/api/store/use", { badges: next })); } catch (e) { toast(e.message, "error"); }
    busy = false;
  }
  $effect(() => { tab; chosen = null; });

  const u = $derived(session.user);
  const earned = $derived(data ? data.badges.filter((b) => b.earnedAt) : []);
  const notYet = $derived(data ? data.badges.filter((b) => !b.earnedAt) : []);
  const fmtDate = (t) => new Date(t).toLocaleDateString([], { day: "numeric", month: "short", year: "numeric" });
</script>

<div class="page narrow store">
  <a class="back mobile-only" href="#/profile"><Icon name="back" size={20} />Profile</a>
  <header class="page-head"><h1>Store</h1></header>

  {#if failed}
    <div class="card empty"><p>Couldn't open the Store. {failed}</p><button class="btn" onclick={load}>Try again</button></div>
  {:else if !data}
    <div class="sk" style="height: 7rem; border-radius: 22px"></div>
  {:else}
    <section class="preview card" in:fly={{ y: 10, duration: 360, easing: cubicOut }}>
      <Avatar name={u.name} look={data.look} size={64} />
      <div class="pv-text">
        <b class="pv-name"><NameTag name={u.name} look={data.look} /></b>
        <span class="muted small">This is how others see you in Ranks and game rooms.</span>
      </div>
    </section>
    {#if data.guest}
      <p class="guest muted small"><Icon name="lock" size={15} /><span>Guests can use the free items. <a href="#/profile">Create an account</a> to buy the rest; a guest unused for 30 days is removed with everything it owns.</span></p>
    {/if}

    <div class="tabs" role="tablist" aria-label="Store sections">
      {#each TABS as [id, label]}
        <button role="tab" aria-selected={tab === id} class:on={tab === id} onclick={() => (tab = id)}>{label}</button>
      {/each}
    </div>

    {#if tab === "avatar"}
      <h3 class="section-title">Color</h3>
      <div class="grid swatches">
        {#each byKind("color") as i (i.id)}
          <button class="item sw" class:on={inUse(i)} class:sel={chosen?.id === i.id} onclick={() => tap(i)} aria-label="{i.label}{i.owned ? '' : ', ' + i.price + ' coins'}" aria-pressed={inUse(i)}>
            <span class="dot" style="background:{i.value}">{#if inUse(i)}<Icon name="check" size={16} stroke={3} />{/if}</span>
            <span class="lbl">{i.label}</span>
            {#if !i.owned}<span class="price"><Icon name="coin" size={12} />{priceLabel(i)}</span>{/if}
          </button>
        {/each}
      </div>
      <h3 class="section-title">Picture</h3>
      <div class="grid pics">
        <button class="item pic" class:on={!data.using.icon} onclick={() => { chosen = null; if (data.using.icon) useItem("icon", null); }} aria-pressed={!data.using.icon}>
          <Avatar name={u.name} look={{ ...data.look, icon: null, frame: null }} size={44} />
          <span class="lbl">Initial</span>
        </button>
        {#each byKind("icon") as i (i.id)}
          <button class="item pic" class:on={inUse(i)} class:sel={chosen?.id === i.id} onclick={() => tap(i)} aria-label="{i.label}{i.owned ? '' : ', ' + i.price + ' coins'}" aria-pressed={inUse(i)}>
            <Avatar name={u.name} look={{ ...data.look, icon: i.value, frame: null }} size={44} />
            <span class="lbl">{i.label}</span>
            {#if !i.owned}<span class="price"><Icon name="coin" size={12} />{priceLabel(i)}</span>{/if}
          </button>
        {/each}
      </div>
    {:else if tab === "frame"}
      <div class="grid pics">
        <button class="item pic" class:on={!data.using.frame} onclick={() => { chosen = null; if (data.using.frame) useItem("frame", null); }} aria-pressed={!data.using.frame}>
          <Avatar name={u.name} look={{ ...data.look, frame: null }} size={48} />
          <span class="lbl">No frame</span>
        </button>
        {#each byKind("frame") as i (i.id)}
          <button class="item pic" class:on={inUse(i)} class:sel={chosen?.id === i.id} onclick={() => tap(i)} aria-pressed={inUse(i)}>
            <Avatar name={u.name} look={{ ...data.look, frame: i.value }} size={48} />
            <span class="lbl">{i.label}</span>
            {#if !i.owned}<span class="price"><Icon name="coin" size={12} />{priceLabel(i)}</span>{/if}
          </button>
        {/each}
      </div>
    {:else if tab === "name"}
      <div class="list card">
        <button class="row" class:on={!data.using.name} onclick={() => { chosen = null; if (data.using.name) useItem("name", null); }} aria-pressed={!data.using.name}>
          <span class="nm">{u.name}</span><span class="muted small grow">Normal</span>
          {#if !data.using.name}<Icon name="check" size={18} stroke={2.6} />{/if}
        </button>
        {#each byKind("name") as i (i.id)}
          <button class="row" class:on={inUse(i)} class:sel={chosen?.id === i.id} onclick={() => tap(i)} aria-pressed={inUse(i)}>
            <span class="nm" style="color:{i.value}">{u.name}</span><span class="muted small grow">{i.label}</span>
            {#if inUse(i)}<Icon name="check" size={18} stroke={2.6} />{:else if !i.owned}<span class="price"><Icon name="coin" size={12} />{priceLabel(i)}</span>{/if}
          </button>
        {/each}
      </div>
    {:else if tab === "nfx"}
      <p class="muted small hint">Shown on your name in Ranks and games, with your name color.</p>
      <div class="list card">
        <button class="row" class:on={!data.using.nfx} onclick={() => { chosen = null; if (data.using.nfx) useItem("nfx", null); }} aria-pressed={!data.using.nfx}>
          <span class="fx-pv"><NameTag name={u.name} look={{ ...data.look, nfx: null, badges: [] }} level={false} /></span><span class="muted small grow">None</span>
          {#if !data.using.nfx}<Icon name="check" size={18} stroke={2.6} />{/if}
        </button>
        {#each byKind("nfx") as i (i.id)}
          <button class="row" class:on={inUse(i)} class:sel={chosen?.id === i.id} onclick={() => tap(i)} aria-pressed={inUse(i)}>
            <span class="fx-pv"><NameTag name={u.name} look={{ ...data.look, nfx: i.value, badges: [] }} level={false} /></span><span class="muted small grow">{i.label}</span>
            {#if inUse(i)}<Icon name="check" size={18} stroke={2.6} />{:else if !i.owned}<span class="price"><Icon name="coin" size={12} />{priceLabel(i)}</span>{/if}
          </button>
        {/each}
      </div>
    {:else if tab === "effect"}
      <p class="muted small hint">Plays on the results screen when you win a game.</p>
      <div class="list card">
        {#each byKind("effect") as i (i.id)}
          <div class="row" class:on={inUse(i)} class:sel={chosen?.id === i.id}>
            <button class="row-main" onclick={() => tap(i)} aria-pressed={inUse(i)}>
              <span class="nm">{i.label}</span>
              {#if inUse(i)}<span class="muted small grow">In use</span>{:else if i.owned}<span class="muted small grow">Tap to use</span>{:else}<span class="grow"></span><span class="price"><Icon name="coin" size={12} />{priceLabel(i)}</span>{/if}
            </button>
            <button class="btn small" onclick={() => playWin(i.value)}>Preview</button>
          </div>
        {/each}
      </div>
    {:else}
      <p class="muted small hint">Badges you earn by playing, and a few from the Store. Pick up to 3 to show next to your name.</p>
      {#if earned.length}
        <div class="list card">
          {#each earned as b (b.id)}
            <button class="row" class:on={b.shown} onclick={() => toggleBadge(b)} aria-pressed={b.shown}>
              <span class="bi on-b"><Icon name={b.icon} size={18} /></span>
              <span class="grow"><span class="nm">{b.label}</span><br /><span class="muted small">{b.store ? "Bought" : "Earned"} {fmtDate(b.earnedAt)}</span></span>
              <span class="muted small">{b.shown ? "Shown" : "Show"}</span>
              <span class="tick" class:shown={b.shown}>{#if b.shown}<Icon name="check" size={14} stroke={3} />{/if}</span>
            </button>
          {/each}
        </div>
      {/if}
      <h3 class="section-title">Not earned yet</h3>
      <div class="list card">
        {#each notYet as b (b.id)}
          {@const i = data.items.find((x) => x.id === "badge:" + b.id)}
          {#if b.store}
            <button class="row" class:sel={chosen?.id === i.id} onclick={() => tap(i)}>
              <span class="bi"><Icon name={b.icon} size={18} /></span>
              <span class="grow"><span class="nm">{b.label}</span><br /><span class="muted small">Store badge</span></span>
              <span class="price"><Icon name="coin" size={12} />{priceLabel(i)}</span>
            </button>
          {:else}
            <div class="row dim">
              <span class="bi"><Icon name={b.icon} size={18} /></span>
              <span class="grow"><span class="nm">{b.label}</span></span>
              <Icon name="lock" size={15} />
            </div>
          {/if}
        {/each}
      </div>
    {/if}
  {/if}
</div>

{#if chosen}
  <div class="buybar glass" transition:slide={{ duration: 220 }}>
    <div class="bb-text">
      <b>{chosen.label}</b>
      <span class="muted small"><Icon name="coin" size={13} />{chosen.price.toLocaleString()} coins{#if data && !data.guest && data.coins < chosen.price} · you have {data.coins.toLocaleString()}{/if}</span>
    </div>
    {#if data?.guest}
      <a class="btn primary" href="#/profile">Create account to buy</a>
    {:else}
      <button class="btn" onclick={() => (chosen = null)} disabled={busy}>Cancel</button>
      <button class="btn primary" onclick={buy} disabled={busy || data.coins < chosen.price}>{busy ? "Buying…" : chosen.kind === "badge" ? "Buy" : "Buy and use"}</button>
    {/if}
  </div>
{/if}

<style>
  .store { padding-bottom: 7rem; }
  .fx-pv { min-width: 9rem; font-weight: 650; font-size: 1.05rem; padding: 0.35rem 0; }
  .preview { display: flex; align-items: center; gap: 1.1rem; padding: 1.1rem 1.2rem; }
  .pv-text { display: grid; gap: 0.25rem; min-width: 0; }
  .pv-name { font-size: 1.2rem; }
  .guest { display: flex; gap: 0.45rem; align-items: flex-start; margin: 0.8rem 0.2rem 0; line-height: 1.45; }
  .guest :global(svg) { flex: none; margin-top: 0.15rem; }

  .tabs { display: flex; gap: 0.3rem; margin: 1.2rem 0 0.4rem; overflow-x: auto; scrollbar-width: none; border-bottom: 1px solid var(--line); }
  .tabs button { flex: none; border: 0; background: none; font: inherit; font-weight: 560; font-size: 0.93rem; color: var(--text-2);
    padding: 0.65rem 0.75rem; cursor: pointer; border-bottom: 2px solid transparent; margin-bottom: -1px; }
  .tabs button.on { color: var(--text); border-bottom-color: var(--accent); }
  .tabs button:not(.on):hover { color: var(--text); }
  .hint { margin: 0.9rem 0.2rem 0.6rem; }

  .grid { display: grid; gap: 0.4rem; }
  .swatches { grid-template-columns: repeat(auto-fill, minmax(5.2rem, 1fr)); }
  .pics { grid-template-columns: repeat(auto-fill, minmax(5.8rem, 1fr)); margin-top: 0.4rem; }
  .item { display: grid; justify-items: center; gap: 0.35rem; padding: 0.7rem 0.3rem 0.6rem; border: 1.5px solid transparent; border-radius: 16px;
    background: none; color: inherit; font: inherit; cursor: pointer; transition: background 0.15s, border-color 0.15s; }
  .item:hover { background: var(--fill); }
  .item.on { border-color: var(--accent); background: var(--accent-soft); }
  .item.sel { border-color: var(--text-3); background: var(--fill); }
  .dot { width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; color: #fff; }
  .lbl { font-size: 0.8rem; color: var(--text-2); text-align: center; line-height: 1.2; }
  .price { display: inline-flex; align-items: center; gap: 0.2rem; font-size: 0.76rem; font-weight: 600; color: var(--text-2); font-variant-numeric: tabular-nums; }

  .list { padding: 0.3rem; display: grid; margin-top: 0.4rem; }
  .row { display: flex; align-items: center; gap: 0.8rem; width: 100%; padding: 0.75rem 0.85rem; border: 0; border-radius: 14px;
    background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; }
  .row:hover:not(.dim) { background: var(--fill); }
  .row.on { background: var(--accent-soft); }
  .row.sel { background: var(--fill); box-shadow: inset 0 0 0 1.5px var(--text-3); }
  .row.dim { color: var(--text-3); cursor: default; }
  div.row { cursor: default; }
  .row-main { flex: 1; display: flex; align-items: center; gap: 0.8rem; border: 0; background: none; color: inherit; font: inherit; text-align: left; cursor: pointer; padding: 0; }
  .nm { font-weight: 600; }
  .grow { flex: 1; min-width: 0; }
  .bi { width: 36px; height: 36px; flex: none; border-radius: 50%; display: grid; place-items: center; background: var(--fill); color: var(--text-3); }
  .bi.on-b { color: var(--accent); background: var(--accent-soft); }
  .tick { width: 22px; height: 22px; flex: none; border-radius: 6px; border: 1.5px solid var(--text-3); display: grid; place-items: center; color: #fff; }
  .tick.shown { background: var(--accent); border-color: var(--accent); }

  .buybar {
    position: fixed; z-index: 40; left: 50%; translate: -50% 0; bottom: calc(1rem + env(safe-area-inset-bottom)); width: min(560px, calc(100vw - 1.5rem));
    display: flex; align-items: center; gap: 0.6rem; padding: 0.7rem 0.7rem 0.7rem 1.1rem; border-radius: 20px;
  }
  .bb-text { flex: 1; min-width: 0; display: grid; gap: 0.1rem; }
  .bb-text .small { display: inline-flex; align-items: center; gap: 0.25rem; }
  @media (max-width: 700px) { .buybar { bottom: calc(5.6rem + env(safe-area-inset-bottom)); } }
</style>
