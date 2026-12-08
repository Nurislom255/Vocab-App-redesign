<!-- Icon.svelte - small line icons, drawn inline so they follow the text color.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  let { name, size = 20, stroke = 1.8 } = $props();
  const P = {
    home: '<path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H15v-6H9v6H5.5A1.5 1.5 0 0 1 4 19z"/>',
    play: '<path d="M6.5 7h11a4 4 0 0 1 3.9 3.1l1 4.6a2.6 2.6 0 0 1-4.5 2.2L15.6 15H8.4l-2.3 1.9a2.6 2.6 0 0 1-4.5-2.2l1-4.6A4 4 0 0 1 6.5 7z"/><path d="M7.5 10v3M6 11.5h3"/><circle cx="15.5" cy="10.8" r="0.5" fill="currentColor"/><circle cx="17.5" cy="12.6" r="0.5" fill="currentColor"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
    cap: '<path d="M2 9.5 12 5l10 4.5-10 4.5z"/><path d="M6 11.3V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.7"/><path d="M22 9.5V15"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5V5.5M8 7h8"/>',
    trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.6" r=".6" fill="currentColor"/>',
    users: '<circle cx="12" cy="6.6" r="3.3"/><path d="M7 19.6v-1.8a5 5 0 0 1 10 0v1.8a.9.9 0 0 1-.9.9H7.9a.9.9 0 0 1-.9-.9z"/><circle cx="4.6" cy="11" r="2.1"/><path d="M4.4 20.5H2.4a.9.9 0 0 1-.9-.9v-.7a3.3 3.3 0 0 1 4.4-3.1"/><circle cx="19.4" cy="11" r="2.1"/><path d="M19.6 20.5h2a.9.9 0 0 0 .9-.9v-.7a3.3 3.3 0 0 0-4.4-3.1"/>',
    bot: '<path d="M12 2.6v2.6"/><rect x="6.8" y="5.2" width="10.4" height="7.4" rx="2.2"/><circle cx="9.9" cy="8.9" r="1.05" fill="currentColor" stroke="none"/><circle cx="14.1" cy="8.9" r="1.05" fill="currentColor" stroke="none"/><path d="M5.4 20.6h13.2a.9.9 0 0 0 .9-1A7.5 5.6 0 0 0 4.5 19.6a.9.9 0 0 0 .9 1z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    quiz: '<path d="M9.5 17.5h5M10.3 20.5h3.4"/><path d="M12 5.5a5.2 5.2 0 0 0-3.2 9.3c.5.4.7.9.7 1.5v.2h5v-.2c0-.6.2-1.1.7-1.5A5.2 5.2 0 0 0 12 5.5z"/><path d="M10.6 9.6a1.5 1.5 0 1 1 2 1.4c-.4.2-.6.5-.6.9v.3"/><circle cx="12" cy="13.6" r="0.45" fill="currentColor"/><path d="M12 1.8v1.4M4.6 5l1 1M19.4 5l-1 1M2.5 11h1.5M20 11h1.5"/>',
    // Two playing cards fanned out; the back card is hidden where the front one covers it.
    cards: '<mask id="ic-cards-m"><rect width="24" height="24" fill="#fff"/><rect x="2.3" y="5.3" width="13.4" height="17.4" rx="3" transform="rotate(-9 9 14)" fill="#000"/></mask><rect x="9.6" y="2.6" width="11" height="15" rx="2" transform="rotate(11 15 10)" mask="url(#ic-cards-m)"/><g transform="rotate(-9 9 14)"><rect x="3.5" y="6.5" width="11" height="15" rx="2"/><path d="M9 11.2l2.3 2.8L9 16.8 6.7 14z"/></g>',
    // Matching: words on the left, meanings on the right, joined by lines.
    match: '<rect x="2" y="3.8" width="6" height="3.4" rx="1.7"/><rect x="2" y="10.3" width="6" height="3.4" rx="1.7"/><rect x="2" y="16.8" width="6" height="3.4" rx="1.7"/><rect x="16" y="3.8" width="6" height="3.4" rx="1.7"/><rect x="16" y="10.3" width="6" height="3.4" rx="1.7"/><rect x="16" y="16.8" width="6" height="3.4" rx="1.7"/><path d="M10 5.5l4 6.5M10 12l4-6.5M10 18.5h4"/>',
    link: '<path d="M9 7H6a3 3 0 0 0 0 6h3M15 7h3a3 3 0 0 1 0 6h-3M8 10h8"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
    flame: '<path d="M12 21c4 0 7-2.7 7-6.6 0-3.6-2.6-5.6-4.2-8.4-.5 2.2-1.6 3.4-3 4.3.2-2.9-1-5.6-3.3-7.3-.2 3.5-3.5 6-3.5 10.6C5 18.3 8 21 12 21z"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    "eye-off": '<path d="M10.6 5.6A9.8 9.8 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.6 3.4M6.6 6.6C4 8.3 2.5 12 2.5 12S6 18.5 12 18.5a9.3 9.3 0 0 0 4.4-1.1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M15 18l-6-6 6-6"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    letter: '<path d="M4 20 10 4h1l6 16M6.5 14h8"/>',
    half: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18"/>',
    door: '<path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5M10 17l5-5-5-5M15 12H3"/>',
    sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    bookmark: '<path d="M6.5 3.5h11a1 1 0 0 1 1 1v16l-6.5-4.2-6.5 4.2v-16a1 1 0 0 1 1-1z"/>',
    "bookmark-fill": '<path fill="currentColor" d="M6.5 3.5h11a1 1 0 0 1 1 1v16l-6.5-4.2-6.5 4.2v-16a1 1 0 0 1 1-1z"/>',
    folder: '<path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.2h7a2 2 0 0 1 2 2v7.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    pencil: '<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12.5a1.5 1.5 0 0 0 1.5 1.5h7a1.5 1.5 0 0 0 1.5-1.5L18 7M9 7V4.5A1 1 0 0 1 10 3.5h4a1 1 0 0 1 1 1V7"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    wand: '<path d="M4 20 15 9M13 7l4 4M17 3v3M15.5 4.5h3M20 8v2M19 9h2M9 4v2M8 5h2"/>',
    more: '<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  };
</script>

<svg class="icon" width={size} height={size} viewBox="0 0 24 24" fill={name === "coin" ? "none" : "none"}
  stroke="currentColor" stroke-width={stroke} stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  {#if name === "coin"}
    <circle cx="12" cy="12" r="9" fill="#f5c542" stroke="#c99a2e" stroke-width="1.6"/>
    <circle cx="12" cy="12" r="5" fill="none" stroke="#c99a2e" stroke-width="1.6"/>
  {:else}
    {@html P[name] || ""}
  {/if}
</svg>

<style>
  .icon { flex: none; display: block; }
</style>
