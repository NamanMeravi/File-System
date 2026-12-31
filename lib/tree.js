// Every file and folder is one "item" in a single flat list:
//
//   { id, name, type: "folder" or "file", parentId, size, createdAt, file }
//
// An item knows its parent through parentId. That is all we need to build a tree:
//
//   My Drive (root)
//   ├── College          parentId: "root"
//   │   └── notes.pdf    parentId: College's id
//   └── photo.png        parentId: "root"

export const ROOT_ID = "root";

// The items directly inside one folder: folders first, then A to Z.
export function getChildren(items, folderId) {
  return items
    .filter((item) => item.parentId === folderId)
    .sort((a, b) => {
      if (a.type !== b.type) return a.type === "folder" ? -1 : 1;
      return a.name.localeCompare(b.name, undefined, { numeric: true });
    });
}

// BFS (Breadth First Search): visit everything inside a folder, level by level.
//
// The queue is a waiting line of folders we still have to open.
// We take from the front and add to the back, so all folders on level 1
// are opened before any folder on level 2.
export function bfs(items, startFolderId) {
  const queue = [startFolderId];
  const visited = [];

  while (queue.length > 0) {
    const folderId = queue.shift();

    for (const child of getChildren(items, folderId)) {
      visited.push(child);
      if (child.type === "folder") queue.push(child.id);
    }
  }

  return visited;
}

// Search = walk the whole drive with BFS and keep the names that match.
export function searchItems(items, query) {
  const text = query.trim().toLowerCase();
  return bfs(items, ROOT_ID).filter((item) =>
    item.name.toLowerCase().includes(text),
  );
}

// Can this item be moved into this folder? Not if it is already there, and a
// folder can't go inside itself. BFS finds everything inside the folder, so we
// can also block the folders further down.
export function canMove(items, item, folderId) {
  if (folderId === item.parentId || folderId === item.id) return false;
  return !bfs(items, item.id).some((child) => child.id === folderId);
}

// The path from My Drive down to a folder. We start at the folder and climb
// up through each parent until we reach the root.
export function getPath(items, folderId) {
  const path = [];
  let folder = items.find((item) => item.id === folderId);

  while (folder) {
    path.unshift(folder);
    const parentId = folder.parentId;
    folder = items.find((item) => item.id === parentId);
  }

  return [{ id: ROOT_ID, name: "My Drive" }, ...path];
}

// If "photo.png" is already taken in this folder, return "photo (1).png".
export function getFreeName(siblings, name) {
  const taken = siblings.map((item) => item.name.toLowerCase());
  const dot = name.lastIndexOf(".");
  const base = dot > 0 ? name.slice(0, dot) : name;
  const extension = dot > 0 ? name.slice(dot) : "";

  let freeName = name;
  let number = 1;
  while (taken.includes(freeName.toLowerCase())) {
    freeName = `${base} (${number})${extension}`;
    number++;
  }
  return freeName;
}
