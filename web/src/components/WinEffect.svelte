<!-- WinEffect.svelte - the celebration when a player wins (REDESIGN 3.16e): confetti (free), fireworks, coin rain or a
     gold glow, whichever they chose in the Store. Started with playWin() (lib/winEffect.svelte.js) from a results
     screen or the Store's preview. Plain DOM particles with CSS animations; skipped when reduced motion is asked for.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { win } from "../lib/winEffect.svelte.js";
  import Icon from "../lib/Icon.svelte";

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
    } else if (e === "glow") {
      parts = [{ k: run + "-g", style: "" }, ...Array.from({ length: 12 }, (_, i) => ({ k: run + "-r" + i, style: `--a:${i * 30}deg` }))];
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
      {:else if win.effect === "glow"}<span class="p {p.style ? 'ray' : 'halo'}" style={p.style}></span>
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

  .glow .halo { left: 50%; top: 38%; width: 70vmin; height: 70vmin; translate: -50% -50%; border-radius: 50%;
    background: radial-gradient(circle, rgba(245, 197, 66, 0.55), rgba(245, 197, 66, 0) 65%); animation: pulse 3.4s ease-out forwards; }
  .glow .ray { left: 50%; top: 38%; width: 4px; height: 42vmin; margin-left: -2px; transform-origin: 50% 0;
    background: linear-gradient(rgba(245, 197, 66, 0.7), rgba(245, 197, 66, 0)); rotate: var(--a); animation: rays 3.4s ease-out forwards; }
  @keyframes pulse { 0% { opacity: 0; scale: 0.4; } 25% { opacity: 1; scale: 1; } 100% { opacity: 0; scale: 1.15; } }
  @keyframes rays { 0% { opacity: 0; } 25% { opacity: 1; } 100% { opacity: 0; rotate: calc(var(--a) + 40deg); } }
</style>
