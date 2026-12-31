import { useState } from "react";
import Modal from "./Modal";

// Asks for a name. Used for both "New folder" and "Rename".
export default function NameDialog({ title, startName = "", buttonText, onSave, onClose }) {
  const [name, setName] = useState(startName);

  function handleSubmit(event) {
    event.preventDefault();
    onSave(name.trim());
    onClose();
  }

  // Select "photo" but not ".png", so typing keeps the file extension.
  function selectName(event) {
    const dot = startName.lastIndexOf(".");
    event.target.setSelectionRange(0, dot > 0 ? dot : startName.length);
  }

  return (
    <Modal title={title} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <label className="mb-6 block">
          <span className="mb-1.5 block font-semibold">Name</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            onFocus={selectName}
            maxLength={100}
            className="h-11 w-full rounded-lg border-2 border-muted/50 px-3"
          />
        </label>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="h-11 rounded-lg px-4 font-semibold hover:bg-tint"
          >
            Cancel
          </button>
          <button
            disabled={name.trim() === ""}
            className="h-11 rounded-lg bg-primary px-4 font-semibold text-white hover:bg-primary-dark disabled:opacity-50"
          >
            {buttonText}
          </button>
        </div>
      </form>
    </Modal>
  );
}
