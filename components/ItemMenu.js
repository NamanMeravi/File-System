import { useRef, useState } from "react";
import { FaDownload, FaEllipsisVertical, FaPen, FaTrash } from "react-icons/fa6";

// The three-dot button on a tile, and the small menu it opens.
export default function ItemMenu({ itemName, onDownload, onRename, onDelete }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef(null);

  function choose(action) {
    setIsOpen(false);
    action();
  }

  function handleKeyDown(event) {
    if (event.key === "Escape" && isOpen) {
      setIsOpen(false);
      menuButton.current.focus();
    }
  }

  const rowStyle = "flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-tint";

  return (
    <div className="absolute top-1 right-1" onKeyDown={handleKeyDown}>
      <button
        ref={menuButton}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={`Actions for ${itemName}`}
        className="grid size-9 place-items-center rounded-full text-muted hover:bg-white hover:text-ink"
      >
        <FaEllipsisVertical />
      </button>

      {isOpen && (
        <>
          {/* An invisible layer over the page: clicking anywhere closes the menu */}
          <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 z-20 w-36 overflow-hidden rounded-lg bg-white py-1 shadow-lg ring-1 ring-ink/15">
            {onDownload && (
              <button className={rowStyle} onClick={() => choose(onDownload)}>
                <FaDownload /> Download
              </button>
            )}
            <button className={rowStyle} onClick={() => choose(onRename)}>
              <FaPen /> Rename
            </button>
            <button className={`${rowStyle} text-danger`} onClick={() => choose(onDelete)}>
              <FaTrash /> Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}
