<!-- App.svelte - the app frame: navigation, page switching with a soft transition, toasts.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";
  import { session, route, boot } from "./lib/app.svelte.js";
  import Nav from "./components/Nav.svelte";
  import Toasts from "./components/Toasts.svelte";
  import RecoveryCodeSheet from "./components/RecoveryCodeSheet.svelte";
  import { pendingCode, recoveryCodeSaved } from "./lib/recoveryCode.svelte.js";
  import Search from "./components/Search.svelte";
  import NoticeSheet from "./components/NoticeSheet.svelte";
  import FeedbackSheet from "./components/FeedbackSheet.svelte";
  import AccountNudge from "./components/AccountNudge.svelte";
  import { notices } from "./lib/notices.svelte.js";
  import Welcome from "./pages/Welcome.svelte";
  import Starter from "./pages/Starter.svelte";
  import Home from "./pages/Home.svelte";
  import Play from "./pages/Play.svelte";
  import Learn from "./pages/Learn.svelte";
  import Ranks from "./pages/Ranks.svelte";
  import Settings from "./pages/Settings.svelte";
  import Profile from "./pages/Profile.svelte";
  import Saved from "./pages/Saved.svelte";
  import Flashcards from "./pages/Flashcards.svelte";
  import Store from "./pages/Store.svelte";
  import WinEffect from "./components/WinEffect.svelte";

  boot();
  const pages = { "": Home, play: Play, learn: Learn, ranks: Ranks, settings: Settings, profile: Profile, saved: Saved, flashcards: Flashcards, store: Store };
  const Page = $derived(pages[route.name] || Home);
  // While a quiz is running the navigation steps aside, so nothing competes with the question.
  const focusMode = $derived((route.name === "play" && route.args[0] === "quiz" && route.args[1] === "go")
    || (route.name === "learn" && route.args[2] === "test")
    || (route.name === "play" && route.args[0] === "cards" && route.args[1] === "table")
    || (route.name === "play" && route.args[0] === "matching" && route.args[1] === "board")
    || (route.name === "play" && route.args[0] === "mnemonics" && route.args[1] === "go")
    || route.name === "flashcards");
</script>

{#if !session.ready}
  <div class="splash"><img class="logo" src="/logo.svg" alt="" width="64" height="64" /></div>
{:else if !session.user}
  {#if route.name === "profile"}<Profile />{:else}<Welcome />{/if}
{:else if !session.user.unlocked.length}
  <Starter />
{:else}
  <div class="shell" class:focus={focusMode}>
    {#if !focusMode}<Nav /><Search />{/if}
    <main class="main">
      {#key route.name + "/" + route.args.join("/") + "/" + notices.version}
        <div in:fly={{ y: 12, duration: 320, easing: cubicOut }}>
          <Page args={route.args} />
        </div>
      {/key}
    </main>
  </div>
{/if}
<NoticeSheet />
{#if session.user}<FeedbackSheet /><AccountNudge />{/if}
<RecoveryCodeSheet open={!!pendingCode.code} code={pendingCode.code} onclose={recoveryCodeSaved} />
<WinEffect />
<Toasts />

<style>
  .splash { min-height: 100dvh; display: grid; place-items: center; }
  .logo {
    width: 64px; height: 64px; border-radius: 18px; display: block; animation: breathe 1.4s ease-in-out infinite;
  }
  @keyframes breathe { 50% { transform: scale(0.92); opacity: 0.7; } }
  .shell { min-height: 100dvh; padding-left: var(--sidebar); }
  .shell.focus { padding-left: 0; }
  .main { min-width: 0; }
  @media (max-width: 760px) { .shell { padding-left: 0; } }
</style>
