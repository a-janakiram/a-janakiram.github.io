import { useEffect, useRef } from 'react';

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

const horizonLines = [
  { d: 'M0 220 L140 170 L300 215 L480 150 L660 210 L840 160 L1020 215 L1200 170 L1440 205', width: 0.8, base: 0.3, duration: 9 },
  { d: 'M0 270 L180 235 L360 265 L560 220 L760 262 L960 228 L1160 266 L1440 236', width: 0.6, base: 0.18, duration: 12 },
  { d: 'M0 305 L220 285 L480 300 L760 280 L1040 303 L1440 285', width: 0.5, base: 0.12, duration: 15 },
];

// Hill lines with a soft colour glow that keeps drifting along them. Each line has its own gradient, whose
// position is animated (SMIL) and whose colour drifts in CSS; both pause while the art is off screen.
export function HorizonArt({ className = '' }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = (visible: boolean) => {
      svg.classList.toggle('is-live', visible);
      if (visible && !reduce.matches) svg.unpauseAnimations();
      else svg.pauseAnimations();
    };
    sync(false);
    const observer = new IntersectionObserver(([entry]) => sync(Boolean(entry?.isIntersecting)));
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);
  return (
    <svg ref={ref} className={`section-art horizon-art ${className}`} viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        {horizonLines.map(({ duration }, i) => (
          <linearGradient key={i} id={`horizon-glow-${i}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0">
            <stop offset="0" className="horizon-stop" stopOpacity="0" />
            <stop offset="0.3" className="horizon-stop" stopOpacity="0" />
            <stop offset="0.5" className="horizon-stop" stopOpacity="0.7" />
            <stop offset="0.7" className="horizon-stop" stopOpacity="0" />
            <stop offset="1" className="horizon-stop" stopOpacity="0" />
            <animateTransform attributeName="gradientTransform" type="translate" from="-1440 0" to="1440 0" dur={`${duration * 1.4}s`} begin={`${-i * 4}s`} repeatCount="indefinite" />
          </linearGradient>
        ))}
      </defs>
      {horizonLines.map(({ d, width, base }) => (
        <path key={`base-${d}`} d={d} fill="none" stroke="currentColor" strokeWidth={width} style={{ opacity: base }} />
      ))}
      {horizonLines.map(({ d, width }, i) => (
        <path key={`flow-${d}`} d={d} fill="none" stroke={`url(#horizon-glow-${i})`} strokeWidth={width + 0.3} />
      ))}
    </svg>
  );
}
