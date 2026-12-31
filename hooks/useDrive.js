import { useEffect, useState } from "react";
import { deleteItems, loadItems, saveItem } from "@/lib/storage";
import { bfs, getChildren, getFreeName } from "@/lib/tree";

// Holds every file and folder, and the things you can do with them.
// Each action saves to IndexedDB first, then updates the screen.
export function useDrive() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  // Load everything once, when the page opens.
  useEffect(() => {
    loadItems()
      .then(setItems)
      .catch(() =>
        setError("This browser is blocking storage, so files can't be saved. Private windows often do this."),
      )
      .finally(() => setIsLoading(false));
  }, []);

  // Gives a new file or folder an id and a free name, then saves it.
  async function addItem(details, currentItems) {
    const siblings = getChildren(currentItems, details.parentId);
    const item = await saveItem({
      ...details,
      id: crypto.randomUUID(),
      name: getFreeName(siblings, details.name),
      createdAt: Date.now(),
    });
    setItems((current) => [...current, item]);
    return item;
  }

  async function createFolder(name, parentId) {
    try {
      await addItem({ name, type: "folder", parentId, size: 0 }, items);
    } catch {
      setError(`"${name}" couldn't be created. Your browser storage may be full.`);
    }
  }

  // Uploads some files, or a whole folder.
  //
  // When you choose a folder, the browser gives us a flat list of the files in
  // it, and each file knows its path: "College/Maths/notes.pdf". We walk along
  // the path and create each folder the first time we meet it.
  async function uploadFiles(files, parentId) {
    if (files.length === 0) {
      setError("There were no files to add. To add a folder, use Upload folder and pick one with files in it.");
      return;
    }

    setIsUploading(true);
    setError("");
    const allItems = [...items];
    const createdFolders = {}; // path -> id, e.g. "/College/Maths" -> "a1b2"

    for (const file of files) {
      try {
        // "College/Maths/notes.pdf" gives ["College", "Maths"].
        // A file that was picked on its own has no path, so this is empty.
        const folderNames = file.webkitRelativePath.split("/").slice(0, -1);
        let path = "";
        let folderId = parentId;

        for (const name of folderNames) {
          path = `${path}/${name}`;
          if (!createdFolders[path]) {
            const folder = await addItem(
              { name, type: "folder", parentId: folderId, size: 0 },
              allItems,
            );
            allItems.push(folder);
            createdFolders[path] = folder.id;
          }
          folderId = createdFolders[path];
        }

        const item = await addItem(
          { name: file.name, type: "file", parentId: folderId, size: file.size, file },
          allItems,
        );
        allItems.push(item);
      } catch {
        setError(`"${file.name}" couldn't be saved. Your browser storage may be full.`);
      }
    }

    setIsUploading(false);
  }

  // Saves an item again with some of its details changed.
  async function updateItem(item, changes) {
    const updated = { ...item, ...changes };
    const siblings = getChildren(items, updated.parentId).filter(
      (sibling) => sibling.id !== item.id,
    );
    updated.name = getFreeName(siblings, updated.name);

    try {
      const saved = await saveItem(updated);
      setItems((current) =>
        current.map((existing) => (existing.id === item.id ? saved : existing)),
      );
    } catch {
      setError(`"${item.name}" couldn't be changed. Your browser storage may be full.`);
    }
  }

  function renameItem(item, name) {
    return updateItem(item, { name });
  }

  // Moving only changes the parent. Everything inside a moved folder still
  // points to that folder, so it comes along without being touched.
  function moveItem(item, folderId) {
    return updateItem(item, { parentId: folderId });
  }

  // Cascade delete: BFS finds everything inside the folder, at every level,
  // and we delete all of it together with the folder itself.
  async function deleteItem(item) {
    const ids = [item.id, ...bfs(items, item.id).map((child) => child.id)];
    try {
      await deleteItems(ids);
      setItems((current) => current.filter((existing) => !ids.includes(existing.id)));
    } catch {
      setError(`"${item.name}" couldn't be deleted. Reload the page and try again.`);
    }
  }

  return {
    items,
    isLoading,
    isUploading,
    error,
    clearError: () => setError(""),
    createFolder,
    uploadFiles,
    renameItem,
    moveItem,
    deleteItem,
  };
}
