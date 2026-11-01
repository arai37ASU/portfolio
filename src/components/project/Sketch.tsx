// A drawing-board sketch for a planned project. It has no axes labels or values on purpose,
// so it can't be read as real data. Swap it for screenshots once the project exists.
const grid = [40, 90, 140, 190];
const bars = [
  { x: 362, y: 150, height: 60 },
  { x: 392, y: 110, height: 100 },
  { x: 422, y: 130, height: 80 },
  { x: 452, y: 84, height: 126 },
];

export function Sketch() {
  return (
    <svg className="sketch" viewBox="0 0 520 240" fill="none" aria-hidden="true">
      <rect x="0.5" y="0.5" width="519" height="239" stroke="currentColor" strokeOpacity="0.34" />
      {grid.map((y) => (
        <line key={y} x1="28" x2="330" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.16" />
      ))}
      <line x1="28" x2="28" y1="24" y2="210" stroke="currentColor" strokeOpacity="0.5" />
      <line x1="28" x2="330" y1="210" y2="210" stroke="currentColor" strokeOpacity="0.5" />
      <g className="sketch-line">
        <path
          d="M28 176 C70 170 86 120 130 126 S190 174 232 132 S292 62 330 70"
          stroke="currentColor"
          strokeDasharray="5 6"
          strokeWidth="1.5"
        />
        {[[130, 126], [232, 132], [330, 70]].map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r="4" fill="var(--burgundy)" stroke="currentColor" />
        ))}
      </g>
      {bars.map((bar) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={bar.y}
          width="20"
          height={bar.height}
          stroke="currentColor"
          strokeDasharray="3 4"
          strokeOpacity="0.7"
        />
      ))}
      <line x1="352" x2="492" y1="210" y2="210" stroke="currentColor" strokeOpacity="0.5" />
    </svg>
  );
}
