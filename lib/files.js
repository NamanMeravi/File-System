import {
  FaFile,
  FaFileAudio,
  FaFileCode,
  FaFileExcel,
  FaFileImage,
  FaFileLines,
  FaFilePdf,
  FaFilePowerpoint,
  FaFileVideo,
  FaFileWord,
  FaFileZipper,
} from "react-icons/fa6";

// To support a new file type, add its extension to one of these lists.
const FILE_KINDS = [
  { kind: "image", Icon: FaFileImage, color: "#0f9d8a", extensions: ["png", "jpg", "jpeg", "gif", "webp", "svg", "avif", "bmp"] },
  { kind: "video", Icon: FaFileVideo, color: "#8b4fd6", extensions: ["mp4", "webm", "mov", "mkv", "avi"] },
  { kind: "audio", Icon: FaFileAudio, color: "#d6458b", extensions: ["mp3", "wav", "ogg", "m4a", "flac"] },
  { kind: "pdf", Icon: FaFilePdf, color: "#d9402f", extensions: ["pdf"] },
  { kind: "document", Icon: FaFileWord, color: "#2f6bdc", extensions: ["doc", "docx", "odt", "rtf"] },
  { kind: "spreadsheet", Icon: FaFileExcel, color: "#23884f", extensions: ["xls", "xlsx", "csv", "ods"] },
  { kind: "slides", Icon: FaFilePowerpoint, color: "#e06a1b", extensions: ["ppt", "pptx", "odp"] },
  { kind: "archive", Icon: FaFileZipper, color: "#8a6420", extensions: ["zip", "rar", "7z", "tar", "gz"] },
  { kind: "code", Icon: FaFileCode, color: "#0b84a5", extensions: ["js", "jsx", "ts", "tsx", "html", "css", "json", "py", "java", "c", "cpp"] },
  { kind: "text", Icon: FaFileLines, color: "#5c6f8c", extensions: ["txt", "md", "log"] },
];

const OTHER_KIND = { kind: "other", Icon: FaFile, color: "#74837c" };

// "report.PDF" gives { kind: "pdf", Icon, color }
export function getFileKind(name) {
  const extension = name.split(".").pop().toLowerCase();
  return (
    FILE_KINDS.find((entry) => entry.extensions.includes(extension)) ?? OTHER_KIND
  );
}

// 1536 gives "1.5 KB"
export function formatSize(bytes) {
  const units = ["B", "KB", "MB", "GB"];
  let size = bytes;
  let unit = 0;
  while (size >= 1024 && unit < units.length - 1) {
    size = size / 1024;
    unit++;
  }
  return `${unit === 0 ? size : size.toFixed(1)} ${units[unit]}`;
}

// 1, "file" gives "1 file"  |  3, "file" gives "3 files"
export function countLabel(count, word) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}

export function downloadFile(item) {
  const url = URL.createObjectURL(item.file);
  const link = document.createElement("a");
  link.href = url;
  link.download = item.name;
  link.click();
  // Give the browser a moment to start the download before freeing the URL.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
