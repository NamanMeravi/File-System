import { countLabel } from "@/lib/files";
import { bfs } from "@/lib/tree";
import Modal from "./Modal";

export default function DeleteDialog({ item, items, onDelete, onClose }) {
  // The same BFS that does the deleting tells the user what will go.
  const inside = bfs(items, item.id);
  const folderCount = inside.filter((child) => child.type === "folder").length;
  const fileCount = inside.length - folderCount;

  const parts = [];
  if (folderCount > 0) parts.push(countLabel(folderCount, "folder"));
  if (fileCount > 0) parts.push(countLabel(fileCount, "file"));

  function handleDelete() {
    onDelete();
    onClose();
  }

  return (
    <Modal title={`Delete "${item.name}"?`} onClose={onClose}>
      <p className="mb-6">
        {parts.length > 0 && (
          <>
            This also deletes everything inside it:{" "}
            <strong>{parts.join(" and ")}</strong>.{" "}
          </>
        )}
        You can&apos;t undo this.
      </p>
      <div className="flex justify-end gap-2">
        <button
          onClick={onClose}
          className="h-11 rounded-lg px-4 font-semibold hover:bg-tint"
        >
          Cancel
        </button>
        <button
          onClick={handleDelete}
          className="h-11 rounded-lg bg-danger px-4 font-semibold text-white hover:bg-[#a52a1e]"
        >
          Delete {item.type}
        </button>
      </div>
    </Modal>
  );
}
