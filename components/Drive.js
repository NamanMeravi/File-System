"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useDrive } from "@/hooks/useDrive";
import { countLabel, downloadFile, formatSize } from "@/lib/files";
import { getChildren, getPath, ROOT_ID, searchItems } from "@/lib/tree";
import DeleteDialog from "./DeleteDialog";
import DropZone from "./DropZone";
import EmptyState from "./EmptyState";
import FolderTabs from "./FolderTabs";
import ItemTile from "./ItemTile";
import NameDialog from "./NameDialog";
import PreviewDialog from "./PreviewDialog";
import TopBar from "./TopBar";

export default function Drive() {
  const drive = useDrive();
  const { items } = drive;

  // The open folder lives in the URL (/?folder=some-id), so the browser's
  // Back button and page refresh both work.
  const router = useRouter();
  const folderInUrl = useSearchParams().get("folder");
  const openedFolder = items.find(
    (item) => item.id === folderInUrl && item.type === "folder",
  );
  const folderId = openedFolder ? openedFolder.id : ROOT_ID;

  const [query, setQuery] = useState("");
  const isSearching = query.trim() !== "";

  // Which dialog is open, and for which item: { name: "rename", item }
  const [dialog, setDialog] = useState(null);
  const closeDialog = () => setDialog(null);

  const visibleItems = isSearching
    ? searchItems(items, query)
    : getChildren(items, folderId);

  const path = getPath(items, folderId);
  const folderName = path.at(-1).name;
  const tabs = isSearching
    ? [path[0], { id: "search", name: "Search results" }]
    : path;

  const files = items.filter((item) => item.type === "file");
  const totalSize = files.reduce((total, file) => total + file.size, 0);

  function openFolder(id) {
    setQuery("");
    router.push(id === ROOT_ID ? "/" : `/?folder=${id}`);
  }

  function openItem(item) {
    if (item.type === "folder") openFolder(item.id);
    else setDialog({ name: "preview", item });
  }

  function upload(newFiles) {
    setQuery("");
    drive.uploadFiles(newFiles, folderId);
  }

  function createFolder(name) {
    setQuery("");
    drive.createFolder(name, folderId);
  }

  return (
    <>
      <DropZone folderName={folderName} onDropFiles={upload}>
        <TopBar
          query={query}
          onSearch={setQuery}
          onNewFolder={() => setDialog({ name: "new-folder" })}
          onUpload={upload}
          isUploading={drive.isUploading}
        />

        <FolderTabs tabs={tabs} onOpen={openFolder} />

        <main className="flex-1 rounded-b-2xl bg-paper p-4 sm:rounded-tr-2xl sm:p-6">
          <h1 className="sr-only">{tabs.at(-1).name}</h1>

          {drive.error && (
            <p
              role="alert"
              className="mb-5 flex items-center justify-between gap-4 rounded-lg bg-danger px-4 py-3 text-white"
            >
              {drive.error}
              <button onClick={drive.clearError} className="font-bold underline">
                Dismiss
              </button>
            </p>
          )}

          {!drive.isLoading && visibleItems.length === 0 && (
            <EmptyState query={isSearching ? query.trim() : ""} />
          )}

          {visibleItems.length > 0 && (
            <>
              <p role="status" className="mb-4 text-muted">
                {isSearching
                  ? `${countLabel(visibleItems.length, "result")}, closest to My Drive first`
                  : countLabel(visibleItems.length, "item")}
              </p>
              <ul className="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-x-2 gap-y-4 sm:gap-x-4">
                {visibleItems.map((item) => (
                  <ItemTile
                    key={item.id}
                    item={item}
                    contents={getChildren(items, item.id)}
                    location={isSearching ? getPath(items, item.parentId) : null}
                    onOpen={() => openItem(item)}
                    onDownload={() => downloadFile(item)}
                    onRename={() => setDialog({ name: "rename", item })}
                    onDelete={() => setDialog({ name: "delete", item })}
                  />
                ))}
              </ul>
            </>
          )}
        </main>

        <footer className="pt-3 text-sm text-white/80">
          {countLabel(files.length, "file")}, {formatSize(totalSize)}. Saved only
          in this browser.
        </footer>
      </DropZone>

      {dialog?.name === "new-folder" && (
        <NameDialog
          title="New folder"
          buttonText="Create folder"
          onSave={createFolder}
          onClose={closeDialog}
        />
      )}
      {dialog?.name === "rename" && (
        <NameDialog
          title={`Rename ${dialog.item.type}`}
          startName={dialog.item.name}
          buttonText="Rename"
          onSave={(name) => drive.renameItem(dialog.item, name)}
          onClose={closeDialog}
        />
      )}
      {dialog?.name === "delete" && (
        <DeleteDialog
          item={dialog.item}
          items={items}
          onDelete={() => drive.deleteItem(dialog.item)}
          onClose={closeDialog}
        />
      )}
      {dialog?.name === "preview" && (
        <PreviewDialog item={dialog.item} onClose={closeDialog} />
      )}
    </>
  );
}
