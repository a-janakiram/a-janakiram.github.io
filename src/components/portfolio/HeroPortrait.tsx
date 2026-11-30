import { useEffect, useRef, type CSSProperties } from 'react';
import { profile } from '@/data/profile';

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (from: number, to: number, t: number) => from + (to - from) * t;

// One portrait that travels from the hero into the About section. It is fixed to the viewport and follows an empty
// "slot" in each section: [data-portrait-slot="hero"] and [data-portrait-slot="about"]. While the page scrolls it
// blends the two slot rectangles (position and size), so it reads as the same picture gliding into the next section.
// On the way it floats along an arc, leans in 3D and casts a deeper shadow. On wide screens it exits through the right
// edge, turns around out of sight and re-enters from the left already mirrored. The picture is never warped.
// Everything follows scroll progress; reduced motion just swaps slots.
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
      const height = lerp(from.height, target.height, t);
      const width = lerp(from.width, target.width, t);
      const wide = window.innerWidth > 860;
      // Wide screens: the photo leaves through the right edge, turns around while it is out of sight, and comes back in
      // from the left edge, already mirrored, to settle in About. Narrow screens (stacked layout) and reduced motion
      // keep one orientation and simply glide.
      const exits = !!to && wide && !reduce.matches;
      let x = lerp(from.left, target.left, t);
      let lift = reduce.matches ? 0 : Math.sin(t * Math.PI);
      let lean = lift * -14;
      let turn = lift * Math.sin(t * Math.PI * 2) * 2.5;
      let flip = wide ? smooth(clamp((t - 0.38) / 0.24)) : 0;
      if (exits) {
        const p = clamp(window.scrollY / Math.max(target.top + window.scrollY - (viewport - target.height) / 2, 1));
        const outRight = window.innerWidth + 60;
        const outLeft = -width - 60;
        const leave = 0.38;
        const enter = 0.62;
        if (p < leave) {
          const u = p / leave;
          x = lerp(from.left, outRight, u * u);
          lift = u;
          lean = -12 * u;
        } else if (p < enter) {
          // Out of sight: park at the edge it will return from and turn around
          x = p < (leave + enter) / 2 ? outRight : outLeft;
          lift = 0;
          lean = 0;
        } else {
          const u = (p - enter) / (1 - enter);
          x = lerp(outLeft, target.left, 1 - Math.pow(1 - u, 3));
          lift = 1 - u;
          lean = 12 * (1 - u);
        }
        turn = 0;
        flip = smooth(clamp((p - leave) / (enter - leave)));
      }
      // Lift: the photo rides a shallow arc, so it rises and floats over the page instead of sliding in a straight line.
      const y = lerp(from.top, target.top, t) - lift * height * 0.05;
      el.style.width = `${width.toFixed(1)}px`;
      el.style.height = `${height.toFixed(1)}px`;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      // The picture itself is never distorted, so any frame you stop on looks natural: it leans into the direction of
      // travel in 3D, grows slightly and throws a deeper shadow while it moves.
      el.style.setProperty('--lift', lift.toFixed(3));
      el.style.setProperty('--lean', lean.toFixed(2));
      el.style.setProperty('--flight-turn', turn.toFixed(3));
      el.style.setProperty('--flip', flip.toFixed(3));
      el.classList.toggle('is-offscreen', y + height < 0 || y > viewport || x > window.innerWidth || x + width < 0);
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

  // The portrait is not clickable, so pointer position drives a subtle tilt without adding a hover highlight.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const target = { x: 0, y: 0 };
    const tilt = { x: 0, y: 0 };

    const tick = () => {
      tilt.x += (target.x - tilt.x) * 0.12;
      tilt.y += (target.y - tilt.y) * 0.12;
      const settled = Math.abs(target.x - tilt.x) < 0.005 && Math.abs(target.y - tilt.y) < 0.005;
      if (settled) {
        tilt.x = target.x;
        tilt.y = target.y;
        frame = 0;
        if (target.x === 0 && target.y === 0) {
          el.style.removeProperty('--tx');
          el.style.removeProperty('--ty');
        }
        return;
      }
      el.style.setProperty('--tx', tilt.x.toFixed(3));
      el.style.setProperty('--ty', tilt.y.toFixed(3));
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
    </>
  );
}
