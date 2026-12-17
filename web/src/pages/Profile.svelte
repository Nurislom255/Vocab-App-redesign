<!-- Profile.svelte - your account: sign in, create an account (keeps guest progress), sign out.
     Badges, profile pictures, level and recovery codes come in a later build.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import VocabCard from "../components/VocabCard.svelte";
  import { session, api, attempt, signedIn, refreshUser, signOut, toast } from "../lib/app.svelte.js";

  const u = $derived(session.user);
  let mode = $state(session.user ? "create" : "signin");
  let username = $state(""), password = $state(""), confirm = $state(""), name = $state(session.user?.name || "");
  let showPass = $state(false);
  let busy = $state(false);

  // Username check while typing: waits 300 ms after the last key, then asks the server.
  // state: idle | checking | ok | bad
  let userCheck = $state({ state: "idle", reason: "" });
  let checkSeq = 0;
  $effect(() => {
    if (mode !== "create") return;
    const value = username.trim().toLowerCase();
    const seq = ++checkSeq;
    if (!value) { userCheck = { state: "idle", reason: "" }; return; }
    userCheck = { state: "checking", reason: "" };
    const t = setTimeout(async () => {
      if (!/^[a-z0-9_]{3,20}$/.test(value)) { userCheck = { state: "bad", reason: "Use 3–20 letters, numbers or _." }; return; }
      try {
        const r = await api("/api/username-check?u=" + encodeURIComponent(value));
        if (seq === checkSeq) userCheck = { state: r.ok ? "ok" : "bad", reason: r.reason };
      } catch { if (seq === checkSeq) userCheck = { state: "idle", reason: "" }; }
    }, 300);
    return () => clearTimeout(t);
  });

  const mismatch = $derived(confirm.length > 0 && confirm !== password);
  const canCreate = $derived(userCheck.state === "ok" && password.length >= 6 && confirm === password);

  async function submit(e) {
    e.preventDefault();
    if (mode === "create" && !canCreate) return;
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

  // Display name, changed on its own
  let editingName = $state(false), newName = $state(""), savingName = $state(false);
  function startName() { newName = u.name; editingName = true; }
  async function saveName(e) {
    e.preventDefault();
    if (newName.replace(/\s+/g, " ").trim() === u.name) { editingName = false; return; }   // nothing changed
    savingName = true;
    const r = await attempt("/api/name", { name: newName });
    if (r) { await refreshUser(); name = r.user.name; editingName = false; toast("Name changed to " + r.user.name); }
    savingName = false;
  }
  function focus(node) { node.focus(); node.select(); }
  // Clicking or tabbing anywhere outside the editor, or Escape, closes it without saving.
  let nameForm = $state(null);
  function nameBlur(e) { if (e.relatedTarget && !savingName && !nameForm.contains(e.relatedTarget)) editingName = false; }   // tabbed away
  function outside(e) { if (editingName && !savingName && nameForm && !nameForm.contains(e.target)) editingName = false; }
  function nameKey(e) { if (e.key === "Escape") { e.preventDefault(); editingName = false; } }
</script>

<svelte:document onpointerdown={outside} />

{#snippet nameRow()}
  {#if editingName}
    <form class="li name-edit" bind:this={nameForm} onsubmit={saveName} onfocusout={nameBlur} onkeydown={nameKey}>
      <input class="field" bind:value={newName} maxlength="20" aria-label="Display name" use:focus />
      <button class="btn primary" type="submit" disabled={savingName || newName.trim().length < 2}>Save</button>
      <button class="btn" type="button" onclick={() => (editingName = false)}>Cancel</button>
    </form>
  {:else}
    <button class="li" onclick={startName} aria-label="Change display name, now {u.name}"><Icon name="pencil" size={19} />Display name<span class="go val">{u.name}</span></button>
  {/if}
{/snippet}

<div class="page narrow">
  {#if u && !u.guest}
    <section class="me" in:fly={{ y: 12, duration: 400, easing: cubicOut }}>
      <span class="big-av">{u.name[0].toUpperCase()}</span>
      <h1>{u.name}</h1>
      <p class="muted">@{u.username}</p>
    </section>
    <div class="stats">
      <div class="card"><span class="tile sm t-orange st-icon"><Icon name="flame" size={20} /></span><b>{u.streak}</b><span>day streak</span></div>
      <div class="card"><span class="tile sm t-blue st-icon"><Icon name="book" size={20} /></span><b>{u.unlocked.length}</b><span>{u.unlocked.length === 1 ? "library" : "libraries"}</span></div>
    </div>
    <VocabCard />
    <div class="card list">
      {@render nameRow()}
      <a href="#/settings" class="li"><Icon name="gear" size={19} />Settings<span class="go"><Icon name="chevron" size={18} /></span></a>
      <button class="li danger" onclick={signOut}><Icon name="door" size={19} />Sign out</button>
    </div>
  {:else}
    <header class="page-head">
      <h1>{u ? "Your account" : "Welcome back"}</h1>
      <p class="muted">{u ? "You're playing as a guest, " + u.name + ". A guest unused for 30 days is removed with its progress. Create an account to keep it and appear in Ranks." : "Sign in to continue where you left off."}</p>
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
        <div>
          <label class="label" for="p-user">Username</label>
          <div class="with-icon">
            <input id="p-user" class="field" bind:value={username} autocomplete="username" autocapitalize="none" spellcheck="false" required
              aria-invalid={mode === "create" && userCheck.state === "bad"} aria-describedby="p-user-hint" />
            {#if mode === "create" && userCheck.state === "ok"}<span class="status ok" aria-hidden="true"><Icon name="check" size={18} /></span>
            {:else if mode === "create" && userCheck.state === "bad"}<span class="status bad" aria-hidden="true"><Icon name="x" size={18} /></span>{/if}
          </div>
          {#if mode === "create"}
            <p id="p-user-hint" class="hint" class:ok={userCheck.state === "ok"} class:bad={userCheck.state === "bad"} aria-live="polite">
              {userCheck.state === "ok" ? "Available" : userCheck.state === "bad" ? userCheck.reason : userCheck.state === "checking" ? "Checking…" : "3–20 letters, numbers or _"}
            </p>
          {/if}
        </div>
        <div>
          <label class="label" for="p-pass">Password</label>
          <div class="with-icon">
            <input id="p-pass" class="field" type={showPass ? "text" : "password"} bind:value={password}
              autocomplete={mode === "create" ? "new-password" : "current-password"} minlength={mode === "create" ? 6 : undefined} required />
            <button type="button" class="eye" onclick={() => (showPass = !showPass)} aria-label={showPass ? "Hide password" : "Show password"} aria-pressed={showPass}>
              <Icon name={showPass ? "eye-off" : "eye"} size={19} />
            </button>
          </div>
          {#if mode === "create"}<p class="hint" class:bad={password.length > 0 && password.length < 6}>At least 6 characters</p>{/if}
        </div>
        {#if mode === "create"}
          <div>
            <label class="label" for="p-pass2">Confirm password</label>
            <div class="with-icon">
              <input id="p-pass2" class="field" type={showPass ? "text" : "password"} bind:value={confirm} autocomplete="new-password" required
                aria-invalid={mismatch} />
              {#if confirm && !mismatch}<span class="status ok" aria-hidden="true"><Icon name="check" size={18} /></span>
              {:else if mismatch}<span class="status bad" aria-hidden="true"><Icon name="x" size={18} /></span>{/if}
            </div>
            {#if mismatch}<p class="hint bad" aria-live="polite">Passwords don't match</p>{/if}
          </div>
        {/if}
        <button class="btn primary big" type="submit" disabled={busy || (mode === "create" && !canCreate)}>{mode === "create" ? "Create account" : "Sign in"}</button>
        {#if mode === "signin" && u}<p class="muted small">Signing in to another account leaves this guest's progress behind.</p>{/if}
      </form>
    {/key}
    {#if !u}<p class="alt"><a href="#/">Play as a guest instead</a></p>{/if}
    {#if u}
      <VocabCard />
      <div class="card list">
        {@render nameRow()}
        <a href="#/settings" class="li"><Icon name="gear" size={19} />Settings<span class="go"><Icon name="chevron" size={18} /></span></a>
      </div>
    {/if}
  {/if}
</div>

<style>
  .me { display: grid; justify-items: center; text-align: center; gap: 0.3rem; padding: 1rem 0 1.5rem; }
  .big-av { width: 92px; height: 92px; border-radius: 50%; display: grid; place-items: center; color: #fff; font-size: 2.4rem; font-weight: 650; background: var(--accent); margin-bottom: 0.6rem; }
  .stats { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.7rem; margin-bottom: 1rem; }
  .stats .card { display: grid; justify-items: center; padding: 1rem; }
  .stats b { font-size: 1.5rem; font-family: var(--display); }
  .st-icon { margin-bottom: 0.45rem; }
  .stats span:not(.tile) { color: var(--text-2); font-size: 0.82rem; }
  .list { padding: 0.3rem 0; margin-top: 1rem; }
  .li { display: flex; align-items: center; gap: 0.8rem; width: 100%; padding: 0.85rem 1.2rem; border: 0; background: none; color: var(--text); font-size: 1rem; text-align: left; }
  .li + .li { border-top: 0.5px solid var(--line); }
  .li.danger { color: var(--bad); }
  .go { margin-left: auto; color: var(--text-3); }
  .segmented { margin-bottom: 1rem; }
  .form { display: grid; gap: 1rem; }
  .go.val { display: flex; align-items: center; gap: 0.3rem; color: var(--text-2); }
  .name-edit { gap: 0.5rem; }
  .name-edit .field { flex: 1; min-width: 0; }
  .with-icon { position: relative; }
  .with-icon .field { width: 100%; padding-right: 2.8rem; }
  .status, .eye { position: absolute; right: 0.4rem; top: 50%; transform: translateY(-50%); width: 2rem; height: 2rem; display: grid; place-items: center; border-radius: 50%; }
  .status.ok { color: var(--good); }
  .status.bad { color: var(--bad); }
  .eye { border: 0; background: none; color: var(--text-2); }
  .eye:hover { color: var(--text); }
  .hint { margin: 0.35rem 0 0; font-size: 0.8rem; color: var(--text-3); }
  .hint.ok { color: var(--good-ink); }
  .hint.bad { color: var(--bad); }
  .alt { margin-top: 1rem; text-align: center; }
</style>
