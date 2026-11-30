import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { registerParallaxLayer, subscribeScrollProgress } from '@/lib/scroll-effects';

export function Reveal({ children, className = '', delay = 0, rise = 24 }: { children: ReactNode; className?: string; delay?: number; rise?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: rise, scale: rise > 24 ? 0.97 : 1 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// Card that leans toward the pointer and lights up where it is hovered. All values are written as CSS variables
// (--tx/--ty for tilt, --mx/--my for the glare) so React never re-renders while the pointer moves.
export function Tilt({ children, className = '', openCursor = true }: { children: ReactNode; className?: string; openCursor?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const frame = useRef(0);
  const interactive = () => window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const onMove = (event: ReactPointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || !interactive()) return;
    const { clientX, clientY } = event;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const box = el.getBoundingClientRect();
      const px = (clientX - box.left) / box.width;
      const py = (clientY - box.top) / box.height;
      el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      el.style.setProperty('--tx', ((px - 0.5) * 2).toFixed(3));
      el.style.setProperty('--ty', ((py - 0.5) * 2).toFixed(3));
    });
  };
  const onLeave = () => {
    cancelAnimationFrame(frame.current);
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--tx', '0');
    el.style.setProperty('--ty', '0');
  };
  return (
    <article ref={ref} className={`tilt ${className}`} data-cursor={openCursor ? 'explore' : undefined} onPointerMove={onMove} onPointerLeave={onLeave}>
      {children}
    </article>
  );
}

// Moves its children by a small, clamped amount as the page scrolls. Disabled on small screens and for reduced motion.
export function Parallax({ children, className = '', speed = 0.08, max = 120 }: { children?: ReactNode; className?: string; speed?: number; max?: number }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!wrapper.current || !inner.current) return;
    return registerParallaxLayer(wrapper.current, inner.current, speed, max);
  }, [speed, max]);
  return (
    <div ref={wrapper} className={className}>
      <div ref={inner} className="parallax-layer">
        {children}
      </div>
    </div>
  );
}

// Fixed gradient glows that drift slowly as the page scrolls.
export function AmbientBackground() {
  const first = useRef<HTMLSpanElement>(null);
  const second = useRef<HTMLSpanElement>(null);
  useEffect(
    () =>
      subscribeScrollProgress((progress) => {
        if (first.current) first.current.style.transform = `translate3d(${(progress * 6).toFixed(2)}vw, ${(progress * -22).toFixed(2)}vh, 0)`;
        if (second.current) second.current.style.transform = `translate3d(${(progress * -8).toFixed(2)}vw, ${(progress * 16).toFixed(2)}vh, 0)`;
      }),
    [],
  );
  return (
    <div className="ambient" aria-hidden="true">
      <span ref={first} className="ambient-glow ambient-glow-a" />
      <span ref={second} className="ambient-glow ambient-glow-b" />
    </div>
  );
}

// A hairline that draws itself into view the first time it reaches the viewport.
export function DrawLine({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const trigger = el.parentElement ?? el;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setDrawn(true);
        observer.disconnect();
      },
      { rootMargin: '0px 0px -5% 0px' },
    );
    observer.observe(trigger);
    const frame = requestAnimationFrame(() => {
      if (trigger.getBoundingClientRect().top <= window.innerHeight * 0.95) {
        setDrawn(true);
        observer.disconnect();
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);
  return <span ref={ref} className={`draw-line ${drawn ? 'is-drawn' : ''} ${className}`} aria-hidden="true" />;
}

export function ScrollProgressLine({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const list = el?.parentElement;
    if (!el || !list) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const bounds = list.getBoundingClientRect();
      const viewport = window.innerHeight;
      const start = viewport * 0.72;
      const finish = viewport * 0.4;
      const distance = Math.max(bounds.height + start - finish, 1);
      const progress = Math.min(Math.max((start - bounds.top) / distance, 0), 1);
      el.style.setProperty('--scroll-progress', progress.toFixed(3));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(list);
    void document.fonts?.ready.then(schedule);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return <span ref={ref} className={className} aria-hidden="true" />;
}

// A subtle skill line: a hairline track whose coloured fill grows from left to right, up to `level` percent, the first
// time the card scrolls into view (100 fills the whole line). The fill is a transform, so it stays cheap.
export function SkillMeter({ level, label }: { level: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(false);
  const value = Math.min(Math.max(level, 0), 100);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setFilled(true);
        observer.disconnect();
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className="skill-meter" role="img" aria-label={`${label}: ${value}%`} style={{ '--level': value / 100 } as CSSProperties}>
      <span className="skill-meter-track">
        <span className={`skill-meter-fill ${filled ? 'is-filled' : ''}`} />
      </span>
      <span className="skill-meter-value" aria-hidden="true">
        {value}%
      </span>
    </div>
  );
}

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cursor = ref.current;
    if (!cursor) return;
    const move = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>('a, button, summary, [data-cursor]') : null;
      cursor.style.opacity = '1';
      cursor.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
      cursor.dataset['active'] = target ? 'true' : 'false';
      cursor.dataset['explore'] = target?.closest('[data-cursor="explore"]') ? 'true' : 'false';
    };
    const leave = () => {
      cursor.style.opacity = '0';
    };
    window.addEventListener('pointermove', move);
    document.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
    };
  }, []);
  return (
    <div ref={ref} className="custom-cursor" aria-hidden="true">
      <span>OPEN</span>
    </div>
  );
}

export function Counter({ value, prefix = '', suffix = '' }: { value: number; prefix?: string | undefined; suffix?: string | undefined }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setCount(0);
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (time: number) => {
          const progress = Math.min((time - start) / 1100, 1);
          setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return (
    <span ref={ref} aria-label={`${prefix}${value}${suffix}`}>
      {prefix && <span className="counter-prefix">{prefix}</span>}
      {count}
      {suffix}
    </span>
  );
}
