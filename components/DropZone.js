import { useState } from "react";

// Wraps the whole page, so files can be dropped anywhere on it.
export default function DropZone({ folderName, onDropFiles, children }) {
  const [isDragging, setIsDragging] = useState(false);

  function handleDragEnter(event) {
    // Ignore dragged text and links. We only want files.
    if (event.dataTransfer.types.includes("Files")) setIsDragging(true);
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);

    // A dropped folder doesn't arrive as a list of files, so keep only the files.
    // To add a folder, people use the Upload folder button.
    const files = [...event.dataTransfer.items]
      .filter((entry) => entry.webkitGetAsEntry()?.isFile)
      .map((entry) => entry.getAsFile());

    onDropFiles(files);
  }

  return (
    <div
      onDragEnter={handleDragEnter}
      className="mx-auto flex min-h-dvh max-w-7xl flex-col p-4 sm:p-6"
    >
      {children}

      {isDragging && (
        <div
          onDragOver={(event) => event.preventDefault()}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className="fixed inset-0 z-30 grid place-items-center bg-desk p-6"
        >
          <p className="pointer-events-none grid size-full place-items-center rounded-2xl border-4 border-dashed border-manila text-center text-3xl font-bold text-white wrap-anywhere">
            Drop to add to {folderName}
          </p>
        </div>
      )}
    </div>
  );
}
