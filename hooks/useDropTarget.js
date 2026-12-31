import { useState } from "react";

// Lets a folder accept an item that is dragged onto it.
// Spread dropProps on the element, and use isOver to highlight it.
export function useDropTarget(canDrop, onDrop) {
  const [isOver, setIsOver] = useState(false);

  // No handlers means the browser shows its "can't drop here" cursor.
  if (!canDrop) return { isOver: false, dropProps: {} };

  const dropProps = {
    onDragOver(event) {
      // Browsers block dropping by default. This allows it here.
      event.preventDefault();
      setIsOver(true);
    },
    onDragLeave(event) {
      // Moving over the icon or the name inside doesn't count as leaving.
      if (!event.currentTarget.contains(event.relatedTarget)) setIsOver(false);
    },
    onDrop(event) {
      event.preventDefault();
      setIsOver(false);
      onDrop(event);
    },
  };

  return { isOver, dropProps };
}

