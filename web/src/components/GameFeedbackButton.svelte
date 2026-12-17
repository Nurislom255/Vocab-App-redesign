<!-- GameFeedbackButton.svelte - the Feedback button in a game's or test's top bar (the corner button is hidden there).
     game: the game's name; detail: where in it, sent with the report so the admin knows which question it was.
     floating: for a game's screens without a top bar (waiting, lobby, results): the same round button in the corner,
     where the Feedback button sits on other pages.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import Icon from "../lib/Icon.svelte";
  import { openFeedback } from "../lib/feedback.svelte.js";

  let { game = "", detail = "", floating = false } = $props();
</script>

<button class="fb" class:floating class:glass-pill={floating} type="button" onclick={() => openFeedback(game, detail)} aria-label="Report a bug or suggest something" title="Report a bug or suggest something">
  <Icon name="feedback" size={17} />
</button>

<style>
  .fb {
    width: 34px; height: 34px; flex: none; display: grid; place-items: center; border: 0; border-radius: 50%;
    color: var(--text-3); cursor: pointer; transition: color 0.2s, background 0.2s;
  }
  .fb:not(.floating) { background: none; }
  .fb:not(.floating):hover, .fb:not(.floating):focus-visible { color: var(--text); background: var(--fill); }
  .fb.floating {
    position: fixed; z-index: 30; top: calc(14px + env(safe-area-inset-top)); right: 16px; width: 38px; height: 38px; color: var(--text);
  }
</style>
