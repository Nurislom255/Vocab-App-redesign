<!-- PencilCursor.svelte - on game boards, the mouse pointer becomes a pencil with four wooden letter tiles
     (W O R D) trailing behind it one after another. The pencil is a real cursor image, so the system draws it
     with no lag; only the tiles are drawn here, and their delay is on purpose. Only for a mouse or trackpad
     (never on touch screens); with "reduce motion" on, the tiles follow without the delay.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import { onMount } from "svelte";

  const LETTERS = ["D", "R", "O", "W"];   // nearest the pencil first, so moving right reads W O R D
  const GAP = 27;                          // distance between tile centres
  const BACK = 50;                         // the first tile sits this far behind the pencil tip (down-right)

  // The pencil, tip at the top-left corner (the click point), drawn at 45°.
  const PENCIL_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
    <g transform="translate(1.5 1.5) rotate(45) scale(1.15) translate(0 -6)">
      <g transform="translate(1.2 1.2)" opacity=".28"><path d="M0 6 11 0h32a5 5 0 0 1 0 12H11z" fill="#000"/></g>
      <path d="M0 6 11 0v12z" fill="#f3cf9f"/>
      <path d="M0 6 4.2 3.7v4.6z" fill="#2b2b2b"/>
      <rect x="11" y="0" width="27" height="4" fill="#ffd060"/>
      <rect x="11" y="4" width="27" height="4" fill="#ffbe3d"/>
      <rect x="11" y="8" width="27" height="4" fill="#f5a623"/>
      <rect x="38" y="0" width="5" height="12" fill="#ececec"/>
      <rect x="38" y="7" width="5" height="5" fill="#c4c4c4"/>
      <path d="M43 0h2a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-2z" fill="#ec4136"/>
    </g></svg>`;
  const PENCIL_CURSOR = `url("data:image/svg+xml,${encodeURIComponent(PENCIL_SVG)}") 2 2, auto`;

  let enabled = $state(false), visible = $state(false);
  let tileEls = [];

  function portal(node) {
    document.body.appendChild(node);
    return { destroy() { node.remove(); } };
  }

  onMount(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    enabled = true;
    document.body.style.setProperty("--pencil-cursor", PENCIL_CURSOR);
    document.body.classList.add("pencil-cursor");
    const still = matchMedia("(prefers-reduced-motion: reduce)");

    let px = 0, py = 0, last = 0, frame = 0, placed = false;
    const tiles = LETTERS.map(() => ({ x: 0, y: 0 }));

    function tick(now) {
      const dt = last ? Math.min(64, now - last) : 16.7; last = now;
      const k = still.matches ? 1 : 1 - Math.pow(1 - 0.28, dt / 16.7);
      let prev = { x: px + BACK, y: py + BACK }, moving = false;
      tiles.forEach((t, i) => {
        // each tile keeps GAP from the one before it, then eases toward that spot
        const dx = t.x - prev.x, dy = t.y - prev.y, d = Math.hypot(dx, dy) || 1;
        const gap = i === 0 ? 0 : GAP;
        const mx = (prev.x + (dx / d) * gap - t.x) * k, my = (prev.y + (dy / d) * gap - t.y) * k;
        t.x += mx; t.y += my;
        if (Math.abs(mx) + Math.abs(my) > 0.05) moving = true;
        tileEls[i].style.transform = `translate3d(${t.x - 11}px, ${t.y - 11}px, 0)`;
        prev = t;
      });
      // sleep once the tiles have settled; the next mouse move wakes the loop
      frame = moving ? requestAnimationFrame(tick) : 0;
      if (!moving) last = 0;
    }

    const move = (e) => {
      px = e.clientX; py = e.clientY;
      if (!placed) {   // first time: lay the tiles out in a row, ready to read
        tiles.forEach((t, i) => { t.x = px + BACK - GAP * i; t.y = py + BACK; });
        placed = true;
      }
      visible = true;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = (e) => { if (!e.relatedTarget) visible = false; };

    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mouseout", leave);

    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
      document.removeEventListener("mouseout", leave);
      document.body.classList.remove("pencil-cursor");
      document.body.style.removeProperty("--pencil-cursor");
    };
  });
</script>

{#if enabled}
  <div class="layer" class:visible use:portal aria-hidden="true">
    {#each LETTERS as letter, i}
      <span class="tile" bind:this={tileEls[i]} style="z-index: {LETTERS.length - i}">{letter}</span>
    {/each}
  </div>
{/if}

<style>
  .layer { position: fixed; inset: 0; pointer-events: none; z-index: 10000; opacity: 0; transition: opacity 0.15s; }
  .layer.visible { opacity: 1; }
  .tile {
    position: absolute; left: 0; top: 0; width: 22px; height: 22px; border-radius: 4px;
    display: grid; place-items: center; will-change: transform;
    font: 700 13px/1 Georgia, "Times New Roman", serif; color: #2a1f14;
    background: linear-gradient(150deg, #f0d3a4 0%, #e2bb82 55%, #d4a86b 100%);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5), inset 0 -1.5px 0 rgba(120, 80, 30, 0.35), 0 2px 4px rgba(0, 0, 0, 0.25);
  }
  :global(body.pencil-cursor), :global(body.pencil-cursor *) { cursor: var(--pencil-cursor) !important; }
</style>
