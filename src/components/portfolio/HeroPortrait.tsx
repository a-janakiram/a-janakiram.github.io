import { useEffect, useRef, type CSSProperties } from 'react';
import { profile } from '@/data/profile';

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (from: number, to: number, t: number) => from + (to - from) * t;

// One portrait that travels from the hero into the About section. It is fixed to the viewport and follows an empty
// "slot" in each section: [data-portrait-slot="hero"] and [data-portrait-slot="about"]. While the page scrolls it
// blends the two slot rectangles (position and size), so it reads as the same picture gliding into the next section.
// On the way it floats along an arc, leans in 3D and casts a deeper shadow. On wide screens it wraps around the screen:
// as it leaves through the right edge a mirrored twin enters from the left, so the two halves always add up to one
// picture, and the twin carries on to About. The picture is never warped.
// Everything follows scroll progress; reduced motion just swaps slots.
export function HeroPortrait() {
  const root = useRef<HTMLDivElement>(null);
  const twinRoot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const twin = twinRoot.current;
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
      const height = lerp(from.height, target.height, t);
      const width = lerp(from.width, target.width, t);
      const wide = window.innerWidth > 860;
      // Wide screens: the photo travels off the right edge while a mirrored twin (the clone) enters from the left at
      // the same moment, one viewport width behind, so a face half past the right edge is half visible on the left.
      // The twin carries on to About. Narrow screens (stacked layout) and reduced motion keep one orientation.
      const wraps = !!to && wide && !reduce.matches;
      const lift = reduce.matches ? 0 : Math.sin(t * Math.PI);
      const y = lerp(from.top, target.top, t) - lift * height * 0.05;
      const x = lerp(from.left, wraps ? window.innerWidth + target.left : target.left, t);
      const flip = !wraps && wide ? smooth(clamp((t - 0.38) / 0.24)) : 0;
      const place = (node: HTMLElement, left: number, turned: number) => {
        node.style.width = `${width.toFixed(1)}px`;
        node.style.height = `${height.toFixed(1)}px`;
        node.style.transform = `translate3d(${left.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        // The picture itself is never distorted, so any frame you stop on looks natural: it leans into the direction
        // of travel in 3D, grows slightly and throws a deeper shadow while it moves.
        node.style.setProperty('--lift', lift.toFixed(3));
        node.style.setProperty('--lean', (lift * -14).toFixed(2));
        node.style.setProperty('--flight-turn', (wraps ? 0 : lift * Math.sin(t * Math.PI * 2) * 2.5).toFixed(3));
        node.style.setProperty('--flip', turned.toFixed(3));
        node.classList.toggle('is-offscreen', y + height < 0 || y > viewport || left > window.innerWidth || left + width < 0);
        node.classList.add('is-ready');
      };
      place(el, x, flip);
      if (twin) {
        if (wraps) place(twin, x - window.innerWidth, 1);
        twin.classList.toggle('is-off', !wraps);
      }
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

  // The portrait is not clickable, so pointer position drives a subtle tilt without adding a hover highlight.
  useEffect(() => {
    const el = root.current;
    const twin = twinRoot.current;
    if (!el || !twin) return;
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const target = { x: 0, y: 0 };
    const tilt = { x: 0, y: 0 };
    const nodes = [el, twin];

    const tick = () => {
      tilt.x += (target.x - tilt.x) * 0.12;
      tilt.y += (target.y - tilt.y) * 0.12;
      const settled = Math.abs(target.x - tilt.x) < 0.005 && Math.abs(target.y - tilt.y) < 0.005;
      if (settled) {
        tilt.x = target.x;
        tilt.y = target.y;
        frame = 0;
        if (target.x === 0 && target.y === 0) {
          nodes.forEach((node) => {
            node.style.removeProperty('--tx');
            node.style.removeProperty('--ty');
          });
        }
        return;
      }
      nodes.forEach((node) => {
        node.style.setProperty('--tx', tilt.x.toFixed(3));
        node.style.setProperty('--ty', tilt.y.toFixed(3));
      });
      frame = requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      // Whichever copy is on screen (and not mid-wrap on the left edge twin) receives the pointer
      const shown = nodes.find((node) => {
        if (node.classList.contains('is-offscreen') || node.classList.contains('is-off')) return false;
        const rect = node.getBoundingClientRect();
        return rect.width > 0 && event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
      });
      if (shown) {
        const box = shown.getBoundingClientRect();
        target.x = ((event.clientX - box.left) / box.width - 0.5) * 2;
        target.y = ((event.clientY - box.top) / box.height - 0.5) * 2;
      } else {
        target.x = 0;
        target.y = 0;
      }
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => {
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
  const cardVars = { '--img-light': `url(${photo.light})`, '--img-dark': `url(${photo.dark})` } as CSSProperties;
  return (
    <>
      <div ref={root} className="flight-portrait">
        <div className="portrait-card" role="img" aria-label={photo.alt} style={cardVars}>
          <span className="portrait-art" aria-hidden="true" />
        </div>
      </div>
      <div ref={twinRoot} className="flight-portrait" aria-hidden="true">
        <div className="portrait-card" style={cardVars}>
          <span className="portrait-art" />
        </div>
      </div>
    </>
  );
}
