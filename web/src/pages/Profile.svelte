<!-- Profile.svelte - your account: sign in, create an account (keeps guest progress), sign out, and "Forgot
     password?", which resets it with the recovery code shown when the account was made (REDESIGN 3.16a).
     Badges, profile pictures and level come in a later build.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import Icon from "../lib/Icon.svelte";
  import BadgeIcon from "../components/BadgeIcon.svelte";
  import VocabCard from "../components/VocabCard.svelte";
  import Avatar from "../components/Avatar.svelte";
  import NameTag from "../components/NameTag.svelte";
  import { showRecoveryCode } from "../lib/recoveryCode.svelte.js";
  import { session, route, api, attempt, signedIn, refreshUser, toast, invalidate, plural } from "../lib/app.svelte.js";

  const u = $derived(session.user);
  // #/profile/signin opens on Sign in even for a guest (the "I have an account" button of the account nudge).
  let mode = $state(session.user && route.args[0] !== "signin" ? "create" : "signin");     // create | signin | recover (Forgot password?)
  let username = $state(""), password = $state(""), confirm = $state(""), name = $state(session.user?.name || "");
  let code = $state("");
  // A new recovery code is shown once (by App): after creating an account, or after resetting with the old code.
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
  const canRecover = $derived(username.trim() && code.replace(/[^a-z0-9]/gi, "").length === 12 && password.length >= 6 && confirm === password);

  async function submit(e) {
    e.preventDefault();
    if ((mode === "create" && !canCreate) || (mode === "recover" && !canRecover)) return;
    busy = true;
    if (mode === "signin") {
      const r = await attempt("/api/login", { username, password });
      if (r) { await signedIn(r.token, r.user); toast("Welcome back, " + r.user.name); location.hash = "#/"; }
    } else if (mode === "recover") {
      const r = await attempt("/api/recover", { username, code, password });
      if (r) {
        await signedIn(r.token, r.user);
        // The new code first; the toast would cover it.
        showRecoveryCode(r.recoveryCode, () => { location.hash = "#/"; toast("Password changed. Other devices are signed out."); });
      }
    } else {
      const r = await attempt("/api/register", { username, password, name });
      if (r) { invalidate("/api/dashboard"); await refreshUser(); showRecoveryCode(r.recoveryCode, () => toast("Account created. Your progress is saved.")); }
    }
    busy = false;
  }

  // Badges earned or bought (the Store lists them all).
  let badges = $state(null);
  $effect(() => { if (session.user) api("/api/store").then((r) => (badges = r.badges.filter((b) => b.earnedAt))).catch(() => {}); });
  const lv = $derived(u?.level);
  const pct = $derived(lv ? Math.min(100, (100 * (lv.xp - lv.from)) / Math.max(1, lv.to - lv.from)) : 0);
</script>

{#snippet you(big)}
  <section class="me" class:big in:fly={{ y: 12, duration: 400, easing: cubicOut }}>
    <Avatar name={u.name} look={u.look} size={big ? 96 : 64} />
    <div class="me-text">
      <h1 class:h2={!big}><NameTag name={u.name} look={u.look} level={false} /></h1>
      <p class="muted">{u.guest ? "Guest" : "@" + u.username}</p>
    </div>
  </section>
  {#if lv}
    <div class="card level">
      <div class="lv-row"><b>Level {lv.level}</b><span class="muted small">{(lv.to - lv.xp).toLocaleString()} XP to level {lv.level + 1}</span></div>
      <div class="bar" role="progressbar" aria-label="Progress to level {lv.level + 1}" aria-valuenow={Math.round(pct)} aria-valuemin="0" aria-valuemax="100"><i style="width:{pct}%"></i></div>
      <span class="muted small">{lv.xp.toLocaleString()} XP in total</span>
    </div>
  {/if}
  <div class="actions">
    <a class="card go-card" href="#/store">
      <Icon name="store" size={22} />
      <span class="go-text"><b>Store</b><small>{(session.user?.coins ?? 0).toLocaleString()} coins · looks and badges</small></span>
      <Icon name="chevron" size={18} />
    </a>
    <a class="card go-card" href="#/settings">
      <Icon name="gear" size={22} />
      <span class="go-text"><b>Settings</b><small>Account and app</small></span>
      <Icon name="chevron" size={18} />
    </a>
  </div>
{/snippet}

<div class="page narrow">
  {#if u && !u.guest}
    {@render you(true)}
    <div class="stats">
      <div class="card"><span class="tile sm t-orange st-icon"><Icon name="flame" size={20} /></span><b>{u.streak}</b><span>day streak</span></div>
      <div class="card"><span class="tile sm t-blue st-icon"><Icon name="book" size={20} /></span><b>{u.unlocked.length}</b><span>{u.unlocked.length === 1 ? "library" : "libraries"}</span></div>
    </div>
    <h3 class="section-title">Badges</h3>
    {#if badges?.length}
      <div class="badges">
        {#each badges as b (b.id)}<span class="badge" class:shown={b.shown} title={b.shown ? "Shown next to your name" : ""}><BadgeIcon icon={b.icon} tier={b.tier} size={24} />{b.label}</span>{/each}
      </div>
      <p class="muted small b-hint">{plural(badges.length, "badge")}. Choose up to 3 to show next to your name in <a href="#/store/badges">Store → Badges</a>.</p>
    {:else if badges}
      <p class="muted small b-hint">No badges yet. You earn them by playing: streaks, games, lessons, courses and levels. <a href="#/store/badges">See them all</a></p>
    {/if}
    <VocabCard />
  {:else}
    <!-- A guest: who they are first (like an account's Profile), then how to keep it. -->
    {#if u}<div class="guest-you">{@render you(false)}</div>{/if}
    <header class="page-head">
      <h1>{mode === "recover" ? "Reset your password" : u ? "Your account" : "Welcome back"}</h1>
      <p class="muted">{mode === "recover" ? "Use the recovery code you saved when you made the account, and choose a new password." : u ? "You're playing as a guest, " + u.name + ". A guest unused for 30 days is removed with its progress. Create an account to keep it and appear in Ranks." : "Sign in to continue where you left off."}</p>
    </header>
    {#if u}
      <div class="segmented">
        <button class:on={mode === "create"} onclick={() => (mode = "create")}>Create account</button>
        <button class:on={mode !== "create"} onclick={() => (mode = "signin")}>Sign in</button>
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
        {#if mode === "recover"}
          <div>
            <label class="label" for="p-code">Recovery code</label>
            <input id="p-code" class="field mono" bind:value={code} placeholder="XXXX-XXXX-XXXX" maxlength="16" autocomplete="off"
              autocapitalize="characters" spellcheck="false" required aria-describedby="p-code-hint" />
            <p id="p-code-hint" class="hint">12 letters and numbers, like ABCD-EF23-GH45.</p>
          </div>
        {/if}
        <div>
          <label class="label" for="p-pass">{mode === "recover" ? "New password" : "Password"}</label>
          <div class="with-icon">
            <input id="p-pass" class="field" type={showPass ? "text" : "password"} bind:value={password}
              autocomplete={mode === "signin" ? "current-password" : "new-password"} minlength={mode === "signin" ? undefined : 6} required />
            <button type="button" class="eye" onclick={() => (showPass = !showPass)} aria-label={showPass ? "Hide password" : "Show password"} aria-pressed={showPass}>
              <Icon name={showPass ? "eye-off" : "eye"} size={19} />
            </button>
          </div>
          {#if mode !== "signin"}<p class="hint" class:bad={password.length > 0 && password.length < 6}>At least 6 characters</p>{/if}
        </div>
        {#if mode !== "signin"}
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
        <button class="btn primary big" type="submit" disabled={busy || (mode === "create" && !canCreate) || (mode === "recover" && !canRecover)}>
          {mode === "create" ? "Create account" : mode === "recover" ? "Reset password" : "Sign in"}</button>
        {#if mode === "signin"}<button type="button" class="link" onclick={() => { mode = "recover"; password = ""; confirm = ""; }}>Forgot password?</button>{/if}
        {#if mode === "recover"}<button type="button" class="link" onclick={() => { mode = "signin"; password = ""; confirm = ""; }}>Back to sign in</button>{/if}
        {#if mode !== "create" && u}<p class="muted small">Signing in to another account leaves this guest's progress behind.</p>{/if}
      </form>
    {/key}
    {#if !u}<p class="alt"><a href="#/">Play as a guest instead</a></p>{/if}
    {#if u}<VocabCard />{/if}
  {/if}
</div>

<style>
  .me { display: flex; align-items: center; gap: 1rem; padding: 0.4rem 0 1rem; }
  .me.big { flex-direction: column; text-align: center; gap: 0.8rem; padding: 1rem 0 1.2rem; }
  .me-text { display: grid; gap: 0.2rem; min-width: 0; }
  .me h1 { margin: 0; display: flex; justify-content: inherit; }
  .me.big h1 { justify-content: center; }
  .me h1.h2 { font-size: 1.4rem; }
  .me p { margin: 0; }
  .level { padding: 1rem 1.2rem; display: grid; gap: 0.5rem; }
  .lv-row { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; }
  .bar { height: 8px; border-radius: 999px; background: var(--fill-2); overflow: hidden; }
  .bar i { display: block; height: 100%; border-radius: inherit; background: var(--accent); transition: width 0.6s var(--ease); }
  .actions { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.7rem; margin: 1rem 0 1.2rem; }
  .go-card { display: flex; align-items: center; gap: 0.85rem; padding: 1rem 1.1rem; color: var(--text); text-decoration: none; min-height: 72px; }
  .go-card > :global(svg:first-child) { color: var(--accent); flex: none; }
  .go-card > :global(svg:last-child) { color: var(--text-3); flex: none; margin-left: auto; }
  .go-card:hover { background: var(--fill); }
  .go-text { display: grid; gap: 0.15rem; min-width: 0; }
  .go-text b { font-size: 1.02rem; font-weight: 620; }
  .go-text small { color: var(--text-2); font-size: 0.84rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .badges { display: flex; flex-wrap: wrap; gap: 0.45rem; }
  .badge { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.3rem 0.8rem 0.3rem 0.35rem; border-radius: 999px; background: var(--fill); font-size: 0.86rem; font-weight: 560; color: var(--text-2); }
  .badge.shown { color: var(--text); box-shadow: inset 0 0 0 1.5px var(--accent); }
  .b-hint { margin: 0.7rem 0.2rem 1.2rem; }
  .guest-you + .page-head { margin-top: 1.4rem; }
  .stats { display: grid; grid-template-columns: repeat(2, 1fr); gap: 0.7rem; margin-bottom: 1rem; }
  .stats .card { display: grid; justify-items: center; padding: 1rem; }
  .stats b { font-size: 1.5rem; font-family: var(--display); }
  .st-icon { margin-bottom: 0.45rem; }
  .stats span:not(.tile) { color: var(--text-2); font-size: 0.82rem; }
  .segmented { margin-bottom: 1rem; }
  .form { display: grid; gap: 1rem; }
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
  .link { justify-self: center; border: 0; background: none; padding: 0.2rem; font: inherit; font-size: 0.92rem; color: var(--accent); font-weight: 560; cursor: pointer; }
  .mono { font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace; letter-spacing: 0.06em; text-transform: uppercase; }
</style>
