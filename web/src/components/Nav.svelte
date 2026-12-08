<!-- Nav.svelte - a floating liquid-glass sidebar on desktop, a floating glass tab bar on phones.
     The active item sits under a small glass lens that slides between items. Hovering an item starts loading its data early.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import Icon from "../lib/Icon.svelte";
  import { session, route, prefetch, searchUI, isMac } from "../lib/app.svelte.js";

  const items = [
    { key: "", href: "#/", label: "Home", icon: "home", data: "/api/dashboard" },
    { key: "play", href: "#/play", label: "Play", icon: "play", data: "/api/quiz/options" },
    { key: "learn", href: "#/learn", label: "Learn", icon: "cap", data: "/api/library" },
    { key: "ranks", href: "#/ranks", label: "Ranks", icon: "trophy", data: "/api/leaderboard?tab=weekly" },
  ];
  const mobile = [...items, { key: "profile", href: "#/profile", label: "Profile", icon: "user" }];
  // Pages inside a section light up that section's item (Saved words belong to Learn).
  const here = $derived(route.name === "saved" ? "learn" : route.name);
  const activeIndex = $derived(Math.max(0, items.findIndex((i) => i.key === here)));
  const onMain = $derived(items.some((i) => i.key === here));
  const tabIndex = $derived(route.name === "settings" ? 4 : mobile.findIndex((i) => i.key === here));
  const u = $derived(session.user);
</script>

<aside class="sidebar glass">
  <a class="brand" href="#/"><img class="mark" src="/logo.svg" alt="" width="30" height="30" />VocabApp</a>
  <nav class="links" aria-label="Main">
    {#if onMain}<span class="glider lens" style="transform: translateY({activeIndex * 44}px)"></span>{/if}
    {#each items as item}
      <a href={item.href} class:on={here === item.key} aria-current={here === item.key ? "page" : undefined}
        onpointerenter={() => item.data && prefetch(item.data)}>
        <Icon name={item.icon} size={19} />{item.label}
      </a>
    {/each}
  </nav>
  <div class="foot">
    <a class="me" class:on={route.name === "profile"} href="#/profile">
      <span class="avatar">{(u.name[0] || "?").toUpperCase()}</span>
      <span class="who"><b>{u.name}</b><small>{u.guest ? "Guest" : "@" + u.username}</small></span>
    </a>
    <a class="gear" class:on={route.name === "settings"} href="#/settings" aria-label="Settings"><Icon name="gear" size={19} /></a>
  </div>
</aside>

<!-- Coins stay in sight on every page, top right; tapping them opens Learn, where courses are bought. -->
<div class="corner">
  <!-- Search: a round glass button that stretches on hover to show its name and shortcut. -->
  <button class="find-fab glass" onclick={() => (searchUI.open = true)} aria-label="Search words" aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}>
    <Icon name="search" size={18} /><span class="ff-label">Search<kbd>{isMac ? "⌘" : "Ctrl"} K</kbd></span>
  </button>
  <a class="wallet glass" href="#/learn" title="Your coins" aria-label="{u.coins} coins"><Icon name="coin" size={18} />{u.coins}</a>
</div>

<nav class="tabbar glass" aria-label="Main">
  {#if tabIndex >= 0}<span class="tab-lens lens" style="transform: translateX({tabIndex * 100}%)"></span>{/if}
  {#each mobile as item}
    <a href={item.href} class:on={here === item.key || (item.key === "profile" && route.name === "settings")}
      ontouchstart={() => item.data && prefetch(item.data)}>
      <span class="ti"><Icon name={item.icon} size={23} stroke={here === item.key ? 2.2 : 1.8} /></span>
      <span class="tl">{item.label}</span>
    </a>
  {/each}
</nav>

<style>
  .sidebar {
    position: fixed; inset: 10px auto 10px 10px; width: calc(var(--sidebar) - 20px); z-index: 30; display: flex; flex-direction: column;
    padding: 1.1rem 0.7rem; border-radius: 26px;
  }
  .brand { display: flex; align-items: center; gap: 0.6rem; font-weight: 700; font-size: 1.08rem; color: var(--text); padding: 0.3rem 0.7rem 1.4rem; letter-spacing: -0.02em; }
  .mark { width: 30px; height: 30px; border-radius: 9px; display: block; }
  .find-fab {
    position: relative; display: inline-flex; align-items: center; height: 38px; padding: 0 10px; border: 0; border-radius: 999px;
    color: var(--text); font-size: 0.88rem; font-weight: 560; white-space: nowrap;
    --sheen: 0;
    background-image: radial-gradient(90px circle at var(--mx, 50%) var(--my, 0%), rgb(255 255 255 / calc(var(--sheen) * 0.28)), transparent 75%);
    transition: box-shadow 0.25s var(--ease), --sheen 0.3s var(--ease);
  }
  .ff-label {
    display: inline-flex; align-items: center; gap: 0.5rem; overflow: hidden; max-width: 0; opacity: 0; margin-left: 0;
    transition: max-width 0.4s var(--spring), opacity 0.25s var(--ease), margin-left 0.4s var(--spring);
  }
  .ff-label kbd { font: inherit; font-size: 0.72rem; font-weight: 600; padding: 0.08rem 0.4rem; border-radius: 6px; background: var(--fill); color: var(--text-2); }
  @media (hover: hover) {
    .find-fab:hover, .find-fab:focus-visible { --sheen: 1; box-shadow: var(--hover-rim), var(--glass-bevel), var(--glass-shadow); }
    .find-fab:hover .ff-label, .find-fab:focus-visible .ff-label { max-width: 10rem; opacity: 1; margin-left: 0.5rem; }
  }
  .links { position: relative; display: grid; gap: 4px; }
  .links a {
    position: relative; z-index: 1; height: 40px; display: flex; align-items: center; gap: 0.75rem; padding: 0 0.8rem;
    border-radius: 11px; color: var(--text-2); font-weight: 550; transition: color 0.2s;
  }
  .links a:hover { color: var(--text); }
  .links a.on { color: var(--accent); }
  /* The focus ring hugs the lens instead of floating outside it. */
  .links a:focus-visible { outline-width: 2px; outline-offset: 0; border-radius: 12px; }
  .glider {
    position: absolute; left: 0; right: 0; top: 0; height: 40px; border-radius: 12px;
    transition: transform 0.5s var(--spring);
  }
  .foot { margin-top: auto; display: grid; gap: 0.5rem; grid-template-columns: 1fr auto; align-items: center; }
  .corner { position: fixed; top: calc(14px + env(safe-area-inset-top)); right: 16px; z-index: 30; display: flex; align-items: center; gap: 8px; }
  .wallet {
    position: relative;
    display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.42rem 0.85rem 0.42rem 0.6rem; border-radius: 999px;
    font-weight: 650; font-variant-numeric: tabular-nums; color: var(--text);
    --sheen: 0;
    background-image: radial-gradient(90px circle at var(--mx, 50%) var(--my, 0%), rgb(255 255 255 / calc(var(--sheen) * 0.28)), transparent 75%);
    transition: transform 0.35s var(--spring), box-shadow 0.25s var(--ease), --sheen 0.3s var(--ease);
  }
  .wallet:hover { --sheen: 1; transform: translateY(-1px) scale(1.04); box-shadow: var(--hover-rim), var(--glass-bevel), var(--glass-shadow); }
  .wallet:active { transform: scale(0.94); }
  .me { display: flex; align-items: center; gap: 0.6rem; padding: 0.45rem 0.55rem; border-radius: 12px; color: var(--text); min-width: 0; transition: background 0.2s; }
  .me:hover, .me.on { background: var(--fill); }
  .avatar { width: 34px; height: 34px; border-radius: 50%; flex: none; display: grid; place-items: center; font-weight: 650; color: #fff; background: linear-gradient(140deg, #5ac8fa, #007aff); }
  .who { display: grid; min-width: 0; line-height: 1.2; }
  .who b { font-size: 0.9rem; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .who small { color: var(--text-3); font-size: 0.75rem; }
  .gear { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 11px; color: var(--text-2); transition: background 0.2s, transform 0.5s var(--spring); }
  .gear:hover, .gear.on { background: var(--fill); color: var(--text); }
  .gear:hover { transform: rotate(45deg); }

  .tabbar { display: none; }
  @media (max-width: 760px) {
    .sidebar { display: none; }
    .tabbar {
      display: grid; grid-template-columns: repeat(5, 1fr); position: fixed; left: 10px; right: 10px; z-index: 30;
      bottom: calc(8px + env(safe-area-inset-bottom)); padding: 5px; border-radius: 28px;
    }
    .tab-lens {
      position: absolute; top: 5px; bottom: 5px; left: 5px; width: calc((100% - 10px) / 5); border-radius: 23px;
      transition: transform 0.5s var(--spring);
    }
    .tabbar a { position: relative; z-index: 1; }
    .tabbar a { display: grid; justify-items: center; gap: 2px; color: var(--text-3); padding: 4px 0; }
    .tabbar a.on { color: var(--accent); }
    .tabbar a:focus-visible { outline-width: 2px; outline-offset: 0; border-radius: 23px; }
    .ti { transition: transform 0.4s var(--spring); }
    .tabbar a:active .ti { transform: scale(0.85); }
    .tabbar a.on .ti { transform: translateY(-1px); }
    .tl { font-size: 0.68rem; font-weight: 560; }
  }
</style>
