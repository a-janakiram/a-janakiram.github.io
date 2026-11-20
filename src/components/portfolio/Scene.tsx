import { useEffect, useRef, type ReactNode } from 'react';

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);
const smooth = (t: number) => t * t * (3 - 2 * t);

type SceneProps = {
  image: { src: string };
  // Chapter marker shown over the picture, taken from the section that follows it.
  number?: string;
  title?: string;
  // Pinned scenes hold the picture on screen while the next section slides up over it.
  pinned?: boolean;
  className?: string;
  // Custom caption (used by the closing statement). Without it the chapter marker is shown.
  children?: ReactNode;
};

// A full-bleed picture that links two sections. As it scrolls in, the picture opens from a rounded card to the full
// width of the page and eases its zoom; the next section (.sheet) then slides over it like a curtain. Scroll
// progress is written as CSS variables (--p open, --q travel, --c caption) so the layout and styling stay in CSS and
// only transform/clip-path change. Small screens and reduced motion get the plain, un-pinned picture.
export function Scene({ image, number, title, pinned = false, className = '', children }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wide = window.matchMedia('(min-width: 900px)');
    let frame = 0;
    let visible = false;

    const write = (p: number, q: number, c: number, f: number) => {
      el.style.setProperty('--p', p.toFixed(3));
      el.style.setProperty('--q', q.toFixed(3));
      el.style.setProperty('--c', c.toFixed(3));
      // Caption travel, -1 (above the picture) → 0 (middle) → 1 (below the picture); the CSS turns it into a translate.
      el.style.setProperty('--f', f.toFixed(3));
    };
    const update = () => {
      frame = 0;
      if (reduce.matches) {
        write(1, 0.5, 1, 0);
        return;
      }
      if (!visible) return;
      const viewport = window.innerHeight;
      const box = el.getBoundingClientRect();
      const hold = pinned && wide.matches;
      const p = smooth(clamp((viewport - box.top) / (viewport * (hold ? 1 : 0.8))));
      const q = hold ? clamp(-box.top / Math.max(box.height - viewport, 1)) : clamp((viewport - box.top) / (viewport + box.height));
      const c = clamp((p - 0.6) / 0.4) * (hold ? 1 - clamp((q - 0.8) / 0.2) : 1);
      // Pinned: the title comes down from the top to the middle while the picture opens, then keeps sliding down while
      // the next section covers it. Unpinned: it crosses the picture from top to bottom over the whole pass.
      const f = hold ? clamp((viewport - box.top) / viewport) - 1 + q * 0.6 : (q - 0.5) * 2;
      write(p, q, c, f);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        schedule();
      },
      { rootMargin: '120px 0px' },
    );
    observer.observe(el);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reduce.addEventListener('change', schedule);
    wide.addEventListener('change', schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reduce.removeEventListener('change', schedule);
      wide.removeEventListener('change', schedule);
    };
  }, [pinned]);

  return (
    <div ref={root} className={`scene ${pinned ? 'scene-pinned' : ''} ${className}`}>
      <div className="scene-pin">
        <div className="scene-frame">
          <img className="scene-image " src={image.src} alt="" loading="lazy" decoding="async" />
          <div className="scene-shade" />
          <div className="scene-caption" aria-hidden={children ? undefined : true}>
            {children ?? (
              <>
                <span className="scene-number">{number}</span>
                <strong className="scene-title">{title}</strong>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
