<!-- Settings.svelte - everything to set, in one page (REDESIGN 3.16f): Account (one card: display name, username (both changeable),
     password, recovery code, sign out; then Devices: how long you stay signed in, signed-in devices), Learning (major; each game's options stay in its gear
     on Play), App (appearance), Other (Store, Feedback, Contact developers) and Your data (clear or delete).
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import Icon from "../lib/Icon.svelte";
  import DangerConfirm from "../components/DangerConfirm.svelte";
  import PasswordSheet from "../components/PasswordSheet.svelte";
  import RecoveryCodeSheet from "../components/RecoveryCodeSheet.svelte";
  import { prefs, setTheme, session, MAJORS, chooseMajor, chooseSessionDays, api, attempt, toast, plural, refreshUser, signOut } from "../lib/app.svelte.js";
  import { openFeedback, TELEGRAM } from "../lib/feedback.svelte.js";
  const SESSION_DAYS = [90, 135, 180];
  let changingPassword = $state(false), makingCode = $state(false);
  let danger = $state(null);   // "clear" | "delete" while the confirmation is open

  // Signed-in devices (accounts only: a guest lives on one device). Each other device can be signed out here.
  let devices = $state(null);
  let busy = $state(null);       // id being signed out, or "others"
  $effect(() => {
    if (session.user && !session.user.guest) api("/api/devices").then((r) => (devices = r.devices)).catch(() => {});
  });
  const others = $derived(devices ? devices.filter((d) => !d.current).length : 0);
  function used(ms) {
    const min = (Date.now() - ms) / 60000;
    if (min < 10) return "Active now";
    const day = (d) => new Date(d).toDateString();
    if (day(ms) === day(Date.now())) return "Active today";
    if (day(ms) === day(Date.now() - 864e5)) return "Active yesterday";
    const days = Math.round(min / 1440);
    if (days < 30) return "Active " + days + " days ago";
    return "Last active " + new Date(ms).toLocaleDateString([], { day: "numeric", month: "short", year: "numeric" });
  }
  async function signOutDevice(d) {
    busy = d.id;
    try { devices = (await api("/api/devices/signout", { id: d.id })).devices; toast(d.device + " is signed out."); }
    catch (err) { toast(err.message, "error"); }
    busy = null;
  }
  async function signOutOthers() {
    busy = "others";
    try {
      const r = await api("/api/devices/signout-others", {});
      devices = r.devices;
      toast("Signed out " + plural(r.signedOut, "other device") + ".");
    } catch (err) { toast(err.message, "error"); }
    busy = null;
  }

  const THEMES = [["system", "Automatic", "monitor"], ["light", "Light", "sun"], ["dark", "Dark", "moon"]];

  // Display name, changed on its own (moved here from Profile)
  const u = $derived(session.user);
  let editingName = $state(false), newName = $state(""), savingName = $state(false);
  function startName() { newName = u.name; editingName = true; editingUser = false; }
  async function saveName(e) {
    e.preventDefault();
    if (newName.replace(/\s+/g, " ").trim() === u.name) { editingName = false; return; }   // nothing changed
    savingName = true;
    const r = await attempt("/api/name", { name: newName });
    if (r) { await refreshUser(); editingName = false; toast("Name changed to " + r.user.name); }
    savingName = false;
  }
  function focus(node) { node.focus(); node.select(); }

  // Username, checked as it's typed (same check as creating an account). Signing in uses the new one at once.
  let editingUser = $state(false), newUser = $state(""), savingUser = $state(false), userCheck = $state({ state: "idle", reason: "" });
  function startUser() { newUser = u.username; userCheck = { state: "idle", reason: "" }; editingUser = true; editingName = false; }
  let userSeq = 0;
  $effect(() => {
    if (!editingUser) return;
    const value = newUser.trim().toLowerCase().replace(/^@/, "");
    const seq = ++userSeq;
    if (!value || value === u?.username) { userCheck = { state: "idle", reason: "" }; return; }
    userCheck = { state: "checking", reason: "" };
    const t = setTimeout(async () => {
      if (!/^[a-z0-9_]{3,20}$/.test(value)) { userCheck = { state: "bad", reason: "Use 3–20 letters, numbers or _." }; return; }
      try {
        const r = await api("/api/username-check?u=" + encodeURIComponent(value));
        if (seq === userSeq) userCheck = { state: r.ok ? "ok" : "bad", reason: r.ok ? "@" + value + " is available." : r.reason };
      } catch { if (seq === userSeq) userCheck = { state: "idle", reason: "" }; }
    }, 300);
    return () => clearTimeout(t);
  });
  async function saveUser(e) {
    e.preventDefault();
    if (userCheck.state !== "ok") return;
    savingUser = true;
    const r = await attempt("/api/username", { username: newUser });
    if (r) { await refreshUser(); editingUser = false; toast("Your username is now @" + r.user.username + ". Use it to sign in."); }
    savingUser = false;
  }
  let userForm = $state(null);
  function userBlur(e) { if (e.relatedTarget && !savingUser && !userForm.contains(e.relatedTarget)) editingUser = false; }
  function userKey(e) { if (e.key === "Escape") { e.preventDefault(); editingUser = false; } }
  // Clicking or tabbing anywhere outside the editor, or Escape, closes it without saving.
  let nameForm = $state(null);
  function nameBlur(e) { if (e.relatedTarget && !savingName && !nameForm.contains(e.relatedTarget)) editingName = false; }
  function outside(e) {
    if (editingName && !savingName && nameForm && !nameForm.contains(e.target)) editingName = false;
    if (editingUser && !savingUser && userForm && !userForm.contains(e.target)) editingUser = false;
  }
  function nameKey(e) { if (e.key === "Escape") { e.preventDefault(); editingName = false; } }
</script>

<svelte:document onpointerdown={outside} />

<div class="page narrow">
  <a class="back mobile-only" href="#/profile"><Icon name="back" size={20} />Profile</a>
  <header class="page-head"><h1>Settings</h1></header>

  <h2 class="sgroup">Account</h2>
  <div class="card list">
    {#if editingName}
      <form class="li name-edit" bind:this={nameForm} onsubmit={saveName} onfocusout={nameBlur} onkeydown={nameKey}>
        <input class="field" bind:value={newName} maxlength="20" aria-label="Display name" use:focus />
        <button class="btn primary" type="submit" disabled={savingName || newName.trim().length < 2}>Save</button>
        <button class="btn" type="button" onclick={() => (editingName = false)}>Cancel</button>
      </form>
    {:else}
      <button class="li" onclick={startName} aria-label="Change display name, now {u?.name}"><Icon name="pencil" size={19} />Display name<span class="go val">{u?.name}<Icon name="chevron" size={18} /></span></button>
    {/if}
    {#if u?.guest}
      <a class="li" href="#/profile"><Icon name="user" size={19} />Create an account<span class="go"><Icon name="chevron" size={18} /></span></a>
    {:else}
      {#if editingUser}
        <form class="li name-edit user-edit" bind:this={userForm} onsubmit={saveUser} onfocusout={userBlur} onkeydown={userKey}>
          <span class="at-field"><span class="at">@</span><input class="field" bind:value={newUser} maxlength="21" aria-label="Username"
            autocapitalize="none" autocomplete="username" spellcheck="false" use:focus /></span>
          <button class="btn primary" type="submit" disabled={savingUser || userCheck.state !== "ok"}>Save</button>
          <button class="btn" type="button" onclick={() => (editingUser = false)}>Cancel</button>
          {#if userCheck.reason}<p class="small check" class:ok={userCheck.state === "ok"} class:bad={userCheck.state === "bad"} aria-live="polite">{userCheck.reason}</p>{/if}
        </form>
      {:else}
        <button class="li" onclick={startUser} aria-label="Change username, now @{u?.username}"><Icon name="user" size={19} />Username<span class="go val">@{u?.username}<Icon name="chevron" size={18} /></span></button>
      {/if}
      <button class="li" onclick={() => (changingPassword = true)}><Icon name="lock" size={19} />
        <span class="li-text">Change password<small>Signs you out on your other devices</small></span><span class="go"><Icon name="chevron" size={18} /></span></button>
      <button class="li" onclick={() => (makingCode = true)}><Icon name="key" size={19} />
        <span class="li-text">{session.user?.hasRecovery ? "Make a new recovery code" : "Make a recovery code"}<small>{session.user?.hasRecovery
          ? "Resets your password if you forget it. A new one replaces the old one."
          : "You don't have one yet. Without it, a forgotten password can't be reset."}</small></span><span class="go"><Icon name="chevron" size={18} /></span></button>
      <button class="li danger" onclick={signOut}><Icon name="door" size={19} />Sign out</button>
    {/if}
  </div>

  <h3 class="section-title">Devices</h3>
  {#if session.user?.guest}
    <p class="muted small hint">Guests are removed after 30 days unused. <a href="#/profile">Create an account</a> to choose how long you stay signed in.</p>
  {:else}
    <p class="muted small sub-label">Stay signed in</p>
    <div class="seg card" role="radiogroup" aria-label="Stay signed in">
      {#each SESSION_DAYS as d}
        <button role="radio" aria-checked={session.user?.sessionDays === d} class:on={session.user?.sessionDays === d}
          onclick={() => session.user?.sessionDays !== d && chooseSessionDays(d)}>{d} days</button>
      {/each}
    </div>
    <p class="muted small hint">If you don't open the app for this long on a device, it signs you out there. Your progress is always kept.</p>

    <div class="card list devices">
      {#if !devices}
        <div class="li dev"><span class="muted">Loading…</span></div>
      {:else}
        {#each devices as d (d.id)}
          <div class="li dev">
            <span class="dev-icon"><Icon name={d.mobile ? "phone" : "monitor"} size={19} /></span>
            <span class="dev-text">
              <span class="dev-name">{d.device}</span>
              <span class="small" class:here={d.current} class:muted={!d.current}>{d.current ? "This device" : used(d.lastUsed)}</span>
            </span>
            {#if !d.current}
              <button class="btn small" onclick={() => signOutDevice(d)} disabled={busy !== null}>{busy === d.id ? "Signing out…" : "Sign out"}</button>
            {/if}
          </div>
        {/each}
        {#if others > 1}
          <button class="li danger" onclick={signOutOthers} disabled={busy !== null}><Icon name="door" size={19} />{busy === "others" ? "Signing out…" : "Sign out of all other devices"}</button>
        {/if}
      {/if}
    </div>
    <p class="muted small hint">{others ? "Don't recognize a device? Sign it out and change your password." : "You're signed in only on this device."}</p>
  {/if}

  <h2 class="sgroup">Learning</h2>
  <h3 class="section-title">Major</h3>
  <div class="seg card" role="radiogroup" aria-label="Major">
    {#each MAJORS as [m, label]}
      <button role="radio" aria-checked={session.user?.major === m} class:on={session.user?.major === m}
        onclick={() => session.user?.major !== m && chooseMajor(m)}>{label}</button>
    {/each}
  </div>
  <p class="muted small hint">Your major decides which courses Learn lists first, and which Physics lessons you see and their week numbers. Your progress is kept when you change it.</p>

  <h2 class="sgroup">App</h2>
  <h3 class="section-title">Appearance</h3>
  <div class="themes">
    {#each THEMES as [t, label, icon]}
      <button class="theme card pressable" class:on={prefs.theme === t} onclick={() => setTheme(t)}>
        <span class="preview {t}"><span></span><span></span></span>
        <span class="row lbl"><Icon name={icon} size={16} />{label}</span>
      </button>
    {/each}
  </div>
  <p class="muted small hint">Automatic follows your device's light or dark setting.</p>

  <h2 class="sgroup">Other</h2>
  <div class="card list">
    <a class="li" href="#/store"><Icon name="store" size={19} />Store<span class="go val">{u?.coins?.toLocaleString()} coins<Icon name="chevron" size={18} /></span></a>
    <button class="li" onclick={() => openFeedback()}><Icon name="feedback" size={19} />Report a bug or suggest something<span class="go"><Icon name="chevron" size={18} /></span></button>
    <a class="li" href={TELEGRAM.url} target="_blank" rel="noopener noreferrer"><Icon name="send" size={19} />Contact developers<span class="go val">{TELEGRAM.handle}</span></a>
  </div>

  <h2 class="sgroup">Your data</h2>
  <div class="card list">
    <button class="li danger" onclick={() => (danger = "clear")}><Icon name="refresh" size={19} />Clear all data</button>
    <button class="li danger" onclick={() => (danger = "delete")}><Icon name="trash" size={19} />Delete {session.user?.guest ? "guest profile" : "account"}</button>
  </div>
  <p class="muted small hint">Clearing starts you over with the same {session.user?.guest ? "name" : "account"}. Deleting removes {session.user?.guest ? "this guest" : "your account"} and all of its data. Neither can be undone.</p>
</div>

<PasswordSheet bind:open={changingPassword} />
<RecoveryCodeSheet bind:open={makingCode} />
<DangerConfirm bind:action={danger} />

<style>
  .themes { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.8rem; }
  .theme { border: 0; display: grid; gap: 0.7rem; justify-items: center; padding: 1rem; outline: 2px solid transparent; transition: outline-color 0.2s, transform 0.35s var(--spring), box-shadow 0.25s; }
  .theme.on { outline-color: var(--accent); }
  .lbl { gap: 0.35rem; font-weight: 560; font-size: 0.92rem; }
  .preview { width: 100%; max-width: 120px; aspect-ratio: 4 / 3; border-radius: 10px; display: grid; gap: 6px; padding: 10px; align-content: start; border: 0.5px solid var(--line-2); }
  .preview span { height: 8px; border-radius: 4px; }
  .preview span:last-child { width: 60%; }
  .preview.light { background: #f5f5f7; } .preview.light span { background: #d1d1d6; }
  .preview.dark { background: #1c1c1e; } .preview.dark span { background: #48484a; }
  .preview.system { background: linear-gradient(135deg, #f5f5f7 50%, #1c1c1e 50%); } .preview.system span { background: #8e8e93; }
  .hint { margin: 0.8rem 0.2rem; }
  /* Section titles (not the global .group container, which draws a card). */
  .sgroup { font-size: 1.25rem; margin: 2.2rem 0 0.2rem 0.2rem; }
  .page-head + .sgroup { margin-top: 0.6rem; }
  .sgroup + .card, .sgroup + .themes { margin-top: 0.8rem; }
  .li.static { cursor: default; }
  .li-text { flex: 1; display: grid; gap: 0.1rem; min-width: 0; text-align: left; }
  .li-text small { font-size: 0.82rem; color: var(--text-2); font-weight: 400; }
  .sub-label { margin: 0 0 0.5rem 0.2rem; }
  .devices { margin-top: 1rem; }
  .li .go.val { display: flex; align-items: center; gap: 0.3rem; color: var(--text-2); min-width: 0; white-space: nowrap; }
  .name-edit { gap: 0.5rem; }
  .name-edit .field { flex: 1; min-width: 0; }
  .user-edit { flex-wrap: wrap; }
  .at-field { flex: 1; min-width: 0; display: flex; align-items: center; position: relative; }
  .at-field .at { position: absolute; left: 0.75rem; color: var(--text-3); pointer-events: none; }
  .at-field .field { padding-left: 1.6rem; }
  .check { flex-basis: 100%; margin: 0; color: var(--text-3); }
  .check.ok { color: var(--c-green); }
  .check.bad { color: var(--c-red); }
  .seg { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.3rem; padding: 0.3rem; }
  .seg button { border: 0; background: none; color: inherit; font: inherit; font-weight: 560; font-size: 0.92rem; padding: 0.7rem 0.5rem; border-radius: 12px; cursor: pointer; transition: background 0.2s, color 0.2s; }
  .seg button.on { background: var(--accent); color: #fff; }
  .seg button:not(.on):hover { background: var(--accent-soft); }
  .list { padding: 0.3rem 0; }
  .li { display: flex; align-items: center; gap: 0.8rem; width: 100%; padding: 0.85rem 1.2rem; border: 0; background: none; color: var(--text); font: inherit; font-size: 1rem; text-align: left; cursor: pointer; }
  .li + .li { border-top: 0.5px solid var(--line); }
  .li.danger { color: var(--bad); }
  .li .go { margin-left: auto; color: var(--text-3); display: grid; }
  .li:disabled { opacity: 0.6; cursor: default; }
  .dev { cursor: default; padding-top: 0.7rem; padding-bottom: 0.7rem; }
  .dev-icon { color: var(--text-2); display: grid; }
  .dev-text { display: grid; gap: 0.1rem; min-width: 0; flex: 1; }
  .dev-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .here { color: var(--accent); font-weight: 560; }
  .btn.small { padding: 0.4rem 0.8rem; font-size: 0.88rem; flex-shrink: 0; }
  .mobile-only { display: none; }
  @media (max-width: 760px) { .mobile-only { display: inline-flex; } }
</style>
