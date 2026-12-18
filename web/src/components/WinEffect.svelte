<!-- WinEffect.svelte - the celebration when a player wins (REDESIGN 3.16e): confetti (free), fireworks, coin rain, or
     a meme: the "Hehehe" raccoon rising from the bottom (id "glow") or the smug cat turning its head (an animated WebP),
     whichever they chose in the Store. Started with playWin() (lib/winEffect.svelte.js) from a results screen or the
     Store's preview. Plain DOM with CSS animations; skipped when reduced motion is asked for. Meme images live in
     web/public/fx and are loaded ahead when the player uses one, so they show at once.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { win } from "../lib/winEffect.svelte.js";
  import Icon from "../lib/Icon.svelte";
  import { session } from "../lib/app.svelte.js";

  const MEME = { glow: "/fx/hehe.webp", cat: "/fx/cat.webp" };
  // Load the player's meme early, so it isn't still downloading when they win.
  $effect(() => { const src = MEME[session.user?.look?.effect]; if (src) new Image().src = src; });

  const COLORS = ["#f5c542", "#3b82f6", "#e5484d", "#2fa864", "#9b6cf0", "#f07a1a", "#12a5a5"];
  const r = (a, b) => a + Math.random() * (b - a);
  let parts = $state([]);

  $effect(() => {
    const run = win.run;       // a new number each time playWin() is called
    if (!run) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const e = win.effect;
    if (e === "fireworks") {
      parts = [0, 1, 2, 3, 4].flatMap((k) => {
        const x = r(15, 85), y = r(15, 50), c = COLORS[k % COLORS.length], delay = k * 0.28;
        return Array.from({ length: 18 }, (_, i) => {
          const a = (i / 18) * Math.PI * 2, d = r(70, 120);
          return { k: run + "-" + k + "-" + i, style: `left:${x}%;top:${y}%;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px;--c:${c};animation-delay:${delay}s` };
        });
      });
    } else if (e === "coins") {
      parts = Array.from({ length: 34 }, (_, i) => ({
        k: run + "-" + i, style: `left:${r(2, 96)}%;--rot:${r(-200, 200)}deg;animation-duration:${r(1.6, 2.6)}s;animation-delay:${r(0, 0.9)}s`,
      }));
    } else if (MEME[e]) {
      parts = [{ k: run + "-meme", src: MEME[e], style: "" }];
    } else {
      parts = Array.from({ length: 70 }, (_, i) => ({
        k: run + "-" + i,
        style: `left:${r(0, 100)}%;--c:${COLORS[i % COLORS.length]};--rot:${r(-540, 540)}deg;--drift:${r(-80, 80)}px;` +
          `width:${r(6, 10)}px;height:${r(10, 16)}px;animation-duration:${r(2, 3.2)}s;animation-delay:${r(0, 0.6)}s`,
      }));
    }
    const t = setTimeout(() => (parts = []), 4200);
    return () => clearTimeout(t);
  });
</script>

{#if parts.length}
  <div class="layer {win.effect}" aria-hidden="true">
    {#each parts as p (p.k)}
      {#if win.effect === "coins"}<span class="p coin" style={p.style}><Icon name="coin" size={26} /></span>
      {:else if p.src}<img class="p meme" src={p.src} alt="" />
      {:else}<span class="p" style={p.style}></span>{/if}
    {/each}
  </div>
{/if}

<style>
  .layer { position: fixed; inset: 0; z-index: 90; pointer-events: none; overflow: hidden; }
  .p { position: absolute; }

  .confetti .p { top: -20px; background: var(--c); border-radius: 2px; animation: fall linear forwards; }
  @keyframes fall {
    to { transform: translate(var(--drift), 110vh) rotate(var(--rot)); }
  }

  .fireworks .p { width: 6px; height: 6px; border-radius: 50%; background: var(--c); opacity: 0; box-shadow: 0 0 8px var(--c);
    animation: burst 1.3s cubic-bezier(0.15, 0.7, 0.3, 1) forwards; }
  @keyframes burst {
    0% { transform: translate(0, 0) scale(1); opacity: 1; }
    80% { opacity: 0.9; }
    100% { transform: translate(var(--dx), calc(var(--dy) + 40px)) scale(0.4); opacity: 0; }
  }

  .coins .coin { top: -40px; display: grid; animation: drop ease-in forwards; }
  @keyframes drop {
    to { transform: translateY(110vh) rotate(var(--rot)); }
  }

  /* Hehehe raccoon: rises from the bottom edge, snickers (a little bounce), then sinks back. */
  .glow .meme { left: 50%; bottom: 0; width: min(78vw, 440px); height: auto; translate: -50% 0;
    filter: drop-shadow(0 -6px 30px rgba(0, 0, 0, 0.35)); animation: hehe 3.8s forwards; }
  @keyframes hehe {
    0% { transform: translateY(105%); animation-timing-function: cubic-bezier(0.2, 0.9, 0.3, 1.15); }
    20% { transform: translateY(0); }
    30% { transform: translateY(2.5%) scale(1.01); }
    38% { transform: translateY(0); }
    46% { transform: translateY(2.5%) scale(1.01); }
    54% { transform: translateY(0); }
    62% { transform: translateY(2.5%) scale(1.01); }
    80% { transform: translateY(0); animation-timing-function: ease-in; }
    100% { transform: translateY(110%); }
  }
  /* Smug cat: pops in mid-screen in a rounded frame, turns its head (the WebP plays), then fades. */
  .cat .meme { left: 50%; top: 42%; width: min(70vw, 340px); height: auto; translate: -50% -50%; border-radius: 26px;
    box-shadow: 0 18px 50px rgba(0, 0, 0, 0.45); animation: smug 3.8s forwards; }
  @keyframes smug {
    0% { transform: scale(0.3) rotate(-6deg); opacity: 0; animation-timing-function: cubic-bezier(0.3, 1.5, 0.5, 1); }
    14% { transform: scale(1) rotate(0deg); opacity: 1; }
    85% { transform: scale(1); opacity: 1; animation-timing-function: ease-in; }
    100% { transform: scale(0.85); opacity: 0; }
  }
</style>
