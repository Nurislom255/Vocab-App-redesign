<!-- Settings.svelte - preferences: major, how long you stay signed in, password, appearance, and your data (clear or delete).
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import Icon from "../lib/Icon.svelte";
  import DangerConfirm from "../components/DangerConfirm.svelte";
  import PasswordSheet from "../components/PasswordSheet.svelte";
  import { prefs, setTheme, session, MAJORS, chooseMajor, chooseSessionDays } from "../lib/app.svelte.js";
  const SESSION_DAYS = [90, 135, 180];
  let changingPassword = $state(false);
  let danger = $state(null);   // "clear" | "delete" while the confirmation is open
  const THEMES = [["system", "Automatic", "monitor"], ["light", "Light", "sun"], ["dark", "Dark", "moon"]];
</script>

<div class="page narrow">
  <a class="back mobile-only" href="#/profile"><Icon name="back" size={20} />Profile</a>
  <header class="page-head"><h1>Settings</h1></header>

  <h3 class="section-title">Major</h3>
  <div class="seg card" role="radiogroup" aria-label="Major">
    {#each MAJORS as [m, label]}
      <button role="radio" aria-checked={session.user?.major === m} class:on={session.user?.major === m}
        onclick={() => session.user?.major !== m && chooseMajor(m)}>{label}</button>
    {/each}
  </div>
  <p class="muted small hint">Your major decides which courses Learn lists first, and which Physics lessons you see and their week numbers. Your progress is kept when you change it.</p>

  <h3 class="section-title">Stay signed in</h3>
  {#if session.user?.guest}
    <p class="muted small hint">Guests are removed after 3 days unused. <a href="#/profile">Create an account</a> to choose how long you stay signed in.</p>
  {:else}
    <div class="seg card" role="radiogroup" aria-label="Stay signed in">
      {#each SESSION_DAYS as d}
        <button role="radio" aria-checked={session.user?.sessionDays === d} class:on={session.user?.sessionDays === d}
          onclick={() => session.user?.sessionDays !== d && chooseSessionDays(d)}>{d} days</button>
      {/each}
    </div>
    <p class="muted small hint">If you don't open the app for this long on a device, it signs you out there. Your progress is always kept.</p>
  {/if}

  {#if !session.user?.guest}
    <h3 class="section-title">Password</h3>
    <div class="card list">
      <button class="li" onclick={() => (changingPassword = true)}><Icon name="lock" size={19} />Change password<span class="go"><Icon name="chevron" size={18} /></span></button>
    </div>
    <p class="muted small hint">Changing it signs you out on your other devices.</p>
  {/if}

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

  <h3 class="section-title">Your data</h3>
  <div class="card list">
    <button class="li danger" onclick={() => (danger = "clear")}><Icon name="refresh" size={19} />Clear all data</button>
    <button class="li danger" onclick={() => (danger = "delete")}><Icon name="trash" size={19} />Delete {session.user?.guest ? "guest profile" : "account"}</button>
  </div>
  <p class="muted small hint">Clearing starts you over with the same {session.user?.guest ? "name" : "account"}. Deleting removes {session.user?.guest ? "this guest" : "your account"} and all of its data. Neither can be undone.</p>
</div>

<PasswordSheet bind:open={changingPassword} />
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
  .seg { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.3rem; padding: 0.3rem; }
  .seg button { border: 0; background: none; color: inherit; font: inherit; font-weight: 560; font-size: 0.92rem; padding: 0.7rem 0.5rem; border-radius: 12px; cursor: pointer; transition: background 0.2s, color 0.2s; }
  .seg button.on { background: var(--accent); color: #fff; }
  .seg button:not(.on):hover { background: var(--accent-soft); }
  .list { padding: 0.3rem 0; }
  .li { display: flex; align-items: center; gap: 0.8rem; width: 100%; padding: 0.85rem 1.2rem; border: 0; background: none; color: var(--text); font: inherit; font-size: 1rem; text-align: left; cursor: pointer; }
  .li + .li { border-top: 0.5px solid var(--line); }
  .li.danger { color: var(--bad); }
  .li .go { margin-left: auto; color: var(--text-3); display: grid; }
  .mobile-only { display: none; }
  @media (max-width: 760px) { .mobile-only { display: inline-flex; } }
</style>
