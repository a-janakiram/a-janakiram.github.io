import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { registerParallaxLayer, subscribeScrollProgress } from '@/lib/scroll-effects';

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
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
      {prefix}
      {count}
      {suffix}
    </span>
  );
}
