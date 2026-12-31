import { useEffect, useRef } from "react";

// The path to the open folder, drawn as folder tabs. The last tab is the
// folder you are in, so it joins the white page below it.
export default function FolderTabs({ tabs, onOpen }) {
  const list = useRef(null);
  const currentId = tabs.at(-1).id;

  // On a long path, scroll sideways so the current tab is in view.
  useEffect(() => {
    list.current.scrollLeft = list.current.scrollWidth;
  }, [currentId]);

  return (
    <nav aria-label="Folder path">
      <ol ref={list} className="flex items-end gap-1 overflow-x-auto [scrollbar-width:none]">
        {tabs.map((tab) => {
          const isCurrent = tab.id === currentId;
          return (
            <li key={tab.id} className="shrink-0">
              <button
                onClick={() => !isCurrent && onOpen(tab.id)}
                aria-current={isCurrent ? "page" : undefined}
                className={`block max-w-52 truncate rounded-t-xl px-5 -outline-offset-4! ${
                  isCurrent
                    ? "cursor-default bg-paper pt-3 pb-2 text-lg font-bold outline-desk!"
                    : "bg-desk-light pt-2 pb-2 text-white hover:bg-[#397a68]"
                }`}
              >
                {tab.name}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
