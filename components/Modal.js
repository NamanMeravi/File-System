import { useEffect, useRef } from "react";

// A popup window. The browser's own <dialog> element does the hard parts:
// it dims the page, keeps keyboard focus inside and closes on Escape.
export default function Modal({ title, onClose, isWide = false, children }) {
  const dialog = useRef(null);

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  function closeIfBackdrop(event) {
    if (event.target === dialog.current) onClose();
  }

  return (
    <dialog
      ref={dialog}
      aria-label={title}
      onClose={onClose}
      onMouseDown={closeIfBackdrop}
      className={`m-auto w-[calc(100%-2rem)] rounded-2xl bg-paper text-ink backdrop:bg-ink/60 ${
        isWide ? "max-w-4xl" : "max-w-md"
      }`}
    >
      <div className="p-6">
        <h2 className="mb-4 text-xl font-bold wrap-anywhere">{title}</h2>
        {children}
      </div>
    </dialog>
  );
}
