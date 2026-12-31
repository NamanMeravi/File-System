# Filebox

A small Google Drive style app made with Next.js, Tailwind CSS and react-icons.
There is no backend: files are saved inside the browser with IndexedDB.

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## What it does

- Upload files with the button, or drop them anywhere on the page
- Upload a whole folder, including the folders inside it (on a computer)
- Create, open, rename and delete folders
- Drag a file or folder onto another folder to move it, or onto a tab to move it back out
- Preview images, videos, audio, PDFs and text files
- Search the whole drive (BFS)
- Delete a folder and everything inside it (cascade delete)

## How it works

### 1. One flat list makes a tree

Every file and folder is an item that remembers its parent:

```js
{ id: "a1", name: "College",   type: "folder", parentId: "root" }
{ id: "b2", name: "notes.pdf", type: "file",   parentId: "a1", file: File }
```

To show a folder, we filter the list by `parentId`.

### 2. BFS visits the tree level by level

`bfs()` in `lib/tree.js` uses a queue, which is a waiting line of folders:

1. Put the starting folder in the queue
2. Take the first folder out and look at its children
3. Add any child folders to the back of the queue
4. Repeat until the queue is empty

```
My Drive          queue: [My Drive]
├── College       queue: [College, Photos]
│   └── Maths     queue: [Photos, Maths]
└── Photos        queue: [Maths]
```

The same function does three jobs:

- **Search**: run BFS from My Drive and keep the names that match. Results
  closest to My Drive come first.
- **Cascade delete**: run BFS from the folder being deleted to collect everything
  inside it, then delete all of it together.
- **Move check**: a folder can't be dropped into itself, or into a folder that is
  inside it. BFS from the dragged folder finds the ones to block.

### 3. Uploading a whole folder

The browser gives us a flat list of files, and each one knows its path:

```
College/notes.pdf
College/Maths/sums.pdf
```

`uploadFiles()` in `hooks/useDrive.js` splits each path at the `/`, creates
`College` and `Maths` the first time it meets them, and saves the file in the
last one. Folders with no files in them are skipped, because the browser doesn't
tell us about them.

### 4. Moving with drag and drop

Moving an item changes one value, its `parentId`:

```js
{ name: "notes.pdf", parentId: "root" }   // before: in My Drive
{ name: "notes.pdf", parentId: "a1" }     // after:  in College
```

When you move a folder, the items inside it aren't touched. They still point to
the same folder, so they come along with it.

- `ItemTile.js` makes each tile `draggable`
- `useDropTarget.js` lets folders and tabs accept a dropped item
- `canMove()` in `lib/tree.js` decides whether the move is allowed
- `moveItem()` in `useDrive.js` saves the new `parentId`

### 5. IndexedDB stores the files

`localStorage` only holds a few MB of text. IndexedDB can hold real files. The
`idb-keyval` package turns it into simple `get`, `set` and `delete` calls, all in
`lib/storage.js`.

## Where to find things

| Folder        | What is inside                                          |
| ------------- | ------------------------------------------------------- |
| `app/`        | The page, the layout, the logo (`icon.svg`) and the colours in `globals.css` |
| `components/` | What you see on screen. Start with `Drive.js`           |
| `components/react-bits/` | `ClickSpark`, the small burst when you drop an item. Library code from [React Bits](https://reactbits.dev) |
| `hooks/`      | `useDrive.js` holds the files and the create, upload, rename, move and delete actions |
| `lib/`        | `tree.js` (BFS), `storage.js` (IndexedDB), `files.js` (file types and sizes) |

## Good to know

Files stay in the browser you uploaded them from. They won't appear on another
device, and clearing the browser's site data deletes them, so keep your originals.
