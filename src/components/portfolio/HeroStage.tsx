import { useEffect, useRef, type ReactNode } from 'react';

// Layered hero in the style of a depth "diorama": every child with data-depth shifts by a different amount as the
// pointer moves (and a little on scroll), so the back layers feel far away and the front layers feel close.
// Movement is transform-only, runs only while the hero is on screen, and is off for reduced motion.
const POINTER_RANGE = 72;
const HOLD_SCREENS = 0.9;
const SCROLL_FACTOR = 0.22;

export function HeroStage({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = stage.current;
    if (!root) return;
    const layers = Array.from(root.querySelectorAll<HTMLElement>('[data-depth]')).map((el) => ({ el, depth: Number(el.dataset['depth'] ?? 0) }));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(pointer: fine)');
    const wide = window.matchMedia('(min-width: 900px)');
    // Same condition as the CSS that pins the hero so the next section can slide over it.
    const pinned = window.matchMedia('(min-width: 900px) and (min-height: 700px)');
    const hero = root.closest<HTMLElement>('.hero');
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let visible = true;
    let frame = 0;
    let last = 0;

    const apply = (time: number) => {
      frame = 0;
      const enabled = !reduce.matches;
      const scroll = enabled && wide.matches ? Math.min(window.scrollY, window.innerHeight) : 0;
      if (hero) {
        // 0 â†’ 1 while the next section slides over the hero; drives the fade/scale in CSS.
        const vh = window.innerHeight;
        // The hero holds still for HOLD_SCREENS of scrolling (matches .hero-track in CSS) so the cube can finish joining first.
        const hold = enabled ? vh * HOLD_SCREENS : 0;
        const covered = pinned.matches ? Math.min(Math.max((window.scrollY - hold) / vh, 0), 1) : 0;
        hero.style.setProperty('--hp', enabled ? covered.toFixed(3) : '0');
        // Scatter/join progress finishes within half a screen of scrolling, so the cube is fully assembled before the hero leaves view.
        const opened = Math.min(window.scrollY / (window.innerHeight * 0.5), 1);
        const eased = (1 - (1 - opened) * (1 - opened)).toFixed(3);
        hero.style.setProperty('--ho', enabled && pinned.matches ? eased : '0');
        // Cube faces start apart and join as you scroll; with no scroll animation they stay joined.
        hero.style.setProperty('--hj', enabled && pinned.matches ? eased : '1');
        hero.classList.toggle('is-covered', pinned.matches && window.scrollY > hold + vh * 1.05);
      }
      // Frame-rate independent easing, so the motion feels the same on 60 Hz and 120 Hz screens.
      const dt = last ? Math.min((time - last) / 1000, 0.1) : 0.016;
      last = time;
      const ease = 1 - Math.exp(-dt * 5);
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;
      root.style.setProperty('--px', enabled ? current.x.toFixed(3) : '0');
      root.style.setProperty('--py', enabled ? current.y.toFixed(3) : '0');
      for (const { el, depth } of layers) {
        if (!enabled) {
          el.style.transform = '';
          continue;
        }
        const x = -current.x * depth * POINTER_RANGE;
        const y = -current.y * depth * POINTER_RANGE * 0.6 + scroll * (0.35 - depth * 0.6) * SCROLL_FACTOR * 4;
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      }
      const settled = Math.abs(target.x - current.x) < 0.002 && Math.abs(target.y - current.y) < 0.002;
      if (visible && !settled) frame = requestAnimationFrame(apply);
      else last = 0;
    };
    const schedule = () => {
      if (visible && !frame) frame = requestAnimationFrame(apply);
    };
    const onPointer = (event: PointerEvent) => {
      if (!finePointer.matches || reduce.matches) return;
      target.x = (event.clientX / window.innerWidth - 0.5) * 2;
      target.y = (event.clientY / window.innerHeight - 0.5) * 2;
      schedule();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible) schedule();
    });
    observer.observe(root);
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      layers.forEach(({ el }) => (el.style.transform = ''));
      hero?.style.removeProperty('--hp');
      hero?.style.removeProperty('--ho');
      hero?.style.removeProperty('--hj');
      hero?.classList.remove('is-covered');
    };
  }, []);

  return (
    <div ref={stage} className="hero-stage">
      {children}
    </div>
  );
}
