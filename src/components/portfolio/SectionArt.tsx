// Decorative background artwork for sections. Everything draws with currentColor and theme tokens,
// so it adapts to light and dark and stays low-contrast behind the content.
const contour = (cx: number, cy: number, radius: number, seed: number) => {
  const points = Array.from({ length: 36 }, (_, i) => {
    const angle = (i / 36) * Math.PI * 2;
    const wobble = 1 + 0.16 * Math.sin(angle * 3 + seed) + 0.1 * Math.sin(angle * 5 - seed * 1.7);
    return [cx + Math.cos(angle) * radius * wobble, cy + Math.sin(angle) * radius * wobble * 0.72] as const;
  });
  return `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`;
};

export function ContourArt({ className = '' }: { className?: string }) {
  return (
    <svg className={`section-art ${className}`} viewBox="0 0 800 600" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={contour(400, 300, 40 + i * 28, 1.3)} fill="none" stroke="currentColor" strokeWidth="1.2" />
      ))}
    </svg>
  );
}

export function DotGridArt({ className = '' }: { className?: string }) {
  return (
    <svg className={`section-art ${className}`} viewBox="0 0 800 600" aria-hidden="true">
      <defs>
        <pattern id="dot-tile" width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.6" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="800" height="600" fill="url(#dot-tile)" />
    </svg>
  );
}

const codeRows: [number, number][] = [
  [0, 220], [28, 340], [28, 170], [56, 300], [28, 260], [0, 120], [0, 280], [28, 210], [56, 150], [28, 330], [0, 180], [28, 240], [56, 310], [28, 140], [0, 260],
];

export function CodeLinesArt({ className = '' }: { className?: string }) {
  return (
    <svg className={`section-art ${className}`} viewBox="0 0 640 480" aria-hidden="true">
      {codeRows.map(([indent, width], i) => (
        <g key={i}>
          <rect x={indent} y={i * 30} width={width} height="9" rx="4.5" fill="currentColor" opacity={i % 3 === 0 ? 1 : 0.7} />
          {i % 2 === 0 && <rect x={indent + width + 14} y={i * 30} width={60 + ((i * 37) % 90)} height="9" rx="4.5" fill="var(--violet)" />}
        </g>
      ))}
    </svg>
  );
}

export function HorizonArt({ className = '' }: { className?: string }) {
  return (
    <svg className={`section-art ${className}`} viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d="M0 220 L140 170 L300 215 L480 150 L660 210 L840 160 L1020 215 L1200 170 L1440 205" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M0 270 L180 235 L360 265 L560 220 L760 262 L960 228 L1160 266 L1440 236" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
      <path d="M0 305 L220 285 L480 300 L760 280 L1040 303 L1440 285" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4" />
    </svg>
  );
}
