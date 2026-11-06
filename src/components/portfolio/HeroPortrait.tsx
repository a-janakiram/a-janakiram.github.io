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
  const turbulenceRef = useRef<SVGFETurbulenceElement>(null);
  const displacementRef = useRef<SVGFEDisplacementMapElement>(null);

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

  // Hover wave: the portrait is not clickable (pointer-events are off so it never blocks the page), so hover is
  // detected from the pointer position. A second copy of the picture sits on top, rippled by a turbulence-driven
  // displacement filter and masked to a soft circle under the pointer (the plain picture is masked out in the same
  // circle), so only the hovered spot waves. The circle grows from the pointer and shrinks away when it leaves.
  useEffect(() => {
    const el = root.current;
    const turbulence = turbulenceRef.current;
    const displacement = displacementRef.current;
    if (!el || !turbulence || !displacement) return;
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let hovering = false;
    let amount = 0;
    let frame = 0;

    const tick = (time: number) => {
      amount += ((hovering ? 1 : 0) - amount) * 0.1;
      if (!hovering && amount < 0.01) {
        amount = 0;
        frame = 0;
        el.classList.remove('is-waving');
        return;
      }
      const t = time / 1000;
      turbulence.setAttribute('baseFrequency', `${(0.012 + 0.003 * Math.sin(t * 1.1)).toFixed(4)} ${(0.03 + 0.008 * Math.sin(t * 1.6)).toFixed(4)}`);
      turbulence.setAttribute('seed', String(Math.floor(t * 0.5) % 8));
      displacement.setAttribute('scale', (amount * 46).toFixed(2));
      el.style.setProperty('--wr', `${(amount * 150).toFixed(1)}px`);
      el.classList.add('is-waving');
      frame = requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      const box = el.getBoundingClientRect();
      const inside = !el.classList.contains('is-offscreen') && box.width > 0 && event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
      if (inside) {
        el.style.setProperty('--wx', `${(event.clientX - box.left).toFixed(1)}px`);
        el.style.setProperty('--wy', `${(event.clientY - box.top).toFixed(1)}px`);
      }
      if (inside === hovering) return;
      hovering = inside;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => {
      hovering = false;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      el.classList.remove('is-waving');
    };
  }, []);

  const photo = profile.about;
  return (
    <>
      <svg className="portrait-filters" width="0" height="0" aria-hidden="true" focusable="false">
        <filter id="portrait-wave" x="-6%" y="-6%" width="112%" height="112%" colorInterpolationFilters="sRGB">
          <feTurbulence ref={turbulenceRef} type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" seed="1" result="noise" />
          <feDisplacementMap ref={displacementRef} in="SourceGraphic" in2="noise" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div ref={root} className="flight-portrait">
        <img className="portrait-base" src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} decoding="async" fetchPriority="high" style={{ objectPosition: photo.objectPosition }} />
        <img className="portrait-wave-layer" src={photo.src} alt="" aria-hidden="true" width={photo.width} height={photo.height} decoding="async" style={{ objectPosition: photo.objectPosition }} />
      </div>
    </>
  );
}
