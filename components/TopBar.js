import { useRef } from "react";
import { FaArrowUpFromBracket, FaFolderPlus, FaMagnifyingGlass } from "react-icons/fa6";
import { MdDriveFolderUpload } from "react-icons/md";
import FolderIcon from "./FolderIcon";

export default function TopBar({ query, onSearch, onNewFolder, onUpload, isUploading }) {
  // The real file inputs are hidden. Our own buttons click them for the user.
  const fileInput = useRef(null);
  const folderInput = useRef(null);

  function handleFilesChosen(event) {
    onUpload([...event.target.files]);
    // Clear it, so choosing the same file again still counts as a change.
    event.target.value = "";
  }

  return (
    <header className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-4 sm:gap-x-6">
      <div className="flex items-center gap-2.5 text-white">
        <FolderIcon className="w-10" sheetColors={["#0f9d8a", "#d9402f"]} />
        <span className="text-2xl font-bold tracking-tight">Filebox</span>
      </div>

      <label className="relative order-last w-full text-white lg:order-none lg:w-auto lg:flex-1">
        <span className="sr-only">Search files and folders</span>
        <FaMagnifyingGlass className="absolute top-1/2 left-4 -translate-y-1/2" />
        <input
          type="search"
          value={query}
          onChange={(event) => onSearch(event.target.value)}
          placeholder="Search files and folders"
          className="h-11 w-full rounded-lg bg-desk-light pr-4 pl-11 [color-scheme:dark] placeholder:text-white/80"
        />
      </label>

      <div className="ml-auto flex gap-2">
        <button
          onClick={onNewFolder}
          className="flex h-11 items-center gap-2 rounded-lg px-3 font-semibold text-white hover:bg-desk-light sm:px-4"
        >
          <FaFolderPlus className="text-lg" />
          <span className="max-md:sr-only">New folder</span>
        </button>
        {/* Hidden on phones, where most browsers can't choose a folder */}
        <button
          onClick={() => folderInput.current.click()}
          disabled={isUploading}
          className="hidden h-11 items-center gap-2 rounded-lg px-4 font-semibold text-white hover:bg-desk-light disabled:opacity-70 sm:flex"
        >
          <MdDriveFolderUpload className="text-2xl" />
          Upload folder
        </button>
        <button
          onClick={() => fileInput.current.click()}
          disabled={isUploading}
          className="flex h-11 items-center gap-2 rounded-lg bg-manila px-4 font-semibold text-ink hover:bg-manila-light disabled:opacity-70"
        >
          <FaArrowUpFromBracket />
          <span>
            {isUploading ? "Uploading…" : "Upload"}
            {!isUploading && <span className="max-sm:hidden"> files</span>}
          </span>
        </button>
        <input ref={fileInput} type="file" multiple hidden onChange={handleFilesChosen} />
        {/* webkitdirectory makes the browser ask for a folder instead of files */}
        <input ref={folderInput} type="file" webkitdirectory="" hidden onChange={handleFilesChosen} />
      </div>
    </header>
  );
}
