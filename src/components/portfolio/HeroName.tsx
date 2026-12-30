import { useEffect, useRef, useState } from 'react';
import { Github, Linkedin } from 'lucide-react';
import { SlideText } from './SlideText';
import { INTRO_MS } from './Loader';

const clamp = (value: number) => Math.min(Math.max(value, 0), 1);
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (from: number, to: number, t: number) => from + (to - from) * t;

type Slot = { left: number; right: number; top: number; width: number; height: number; font: number };

// The big name. It is fixed to the viewport and follows an empty text-sized slot in the hero
// ([data-name-slot="hero"], bottom-right) and one in the About section ([data-name-slot="about"]). While the page
// scrolls it blends the two slots: it slides left, shrinks (scale only, so the text is never re-laid out) and fades
// toward the background until it sits, as a faint mark, above the "About me" label. Only transform and opacity are
// written; reduced motion just swaps slots. On small screens (stacked layout) it stays in the hero and scrolls away
// with it.
//
// Smoothness: the element is absolutely positioned in page coordinates, so the browser scrolls it with the page
// natively (a fixed element driven from JavaScript trails the scroll by a frame and jitters); slot positions are
// measured once (on load, resize and layout changes), so a scroll frame does arithmetic only and never forces layout;
// and the blend progress eases toward the scroll position (frame-rate independent), so notchy wheel scrolling glides.
export function HeroName() {
  const root = useRef<HTMLDivElement>(null);
  const tiltEl = useRef<HTMLDivElement>(null);
  // Where the name currently is, in page coordinates (written by the scroll effect, read by the hover effect).
  const box = useRef({ x: 0, y: 0, w: 0, h: 0, shown: false });

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let last = 0;
    let current = 0;
    let hero: Slot | null = null;
    let about: Slot | null = null;
    let baseW = 0;
    let baseH = 0;
    let heroFont = '';
    let viewport = window.innerHeight;
    let wide = window.innerWidth > 860;

    const read = (slot: HTMLElement): Slot => {
      const box = slot.getBoundingClientRect();
      return { left: box.left + window.scrollX, right: box.right + window.scrollX, top: box.top + window.scrollY, width: box.width, height: box.height, font: parseFloat(getComputedStyle(slot).fontSize) };
    };

    const goal = () => {
      if (!about) return 0;
      // Landed when the About slot reaches about a third of the way down the screen.
      const end = Math.max(about.top - viewport * 0.3, 1);
      const progress = clamp(window.scrollY / end);
      return reduce.matches ? Math.round(progress) : smooth(progress);
    };

    const render = () => {
      if (!hero) return;
      const t = current;
      // Everything is in page coordinates and the element is absolutely positioned, so the browser scrolls it with the
      // page natively; only the blend progress t changes the position.
      // Desktop: the name sits at the left edge of its slot (bottom-left of the hero); stacked (mobile) layout: centred.
      const startX = wide ? hero.left : hero.left + (hero.width - baseW) / 2;
      const startY = hero.top + (hero.height - baseH) / 2;
      const endScale = about ? about.font / hero.font : 1;
      const endX = about ? about.left : startX;
      const endY = about ? about.top + (about.height - baseH * endScale) / 2 : startY;
      const scale = lerp(1, endScale, t);
      const x = lerp(startX, endX, t);
      const y = lerp(startY, endY, t);
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      // Blend into the page: the name is fully readable in the hero and fades to a soft mark in About; the icons beside
      // it follow, staying a touch stronger (CSS brings them to full strength on hover).
      el.style.setProperty('--name-o', lerp(0.8, 0.55, t).toFixed(3));
      el.style.setProperty('--links-o', lerp(0.8, 0.6, t).toFixed(3));
      const top = y - window.scrollY;
      const offscreen = top + baseH * scale < 0 || top > viewport;
      box.current = { x, y, w: baseW * scale, h: baseH * scale, shown: !offscreen };
      el.classList.toggle('is-offscreen', offscreen);
      el.classList.add('is-ready');
    };

    const tick = (time: number) => {
      frame = 0;
      const target = goal();
      const dt = last ? Math.min((time - last) / 1000, 0.1) : 0.016;
      last = time;
      if (reduce.matches) {
        current = target;
      } else {
        current += (target - current) * (1 - Math.exp(-dt * 12));
        if (Math.abs(target - current) < 0.0008) current = target;
      }
      render();
      if (current !== target) frame = requestAnimationFrame(tick);
      else last = 0;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    // Layout reads happen only here.
    const measure = () => {
      const heroSlot = document.querySelector<HTMLElement>('[data-name-slot="hero"]');
      const aboutSlot = document.querySelector<HTMLElement>('[data-name-slot="about"]');
      if (!heroSlot) return;
      hero = read(heroSlot);
      viewport = window.innerHeight;
      // Same breakpoint as the stacked layout in styles.css (max-width: 860px). On small screens the name stays in the
      // hero and only the portrait travels to About, so there is no About slot to follow.
      wide = window.innerWidth > 860;
      about = wide && aboutSlot ? read(aboutSlot) : null;
      const size = `${hero.font}px`;
      if (size !== heroFont) {
        heroFont = size;
        el.style.fontSize = size;
      }
      baseW = el.offsetWidth;
      baseH = el.offsetHeight;
      schedule();
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    // Layout moves when fonts load and when the lazy sections mount, neither of which fires a scroll event.
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    void document.fonts?.ready.then(measure);
    measure();
    // Start in the right place without easing from zero (e.g. after a reload part-way down the page).
    current = goal();
    render();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
    };
  }, []);

  // Hover tilt. The name is not clickable (pointer-events are off so it never blocks the page), so hover is detected
  // from the pointer position against the box above. The text leans toward the pointer in 3D with a slight twist
  // (--tx/--ty, eased), and settles back when the pointer leaves.
  useEffect(() => {
    const tilt = tiltEl.current;
    if (!tilt) return;
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const target = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    let frame = 0;
    let last = 0;

    const tick = (time: number) => {
      frame = 0;
      const dt = last ? Math.min((time - last) / 1000, 0.1) : 0.016;
      last = time;
      const ease = 1 - Math.exp(-dt * 9);
      now.x += (target.x - now.x) * ease;
      now.y += (target.y - now.y) * ease;
      const settled = Math.abs(target.x - now.x) < 0.003 && Math.abs(target.y - now.y) < 0.003;
      if (settled && target.x === 0 && target.y === 0) {
        tilt.style.removeProperty('--tx');
        tilt.style.removeProperty('--ty');
        last = 0;
        return;
      }
      tilt.style.setProperty('--tx', now.x.toFixed(3));
      tilt.style.setProperty('--ty', now.y.toFixed(3));
      frame = requestAnimationFrame(tick);
    };
    const set = (x: number, y: number) => {
      target.x = x;
      target.y = y;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      const b = box.current;
      const px = event.clientX + window.scrollX;
      const py = event.clientY + window.scrollY;
      // A little padding makes the thin letters easier to hover.
      const pad = 10;
      const inside = b.shown && px >= b.x - pad && px <= b.x + b.w + pad && py >= b.y - pad && py <= b.y + b.h + pad;
      if (inside) set(clamp((px - b.x) / b.w) * 2 - 1, clamp((py - b.y) / b.h) * 2 - 1);
      else if (target.x !== 0 || target.y !== 0) set(0, 0);
    };
    const leave = () => set(0, 0);
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
    };
  }, []);

  // LinkedIn and GitHub destinations come from the same public config as the contact buttons; a missing one shows as
  // a dimmed, non-clickable icon.
  const [links, setLinks] = useState<{ linkedin: string | null; github: string | null }>({ linkedin: null, github: null });
  useEffect(() => {
    const controller = new AbortController();
    fetch(`${import.meta.env.BASE_URL}portfolio-config.json`, { signal: controller.signal })
      .then((r) => r.json())
      .then((c: { linkedin?: string | null; github?: string | null }) => setLinks({ linkedin: c.linkedin ?? null, github: c.github ?? null }))
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return (
    <div ref={root} className="flight-name">
      <div className="name-row">
        <div ref={tiltEl} className="name-tilt">
          <SlideText as="p" className="hero-name" by="char" step={70} delay={INTRO_MS + 150} segments={[{ text: 'Janakiram' }]} />
        </div>
        <div className="name-links">
          {(
            [
              ['LinkedIn', links.linkedin, Linkedin],
              ['GitHub', links.github, Github],
            ] as const
          ).map(([label, href, Icon]) =>
            href ? (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                <Icon />
              </a>
            ) : (
              <span key={label} className="is-missing" role="img" aria-label={`${label} (link coming soon)`} title={`${label} link coming soon`}>
                <Icon />
              </span>
            ),
          )}
        </div>
      </div>
    </div>
  );
}
