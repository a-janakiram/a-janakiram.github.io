import { useEffect, useRef } from 'react';
import { profile } from '@/data/profile';

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (from: number, to: number, t: number) => from + (to - from) * t;

// One portrait that travels from the hero into the About section. It is fixed to the viewport and follows an empty
// "slot" in each section: [data-portrait-slot="hero"] and [data-portrait-slot="about"]. While the page scrolls it
// blends the two slot rectangles (position and size), so it reads as the same picture sliding down into the next
// section. Only transform, width and height are written, no scroll hijacking, and reduced motion just swaps slots.
export function HeroPortrait() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const update = () => {
      frame = 0;
      const heroSlot = document.querySelector<HTMLElement>('[data-portrait-slot="hero"]');
      if (!heroSlot) return;
      const aboutSlot = document.querySelector<HTMLElement>('[data-portrait-slot="about"]');
      const from = heroSlot.getBoundingClientRect();
      const to = aboutSlot?.getBoundingClientRect();
      const viewport = window.innerHeight;
      let t = 0;
      if (to) {
        // Landed once the About slot is vertically centred in the viewport.
        const end = Math.max(to.top + window.scrollY - (viewport - to.height) / 2, 1);
        const progress = clamp(window.scrollY / end);
        t = reduce.matches ? Math.round(progress) : smooth(progress);
      }
      const target = to ?? from;
      const x = lerp(from.left, target.left, t);
      const y = lerp(from.top, target.top, t);
      const width = lerp(from.width, target.width, t);
      const height = lerp(from.height, target.height, t);
      el.style.width = `${width.toFixed(1)}px`;
      el.style.height = `${height.toFixed(1)}px`;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      // Original in the hero, turned around as it settles into About (see .portrait-flip in styles.css).
      el.style.setProperty('--flip', t.toFixed(3));
      el.classList.toggle('is-offscreen', y + height < 0 || y > viewport);
      el.classList.add('is-ready');
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    // Layout moves when fonts load and when the lazy sections mount, neither of which fires a scroll event.
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    void document.fonts?.ready.then(schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  // Hover tilt and rim glow. The portrait is not clickable (pointer-events are off so it never blocks the page), so
  // hover is detected from the pointer position. The card leans toward the pointer (--tx/--ty, eased) and the figure
  // lifts and lights up its outline (--lift).
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let hovering = false;
    let amount = 0;
    let frame = 0;
    const target = { x: 0, y: 0 };
    const tilt = { x: 0, y: 0 };

    const tick = () => {
      amount += ((hovering ? 1 : 0) - amount) * 0.1;
      tilt.x += (target.x - tilt.x) * 0.12;
      tilt.y += (target.y - tilt.y) * 0.12;
      if (!hovering && amount < 0.01 && Math.abs(tilt.x) < 0.005 && Math.abs(tilt.y) < 0.005) {
        amount = 0;
        frame = 0;
        for (const name of ['--tx', '--ty', '--lift']) el.style.removeProperty(name);
        return;
      }
      el.style.setProperty('--tx', tilt.x.toFixed(3));
      el.style.setProperty('--ty', tilt.y.toFixed(3));
      el.style.setProperty('--lift', amount.toFixed(3));
      frame = requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      const box = el.getBoundingClientRect();
      const inside = !el.classList.contains('is-offscreen') && box.width > 0 && event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
      if (inside) {
        target.x = ((event.clientX - box.left) / box.width - 0.5) * 2;
        target.y = ((event.clientY - box.top) / box.height - 0.5) * 2;
      } else {
        target.x = 0;
        target.y = 0;
      }
      hovering = inside;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => {
      hovering = false;
      target.x = 0;
      target.y = 0;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
    };
  }, []);

  const photo = profile.about;
  return (
    <>
      <div ref={root} className="flight-portrait">
        <div className="portrait-card">
          <div className="portrait-flip">
            <img className="portrait-light" src={photo.light} alt={photo.alt} width={photo.width} height={photo.height} decoding="async" fetchPriority="high" style={{ objectPosition: photo.objectPosition }} />
            <img className="portrait-dark" src={photo.dark} alt={photo.alt} width={photo.width} height={photo.height} decoding="async" fetchPriority="high" style={{ objectPosition: photo.objectPosition }} />
          </div>
        </div>
      </div>
    </>
  );
}
