// We have no backend, so everything is saved in IndexedDB: a small database
// built into the browser. Unlike localStorage, it can hold real files.
// idb-keyval gives it simple get / set / delete functions.

import { delMany, get, set, values } from "idb-keyval";

export function loadItems() {
  return values();
}

// Save one item, then read it back. The copy we read back belongs to the
// browser, so it keeps working even if the original file on disk is deleted.
export async function saveItem(item) {
  await set(item.id, item);
  return get(item.id);
}

// Deletes all the ids together: either every one is removed or none is.
export function deleteItems(ids) {
  return delMany(ids);
}
