import { useEffect, useRef } from "react";
import { useDropTarget } from "@/hooks/useDropTarget";

// The path to the open folder, drawn as folder tabs. The last tab is the
// folder you are in, so it joins the white page below it.
export default function FolderTabs({ tabs, onOpen, canDropOn, onDropOn }) {
  const list = useRef(null);
  const currentId = tabs.at(-1).id;

  // On a long path, scroll sideways so the current tab is in view.
  useEffect(() => {
    list.current.scrollLeft = list.current.scrollWidth;
  }, [currentId]);

  return (
    <nav aria-label="Folder path">
      <ol ref={list} className="flex items-end gap-1 overflow-x-auto [scrollbar-width:none]">
        {tabs.map((tab) => (
          <Tab
            key={tab.id}
            name={tab.name}
            isCurrent={tab.id === currentId}
            onOpen={() => onOpen(tab.id)}
            canDrop={tab.id !== currentId && canDropOn(tab.id)}
            onDrop={(event) => onDropOn(tab.id, event)}
          />
        ))}
      </ol>
    </nav>
  );
}

// Dropping an item on a tab moves it up, out of the folder you are in.
function Tab({ name, isCurrent, onOpen, canDrop, onDrop }) {
  const { isOver, dropProps } = useDropTarget(canDrop, onDrop);

  let colors = "bg-desk-dark hover:bg-tint";
  if (isOver) colors = "bg-manila";
  if (isCurrent) colors = "cursor-default bg-paper";

  return (
    <li className="shrink-0">
      <button
        {...dropProps}
        onClick={() => !isCurrent && onOpen()}
        aria-current={isCurrent ? "page" : undefined}
        className={`block max-w-52 truncate rounded-t-xl px-5 pb-2 -outline-offset-4! ${colors} ${
          isCurrent ? "pt-3 text-lg font-bold" : "pt-2"
        }`}
      >
        {name}
      </button>
    </li>
  );
}
