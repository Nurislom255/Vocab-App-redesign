<!-- FriendsRoom.svelte - a friends room before the game (REDESIGN 3P.4), shared by the three multiplayer games:
     the code with a copy button, the seats (an empty seat says whether a bot will take it), and the room's settings.
     The host picks the game, game type, words and whether bots take the empty seats (off at first), and can change
     them while friends join; everyone else sees them in one line. Only the host sees the code; the host can also
     lock the room (nobody new joins) and remove a player. "Start · N players" needs two players: a friend,
     or bots.
     Props: room (the game's view of the room), meId, onstart, onleave.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import Avatar from "./Avatar.svelte";
  import NameTag from "./NameTag.svelte";
  import { fade } from "svelte/transition";
  import Icon from "../lib/Icon.svelte";
  import WordSourcePicker from "./WordSourcePicker.svelte";
  import { toast } from "../lib/app.svelte.js";
  import { ROOM_GAMES, changeRoom, kickPlayer } from "../lib/friendsRoom.js";

  let { room, meId, onstart, onleave } = $props();

  const host = $derived(room.hostId === meId);
  const game = $derived(ROOM_GAMES.find((g) => g.id === room.game));
  const people = $derived(room.players.length);
  const players = $derived(room.bots ? 4 : people);
  const modeName = $derived((game.modes.find((m) => m.id === room.mode) || {}).name);

  // The host's word pick, as the picker wants it. Set once: only the host changes it, through the picker.
  const w = room.words || { from: "general", ids: [] };
  let choice = $state({ from: w.from, themes: w.from === "courses" ? [] : w.ids || [], courses: w.from === "courses" ? w.ids || [] : [] });
  let wordsLabel = $state("");
  let replay = $state(false);
  const sendWords = () => changeRoom({ words: { from: choice.from, ids: choice.from === "courses" ? choice.courses : choice.themes } });

  let busy = $state(false);
  async function change(c) {
    if (busy) return;
    busy = true;
    try { await changeRoom(c); } finally { busy = false; }
  }

  const hostName = $derived(room.players.find((p) => p.id === room.hostId)?.name || "The host");

  async function kick(p) {
    if (busy || !confirm("Remove " + p.name + " from the room? They can't join it again.")) return;
    busy = true;
    try { await kickPlayer(p.id); } finally { busy = false; }
  }

  async function copy() {
    try { await navigator.clipboard.writeText(room.code); toast("Code copied"); }
    catch { toast("Couldn't copy. The code is " + room.code + ".", "error"); }
  }
</script>

<div class="room" in:fade>
  <button class="close" onclick={onleave} aria-label="Leave the room"><Icon name="x" size={20} stroke={2.2} /></button>
  {#if host && room.code}
    <p class="muted small">Room code{room.locked ? " · locked" : ""}</p>
    <div class="code-row">
      <h1 class="code" class:locked={room.locked}>{room.code}</h1>
      <button class="icon-btn" onclick={copy} aria-label="Copy the room code"><Icon name="copy" size={18} /></button>
    </div>
    <p class="muted">{room.locked ? "The room is locked: nobody new can join, even with the code." : "Friends enter this code in Play → Join friends."}</p>
  {:else}
    <p class="muted small">Friends room</p>
    <h1 class="room-title">{hostName}'s room</h1>
    <p class="muted">{room.locked ? "The host locked the room." : "Only the host can share the code."}</p>
  {/if}

  <div class="seats">
    {#each Array(4) as _, i}
      {@const p = room.players[i]}
      <div class="seat-row card" class:empty={!p}>
        {#if p}
          <span class="avatar" class:me={p.id === meId}><Avatar fill name={p.name} look={room.looks?.[p.id]} /></span>
          <span class="grow"><NameTag name={p.name} look={room.looks?.[p.id]} />{#if p.id === meId}<small class="muted"> (you)</small>{/if}</span>
          {#if p.id === room.hostId}<span class="pill">Host</span>
          {:else if host}<button class="icon-btn kick" onclick={() => kick(p)} disabled={busy} aria-label={"Remove " + p.name} title="Remove from the room"><Icon name="x" size={16} stroke={2.2} /></button>{/if}
        {:else if room.bots}
          <span class="avatar ghost"><Icon name="bot" size={14} /></span><span class="grow muted">Open seat · a bot plays here if nobody joins</span>
        {:else}
          <span class="avatar ghost"><Icon name="user" size={14} /></span><span class="grow muted">Open seat · stays empty if nobody joins</span>
        {/if}
      </div>
    {/each}
  </div>

  {#if host}
    <div class="settings group">
      <div class="g-row set">
        <span class="label">Game</span>
        <div class="segmented wide">
          {#each ROOM_GAMES as g (g.id)}
            <button class:on={room.game === g.id} disabled={busy} onclick={() => room.game !== g.id && change({ game: g.id })}>{g.name}</button>
          {/each}
        </div>
      </div>
      {#if game.modes.length}
        <div class="g-row set">
          <span class="label">Game type</span>
          <div class="segmented">
            {#each game.modes as m (m.id)}
              <button class:on={room.mode === m.id} disabled={busy} onclick={() => room.mode !== m.id && change({ mode: m.id })}>{m.name}</button>
            {/each}
          </div>
        </div>
      {/if}
      <div class="g-row set">
        <span class="label">Words</span>
        {#key room.mode}
          <WordSourcePicker path={"/api/" + room.game + "/sources"} mode={room.mode} bind:choice bind:label={wordsLabel} bind:replay
            onchange={sendWords} note="Everyone in the room plays with these words." />
        {/key}
      </div>
      <button class="g-row bots" role="switch" aria-checked={room.bots} disabled={busy} onclick={() => change({ bots: !room.bots })}>
        <span class="c-text"><b>Bots fill empty seats</b>
          <span class="muted small">{room.bots ? "Bots play in the seats nobody takes." : "Only the people in the room play."}</span></span>
        <span class="switch" class:on={room.bots} aria-hidden="true"><i></i></span>
      </button>
      <button class="g-row bots" role="switch" aria-checked={!!room.locked} disabled={busy} onclick={() => change({ locked: !room.locked })}>
        <span class="c-text"><b>Lock the room</b>
          <span class="muted small">{room.locked ? "Nobody new can join, even with the code." : "Anyone with the code can join."}</span></span>
        <span class="switch" class:on={room.locked} aria-hidden="true"><i></i></span>
      </button>
    </div>
    <button class="btn primary big" onclick={onstart} disabled={players < 2}>Start · {players} {players === 1 ? "player" : "players"}<Icon name="arrow" size={18} stroke={2.2} /></button>
    {#if players < 2}<p class="muted small">Wait for a friend to join, or let bots take the empty seats.</p>{/if}
  {:else}
    <p class="summary">{game.name}{modeName ? " · " + modeName : ""} · {room.words.label}{room.bots ? "" : " · No bots"}{room.locked ? " · Locked" : ""}</p>
    <p class="muted">Waiting for the host to start…</p>
  {/if}
  {#if room.replay}<p class="replay-note small">You've mastered almost all of these words, so this game gives you no coins or XP.</p>{/if}
</div>

<style>
  .room { max-width: 480px; margin: 0 auto; padding: 3rem 0 2rem; display: grid; justify-items: center; text-align: center; gap: 0.7rem; position: relative; }
  .close, .icon-btn { width: 38px; height: 38px; border-radius: 50%; border: 0; display: grid; place-items: center; color: var(--text-2); background: var(--fill); flex: none; }
  .close { position: absolute; left: 0; top: 1rem; transition: transform 0.3s var(--spring); }
  .close:hover { transform: rotate(90deg); color: var(--text); }
  .icon-btn:hover { color: var(--text); }
  .grow { flex: 1; min-width: 0; }
  .code-row { display: flex; align-items: center; gap: 0.4rem; margin-right: -2.4rem; }
  .room-title { font-size: 2rem; }
  .code.locked { color: var(--text-3); }
  .kick { width: 32px; height: 32px; }
  .kick:hover { color: var(--bad, #e5484d); }
  .code { font-size: 3.6rem; letter-spacing: 0.25em; margin-right: -0.25em; font-variant-numeric: tabular-nums; }
  .seats { display: grid; gap: 0.5rem; width: 100%; margin: 0.6rem 0; }
  .seat-row { display: flex; align-items: center; gap: 0.7rem; padding: 0.7rem 0.9rem; text-align: left; }
  .seat-row.empty { background: transparent; box-shadow: none; outline: 1.5px dashed var(--line-2); outline-offset: -1.5px; }
  .avatar { width: 32px; height: 32px; border-radius: 50%; background: var(--fill); color: var(--text); display: grid; place-items: center; font-weight: 650; font-size: 0.85rem; flex: none; }
  .avatar.me { background: var(--accent); color: #fff; }
  .avatar.ghost { color: var(--text-3); }
  .settings { width: 100%; text-align: left; margin-bottom: 0.4rem; }
  .set { display: grid; gap: 0.55rem; justify-items: start; }
  .set .label { font-weight: 620; }
  .set .segmented { max-width: 100%; flex-wrap: nowrap; }
  .set .segmented button { white-space: nowrap; }
  .set .wide { width: 100%; }
  .set .wide button { flex: 1; }
  .set :global(.from) { width: 100%; }
  .bots { gap: 0.9rem; }
  .c-text { flex: 1; display: grid; gap: 0.15rem; min-width: 0; }
  .c-text b { font-weight: 620; }
  .switch { flex: none; width: 46px; height: 28px; border-radius: 14px; background: var(--line-2); position: relative; transition: background 0.25s; }
  .switch i { position: absolute; top: 3px; left: 3px; width: 22px; height: 22px; border-radius: 50%; background: #fff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25); transition: translate 0.3s var(--spring); }
  .switch.on { background: var(--accent); }
  .switch.on i { translate: 18px 0; }
  .summary { font-weight: 560; }
  .replay-note { max-width: 30rem; padding: 0.55rem 0.9rem; border-radius: 12px; background: var(--fill); color: var(--text-2); text-align: center; }
  @media (max-width: 760px) {
    .room { padding: 2.6rem 0.2rem 2rem; }
    .code { font-size: 2.8rem; }
    .set .wide button { padding-inline: 0.4rem; font-size: 0.86rem; }
  }
</style>
