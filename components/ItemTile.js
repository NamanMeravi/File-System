import { formatSize, getFileKind, countLabel } from "@/lib/files";
import { useFileSource } from "@/hooks/useFileSource";
import FolderIcon from "./FolderIcon";
import ItemMenu from "./ItemMenu";

// One file or folder in the grid.
export default function ItemTile({
  item,
  contents,
  location,
  onOpen,
  onDownload,
  onRename,
  onDelete,
}) {
  const isFolder = item.type === "folder";

  return (
    <li className="group relative">
      <button
        onClick={onOpen}
        title={item.name}
        className="flex h-full w-full flex-col items-center rounded-xl px-3 pt-5 pb-3 text-center hover:bg-tint"
      >
        <span className="mb-3 flex h-24 items-center justify-center">
          {isFolder ? (
            <FolderIcon
              className="w-28"
              sheetColors={contents.map((child) =>
                child.type === "folder" ? "#d9962a" : getFileKind(child.name).color,
              )}
            />
          ) : (
            <FileIcon item={item} />
          )}
        </span>

        <span className="line-clamp-2 leading-snug font-semibold wrap-anywhere">
          {item.name}
        </span>
        <span className="mt-0.5 text-sm text-muted">
          {isFolder ? countLabel(contents.length, "item") : formatSize(item.size)}
        </span>
        {location && (
          <span className="mt-0.5 line-clamp-2 text-sm text-muted wrap-anywhere">
            in {location.map((folder) => folder.name).join(" / ")}
          </span>
        )}
      </button>

      <ItemMenu
        itemName={item.name}
        onDownload={isFolder ? null : onDownload}
        onRename={onRename}
        onDelete={onDelete}
      />
    </li>
  );
}

// Images show themselves. Every other file shows the icon for its kind.
function FileIcon({ item }) {
  const { kind, Icon, color } = getFileKind(item.name);
  if (kind === "image") return <Thumbnail file={item.file} />;
  return <Icon className="text-7xl" style={{ color }} aria-hidden="true" />;
}

function Thumbnail({ file }) {
  const image = useFileSource(file);
  return (
    // next/image is for images on a server. These live in the browser.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={image}
      alt=""
      loading="lazy"
      draggable={false}
      className="max-h-24 max-w-24 rounded-sm border-4 border-white shadow-md"
    />
  );
}
