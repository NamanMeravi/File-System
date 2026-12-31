// A manila folder with up to three sheets of paper peeking out.
// Each sheet has the colour of a real file inside, so you can see what a
// folder holds before opening it. An empty folder shows no sheets.
const SHEETS = [
  { x: 16, y: 15, tilt: -5 },
  { x: 40, y: 11, tilt: 2 },
  { x: 62, y: 16, tilt: 7 },
];

// isOpen lifts the sheets and lowers the front, ready for something to drop in.
export default function FolderIcon({ sheetColors = [], isOpen = false, className = "" }) {
  return (
    <svg viewBox="0 0 120 96" className={className} aria-hidden="true">
      {/* Back of the folder, with its tab */}
      <path
        d="M8 22a8 8 0 0 1 8-8h25a8 8 0 0 1 6 2.7l5 5.6a8 8 0 0 0 6 2.7h46a8 8 0 0 1 8 8v47a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8z"
        className="fill-manila-dark"
      />

      {/* The sheets slide up a little when you hover the tile */}
      <g
        className={`transition-transform duration-200 motion-reduce:transition-none ${
          isOpen ? "-translate-y-2.5" : "group-hover:-translate-y-1.5"
        }`}
      >
        {sheetColors.slice(0, 3).map((color, index) => {
          const { x, y, tilt } = SHEETS[index];
          return (
            <g key={index} transform={`rotate(${tilt} ${x + 20} 50)`}>
              <rect x={x} y={y} width="42" height="60" rx="4" fill="#fff" stroke="#0002" />
              <rect x={x + 6} y={y + 6} width="30" height="7" rx="2" fill={color} />
              <rect x={x + 6} y={y + 17} width="22" height="3" rx="1.5" fill="#0002" />
            </g>
          );
        })}
      </g>

      {/* Front of the folder */}
      <g
        className={`origin-bottom transition-transform duration-200 motion-reduce:transition-none ${
          isOpen ? "scale-y-80" : ""
        }`}
      >
        <path
          d="M4 46a7 7 0 0 1 7-7.5h98a7 7 0 0 1 7 7.5l-3 35a8 8 0 0 1-8 7H15a8 8 0 0 1-8-7z"
          className="fill-manila"
        />
        <path d="M11 38.5h98a7 7 0 0 1 7 7.5l-.2 2H4.2L4 46a7 7 0 0 1 7-7.5z" className="fill-manila-light" />
      </g>
    </svg>
  );
}
