import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Lenis from 'lenis';
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
 const reduce = useReducedMotion();
 return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 20, filter: 'blur(5px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
export function LoadingScreen() {
 const [show, setShow] = useState(true); const reduce = useReducedMotion();
 useEffect(() => { const timer = setTimeout(() => setShow(false), window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1600); return () => clearTimeout(timer); }, []);
 return <AnimatePresence>{show && !reduce && <motion.div className="loading-screen" aria-hidden="true" exit={{ opacity: 0, scale: 1.03, filter: 'blur(10px)' }} transition={{ duration: 0.45 }}><motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="loader-name">JANAKIRAM<span className="text-primary">.</span></motion.span><motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="eyebrow">SOFTWARE ENGINEER</motion.span><div className="loader-track"><motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.25, ease: 'easeInOut' }} /></div></motion.div>}</AnimatePresence>;
}
export function SmoothMotion() {
 useEffect(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(pointer: coarse)').matches) return;
  const lenis = new Lenis({ autoRaf: true, duration: 0.9, anchors: true });
  return () => lenis.destroy();
 }, []); return null;
}
export function Cursor() {
 const ref = useRef<HTMLDivElement>(null);
 useEffect(() => {
  if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cursor = ref.current; if (!cursor) return;
  let magnetic: HTMLElement | null = null;
  const reset = () => { if (magnetic) magnetic.style.transform = ''; magnetic = null; };
  const move = (event: PointerEvent) => {
   const target = event.target instanceof Element ? event.target.closest<HTMLElement>('a, button, summary, [data-cursor]') : null;
   cursor.style.opacity = '1'; cursor.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
    cursor.dataset['active'] = target ? 'true' : 'false'; cursor.dataset['explore'] = target?.closest('[data-cursor="explore"]') ? 'true' : 'false';
   const next = target?.matches('a') ? target : null;
   if (next !== magnetic) reset();
   if (next) { magnetic = next; const box = next.getBoundingClientRect(); next.style.transform = `translate(${(event.clientX - box.left - box.width / 2) * 0.06}px, ${(event.clientY - box.top - box.height / 2) * 0.08}px)`; }
  };
  const leave = () => { cursor.style.opacity = '0'; reset(); };
  window.addEventListener('pointermove', move); document.addEventListener('pointerleave', leave);
  return () => { reset(); window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); };
 }, []);
 return <div ref={ref} className="custom-cursor" aria-hidden="true"><span>EXPLORE</span></div>;
}
export function Counter({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
 const ref = useRef<HTMLSpanElement>(null); const [count, setCount] = useState(value);
 useEffect(() => {
  const el = ref.current; if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  setCount(0); let frame = 0;
  const observer = new IntersectionObserver(([entry]) => { if (!entry?.isIntersecting) return; observer.disconnect(); const start = performance.now();
   const tick = (time: number) => { const progress = Math.min((time-start)/1100,1); setCount(Math.round(value * (1-Math.pow(1-progress,3)))); if (progress < 1) frame = requestAnimationFrame(tick); }; frame = requestAnimationFrame(tick);
  }, { threshold: 0.5 }); observer.observe(el);
  return () => { observer.disconnect(); cancelAnimationFrame(frame); };
 }, [value]);
 return <span ref={ref} aria-label={`${prefix}${value}${suffix}`}>{prefix}{count}{suffix}</span>;
}
