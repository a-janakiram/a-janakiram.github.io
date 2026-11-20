import { useEffect, useRef, type CSSProperties } from 'react';

// A quiet pattern behind the hero: a field of small plus marks and a few faint wave lines. Nothing moves on its own:
// scrolling translates the layers (--ps is the scroll distance in px, written on the container; the CSS turns it into
// transform only). Each wave line slides sideways at its own (large) rate and drifts up or down, so the waves visibly
// run as you scroll. The paths are long enough to cover the largest slide (rate x 1080px of scroll).
const PERIOD = 320;
const waves = [
  { y: 250, amp: 32, width: 1, opacity: 0.9, rate: 1.6, dy: -0.12 },
  { y: 300, amp: 38, width: 0.9, opacity: 0.65, rate: 2.4, dy: 0.1 },
  { y: 350, amp: 44, width: 0.8, opacity: 0.45, rate: 3.2, dy: -0.08 },
  { y: 400, amp: 50, width: 0.7, opacity: 0.3, rate: 4, dy: 0.12 },
];

const wavePath = (y: number, amp: number) => {
  const cycles = 24;
  let d = `M0 ${y}`;
  for (let i = 0; i < cycles; i++) {
    const x = i * PERIOD;
    d += ` C${x + PERIOD * 0.25} ${y - amp} ${x + PERIOD * 0.25} ${y - amp} ${x + PERIOD * 0.5} ${y} S${x + PERIOD * 0.75} ${y + amp} ${x + PERIOD} ${y}`;
  }
  return d;
};

export function HeroPattern() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const distance = reduce.matches ? 0 : Math.min(window.scrollY, window.innerHeight * 1.2);
      el.style.setProperty('--ps', distance.toFixed(1));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
    };
  }, []);

  return (
    <div ref={root} className="hero-pattern" aria-hidden="true">
      <span className="pattern-plus" />
      <svg className="pattern-waves" viewBox={`0 0 ${PERIOD * 24} 640`} preserveAspectRatio="xMinYMid slice">
        {waves.map(({ y, amp, width, opacity, rate, dy }) => (
          <path key={y} className="pattern-wave" d={wavePath(y, amp)} fill="none" strokeWidth={width} style={{ opacity, '--rate': rate, '--dy': dy } as CSSProperties} />
        ))}
      </svg>
    </div>
  );
}
