// saved.svelte.js - folders of saved words, shared by the Save button and the Saved words page.
// The Save button puts words in the default folder: the one picked most recently.
// Drafted with help from Claude (AI); reviewed and modified by the team.
import { api, attempt, invalidate } from "./app.svelte.js";

export const saved = $state({ folders: null, defaultId: null, defaultName: "Saved words", loading: false });

function apply(r) {
  if (!r) return r;
  saved.folders = r.folders;
  saved.defaultId = r.defaultId;
  saved.defaultName = r.defaultName;
  invalidate("/api/saved/folder");
  return r;
}

export async function loadFolders(force = false) {
  if (saved.folders && !force) return;
  saved.loading = true;
  try { apply(await api("/api/saved")); } catch { /* the page shows placeholders until it works */ }
  saved.loading = false;
}

// folder: a folder id, or null for the default one. Returns the ids of the folders that now hold the word.
export async function saveWord(word, folder = null, on = true) {
  const r = apply(await attempt("/api/saved/word", { word, folder, on }));
  return r ? r.saved : null;
}

export async function newFolder(name) {
  const r = apply(await attempt("/api/saved/folder/new", { name }));
  return r ? r.folder : null;
}

export const renameFolder = async (id, name) => !!apply(await attempt("/api/saved/folder/rename", { id, name }));
export const deleteFolder = async (id) => !!apply(await attempt("/api/saved/folder/delete", { id }));
