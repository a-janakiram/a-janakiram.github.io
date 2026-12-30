import { useEffect, useRef, type CSSProperties } from 'react';
import { Code2, Sparkles, Terminal } from 'lucide-react';

// Three decorative chips that float in the hero and fly outward as the page scrolls away from it.
// Progress (--ho, 0 → 1) is written on the container; the CSS turns it into transform and opacity only.
const chips = [
  { Icon: Code2, className: 'hero-icon-a', dx: -420, dy: -220, rot: -28 },
  { Icon: Sparkles, className: 'hero-icon-b', dx: 380, dy: -260, rot: 32 },
  { Icon: Terminal, className: 'hero-icon-c', dx: 460, dy: 60, rot: 24 },
];

export function HeroIcons() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const progress = reduce.matches ? 0 : Math.min(Math.max(window.scrollY / (window.innerHeight * 0.55), 0), 1);
      el.style.setProperty('--ho', (1 - (1 - progress) * (1 - progress)).toFixed(3));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div ref={root} className="hero-icons" aria-hidden="true">
      {chips.map(({ Icon, className, dx, dy, rot }) => (
        <span key={className} className={`hero-icon ${className}`} style={{ '--dx': `${dx}px`, '--dy': `${dy}px`, '--rot': `${rot}deg` } as CSSProperties}>
          <span className="hero-icon-chip">
            <Icon />
          </span>
        </span>
      ))}
    </div>
  );
}
