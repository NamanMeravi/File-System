import { useEffect, useRef } from "react";

// Shows a stored file in an <img>, <video>, <audio> or <iframe>.
// Use it like this:  const image = useFileSource(file);  <img ref={image} />
//
// The browser gives us a temporary URL for the file. We free it again when the
// element leaves the screen, so it doesn't stay in memory.
export function useFileSource(file) {
  const element = useRef(null);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    element.current.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);

  return element;
}
