import FolderIcon from "./FolderIcon";

export default function EmptyState({ query }) {
  return (
    <div className="flex flex-col items-center py-16 text-center">
      <FolderIcon className="mb-6 w-40" />
      <p className="text-xl font-bold wrap-anywhere">
        {query ? `Nothing is named "${query}"` : "This folder is empty"}
      </p>
      <p className="mt-1 max-w-sm text-muted">
        {query
          ? "Check the spelling, or try just part of the name."
          : "Drop files anywhere on this page, or use the buttons at the top."}
      </p>
    </div>
  );
}
