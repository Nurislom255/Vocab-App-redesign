<!-- Profile.svelte - your account: sign in, create an account (keeps guest progress), sign out.
     Badges, profile pictures, level and recovery codes come in a later build.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import { session, attempt, signedIn, refreshUser, signOut, toast } from "../lib/app.svelte.js";

  const u = $derived(session.user);
  let mode = $state(session.user ? "create" : "signin");
  let username = $state(""), password = $state(""), name = $state(session.user?.name || "");
  let busy = $state(false);

  async function submit(e) {
    e.preventDefault();
    busy = true;
    if (mode === "signin") {
      const r = await attempt("/api/login", { username, password });
      if (r) { await signedIn(r.token, r.user); toast("Welcome back, " + r.user.name); location.hash = "#/"; }
    } else {
      const r = await attempt("/api/register", { username, password, name });
      if (r) { await refreshUser(); toast("Account created. Your progress is saved."); }
    }
    busy = false;
  }
</script>

<div class="page narrow">
  {#if u && !u.guest}
    <section class="me" in:fly={{ y: 12, duration: 400, easing: cubicOut }}>
      <span class="big-av">{u.name[0].toUpperCase()}</span>
      <h1>{u.name}</h1>
      <p class="muted">@{u.username}</p>
    </section>
    <div class="stats">
      <div class="card"><b>{u.coins}</b><span>coins</span></div>
      <div class="card"><b>{u.streak}</b><span>day streak</span></div>
      <div class="card"><b>{u.unlocked.length}</b><span>libraries</span></div>
    </div>
    <div class="card list">
      <a href="#/settings" class="li"><Icon name="gear" size={19} />Settings<span class="go"><Icon name="chevron" size={18} /></span></a>
      <button class="li danger" onclick={signOut}><Icon name="door" size={19} />Sign out</button>
    </div>
  {:else}
    <header class="page-head">
      <h1>{u ? "Your account" : "Welcome back"}</h1>
      <p class="muted">{u ? "You're playing as a guest, " + u.name + ". Create an account to keep your progress and appear in Ranks." : "Sign in to continue where you left off."}</p>
    </header>
    {#if u}
      <div class="segmented">
        <button class:on={mode === "create"} onclick={() => (mode = "create")}>Create account</button>
        <button class:on={mode === "signin"} onclick={() => (mode = "signin")}>Sign in</button>
      </div>
    {/if}
    {#key mode}
      <form class="card form" onsubmit={submit} in:fly={{ y: 10, duration: 320, easing: cubicOut }}>
        {#if mode === "create"}
          <div><label class="label" for="p-name">Display name</label><input id="p-name" class="field" bind:value={name} maxlength="20" /></div>
        {/if}
        <div><label class="label" for="p-user">Username</label><input id="p-user" class="field" bind:value={username} autocomplete="username" required /></div>
        <div><label class="label" for="p-pass">Password</label><input id="p-pass" class="field" type="password" bind:value={password}
          autocomplete={mode === "create" ? "new-password" : "current-password"} minlength={mode === "create" ? 6 : undefined} required /></div>
        <button class="btn primary big" type="submit" disabled={busy}>{mode === "create" ? "Create account" : "Sign in"}</button>
        {#if mode === "signin" && u}<p class="muted small">Signing in to another account leaves this guest's progress behind.</p>{/if}
      </form>
    {/key}
    {#if !u}<p class="alt"><a href="#/">Play as a guest instead</a></p>{/if}
    {#if u}
      <div class="card list"><a href="#/settings" class="li"><Icon name="gear" size={19} />Settings<span class="go"><Icon name="chevron" size={18} /></span></a></div>
    {/if}
  {/if}
</div>

<style>
  .me { display: grid; justify-items: center; text-align: center; gap: 0.3rem; padding: 1rem 0 1.5rem; }
  .big-av { width: 92px; height: 92px; border-radius: 50%; display: grid; place-items: center; color: #fff; font-size: 2.4rem; font-weight: 650; background: linear-gradient(140deg, #5ac8fa, #007aff); margin-bottom: 0.6rem; box-shadow: 0 12px 30px rgba(0, 122, 255, 0.3); }
  .stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.7rem; margin-bottom: 1rem; }
  .stats .card { display: grid; justify-items: center; padding: 1rem; }
  .stats b { font-size: 1.5rem; font-family: var(--display); }
  .stats span { color: var(--text-2); font-size: 0.82rem; }
  .list { padding: 0.3rem 0; margin-top: 1rem; }
  .li { display: flex; align-items: center; gap: 0.8rem; width: 100%; padding: 0.85rem 1.2rem; border: 0; background: none; color: var(--text); font-size: 1rem; text-align: left; }
  .li + .li { border-top: 0.5px solid var(--line); }
  .li.danger { color: var(--bad); }
  .go { margin-left: auto; color: var(--text-3); }
  .segmented { margin-bottom: 1rem; }
  .form { display: grid; gap: 1rem; }
  .alt { margin-top: 1rem; text-align: center; }
</style>
