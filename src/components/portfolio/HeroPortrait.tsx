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

  const photo = profile.about;
  return (
    <div ref={root} className="flight-portrait">
      <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} decoding="async" fetchPriority="high" style={{ objectPosition: photo.objectPosition }} />
    </div>
  );
}
