import { useEffect, useState } from "react";
import { FaDownload } from "react-icons/fa6";
import { useFileSource } from "@/hooks/useFileSource";
import { downloadFile, formatSize, getFileKind } from "@/lib/files";
import Modal from "./Modal";

export default function PreviewDialog({ item, onClose }) {
  return (
    <Modal title={item.name} onClose={onClose} isWide>
      <Preview item={item} />
      <div className="mt-5 flex items-center justify-end gap-2">
        <span className="mr-auto text-muted">{formatSize(item.size)}</span>
        <button
          onClick={onClose}
          className="h-11 rounded-lg px-4 font-semibold hover:bg-tint"
        >
          Close
        </button>
        <button
          onClick={() => downloadFile(item)}
          className="flex h-11 items-center gap-2 rounded-lg bg-primary px-4 font-semibold text-white hover:bg-primary-dark"
        >
          <FaDownload /> Download
        </button>
      </div>
    </Modal>
  );
}

// Picks the right way to show each kind of file.
function Preview({ item }) {
  const { kind, Icon, color } = getFileKind(item.name);
  const source = { file: item.file, name: item.name };

  if (kind === "image") return <ImagePreview {...source} />;
  if (kind === "video") return <VideoPreview {...source} />;
  if (kind === "audio") return <AudioPreview {...source} />;
  if (kind === "text" || kind === "code") return <TextPreview {...source} />;
  // Check the real type here, not only the name. A web page renamed to .pdf
  // must not be able to run inside our app.
  if (item.file.type === "application/pdf") return <PdfPreview {...source} />;

  return (
    <div className="flex flex-col items-center gap-4 rounded-lg bg-tint py-16 text-center">
      <Icon className="text-7xl" style={{ color }} aria-hidden="true" />
      <p>This type of file can&apos;t be previewed. Download it to open it.</p>
    </div>
  );
}

function ImagePreview({ file, name }) {
  const image = useFileSource(file);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={image} alt={name} className="mx-auto max-h-[65vh] rounded-lg" />
  );
}

function VideoPreview({ file, name }) {
  const video = useFileSource(file);
  return <video ref={video} controls aria-label={name} className="mx-auto max-h-[65vh] rounded-lg" />;
}

function AudioPreview({ file, name }) {
  const audio = useFileSource(file);
  return <audio ref={audio} controls aria-label={name} className="w-full" />;
}

function PdfPreview({ file, name }) {
  const frame = useFileSource(file);
  return <iframe ref={frame} title={name} className="h-[65vh] w-full rounded-lg bg-tint" />;
}

function TextPreview({ file }) {
  const [text, setText] = useState("");

  useEffect(() => {
    // The first 100 KB is plenty for a preview, and keeps huge files fast.
    file.slice(0, 100 * 1024).text().then(setText);
  }, [file]);

  return (
    <pre className="max-h-[65vh] overflow-auto rounded-lg bg-tint p-4 text-sm whitespace-pre-wrap wrap-anywhere">
      {text}
    </pre>
  );
}
