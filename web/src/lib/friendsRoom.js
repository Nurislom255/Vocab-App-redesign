// friendsRoom.js - friends rooms across the three multiplayer games (REDESIGN 3P.4). Create a room on Play asks
// for the game first; in the room the host changes the game, game type, words and bots. A new game moves the room
// to that game's screen: the server tells everyone in it ({ movedTo }) and each game's screen follows.
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { attempt, go, rememberGame, toast } from "./app.svelte.js";
import { playPrefs } from "./playPrefs.svelte.js";

export const ROOM_GAMES = [
  { id: "cards", name: "Card challenge", icon: "cards", modes: [{ id: "classic", name: "Classic" }, { id: "blitz", name: "Blitz" }] },
  { id: "matching", name: "Matching", icon: "match", modes: [] },
  { id: "mnemonics", name: "Mnemonics", icon: "brain", modes: [{ id: "standard", name: "Standard" }, { id: "advanced", name: "Advanced" }] },
];
export const ROOM_SCREEN = { cards: "#/play/cards/table", matching: "#/play/matching/board", mnemonics: "#/play/mnemonics/go" };

// A new room: the host's game type for that game, general words, no bots until the host allows them.
export async function createRoom(game) {
  const r = await attempt("/api/" + game + "/create", { mode: playPrefs[game].mode, words: null, bots: false });
  if (!r) return false;
  rememberGame(game);
  go(ROOM_SCREEN[game]);
  return true;
}

// changes: any of { game, mode, words: { from, ids }, bots }. Switching the game uses the host's game type for it.
export async function changeRoom(changes) {
  if (changes.game) changes = { mode: playPrefs[changes.game].mode, ...changes };
  const r = await attempt("/api/rooms/settings", changes);
  if (r && changes.game) followRoom({ movedTo: r.room.game });
  return r;
}

// The host removes a player (only in the lobby): the server tells that player { kicked: true }.
export async function kickPlayer(id) {
  return attempt("/api/rooms/kick", { id });
}
// Called by each game's stream: true when the host removed this player (the screen then leaves the room).
export function kickedOut(update) {
  if (!update || !update.kicked) return false;
  toast("The host removed you from the room.");
  return true;
}

// Called by each game's stream: true when the room went to another game (and the screen is on its way there).
export function followRoom(update) {
  if (!update || !update.movedTo) return false;
  if (location.hash !== ROOM_SCREEN[update.movedTo]) go(ROOM_SCREEN[update.movedTo]);
  return true;
}
