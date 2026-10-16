import { createFileRoute } from '@tanstack/react-router';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Braces, Menu, Moon, Sun, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LoadingScreen, Cursor, SmoothMotion } from '@/components/portfolio/Motion';
import { ContactActions } from '@/components/portfolio/ContactActions';
import { resolveTheme, type SiteTheme } from '@/lib/theme';
const HeroScene = lazy(() => import('@/components/portfolio/HeroScene'));
const WorkspaceFallback = lazy(() => import('@/components/portfolio/WorkspaceFallback'));
const Sections = lazy(() => import('@/components/portfolio/Sections'));
export const Route = createFileRoute('/')({
 head: () => ({ meta: [
  { title: 'Janakiram — Software Engineer · Applications & Systems' },
  { name: 'description', content: 'Janakiram is a software engineer in Chennai building modern applications and resilient cloud systems with Angular, TypeScript, Node.js, and AWS.' },
  { property: 'og:title', content: 'Janakiram — Engineering Ideas into Scalable Digital Systems' },
  { property: 'og:description', content: 'Explore enterprise applications, resumable cloud exports, distributed calculation workflows, and the engineering decisions behind them.' },
  { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
 ] }), component: Portfolio,
});
function Portfolio() {
 const [sceneMode,setSceneMode] = useState<'static'|'interactive'>('static'); const [lower,setLower] = useState(false); const [menu,setMenu] = useState(false); const [active,setActive] = useState('home'); const [theme,setTheme] = useState<SiteTheme>('dark'); const sentinel = useRef<HTMLDivElement>(null); const heroGrid = useRef<HTMLDivElement>(null);
 useEffect(() => {
  const saved = (() => { try { return window.localStorage.getItem('janakiram-theme'); } catch { return null; } })();
  setTheme(resolveTheme(saved, window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  const media = window.matchMedia('(min-width: 761px) and (prefers-reduced-motion: no-preference)');
  const updateScene = () => {
   if (!media.matches) { setSceneMode('static'); return; }
   try { const canvas = document.createElement('canvas'); setSceneMode(canvas.getContext('webgl2') || canvas.getContext('webgl') ? 'interactive' : 'static'); }
   catch { setSceneMode('static'); }
  };
  updateScene(); media.addEventListener('change', updateScene);
  return () => media.removeEventListener('change', updateScene);
 }, []);
 useEffect(() => { const el = sentinel.current; if (!el) return; const observer = new IntersectionObserver(([entry]) => { if (entry?.isIntersecting) { setLower(true); observer.disconnect(); } }, { rootMargin: '500px' }); observer.observe(el); const timeout = setTimeout(() => setLower(true), 2200); return () => {observer.disconnect();clearTimeout(timeout);}; }, []);
 useEffect(() => { if (!lower) return; const observer = new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)setActive(entry.target.id);},{rootMargin:'-20% 0px -65% 0px'});const timer=setTimeout(()=>document.querySelectorAll('section[id]').forEach(el=>observer.observe(el)),300);return()=>{clearTimeout(timer);observer.disconnect();}; }, [lower]);
 useEffect(() => { const key = (e: KeyboardEvent) => { if(e.key === 'Escape')setMenu(false); }; window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key); }, []);
 useEffect(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(max-width: 760px)').matches) return;
  const el = heroGrid.current; if (!el) return;
  let frame = 0;
  const update = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => el.style.setProperty('--parallax-offset', `${Math.min(window.scrollY * 0.12, 52)}px`)); };
  window.addEventListener('scroll', update, { passive: true });
  return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); };
 }, []);
 const links = [['Home','home'],['About','about'],['Skills','skills'],['Experience','experience'],['Projects','work']] as const;
 const toggleTheme = () => {
  const next = theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset['theme'] = next; setTheme(next);
  try { window.localStorage.setItem('janakiram-theme', next); } catch { /* The in-memory selection still applies. */ }
 };
 return <><a className="skip-link" href="#main">Skip to content</a><LoadingScreen /><Cursor /><SmoothMotion /><header className="site-header"><a href="#home" className="wordmark" aria-label="Janakiram home"><Braces />JANAKIRAM<span>.</span></a><nav className={menu ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">{links.map(([label,id])=><a key={id} href={`#${id}`} className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined} onClick={()=>{setLower(true);setMenu(false);}}>{label}</a>)}<a href="#contact" className="nav-contact" aria-current={active === 'contact' ? 'location' : undefined} onClick={()=>{setLower(true);setMenu(false);}}>Let’s talk <ArrowUpRight /></a><Button variant="ghost" size="icon" className="theme-toggle" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} aria-pressed={theme === 'light'} onClick={toggleTheme}>{theme === 'dark' ? <Sun /> : <Moon />}</Button></nav><Button variant="ghost" size="icon" className="menu-toggle" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu ? <X /> : <Menu />}</Button></header><main id="main"><section className="hero" id="home"><div ref={heroGrid} className="hero-grid-bg" aria-hidden="true" /><div className="hero-art" aria-hidden="true"><Suspense fallback={<div className="workspace-fallback"><WorkspaceFallback /></div>}>{sceneMode === 'interactive' ? <HeroScene /> : <WorkspaceFallback />}</Suspense><span className="object-label object-label-top">IDEAS INTO INTERFACES</span><span className="object-label object-label-bottom"><span className="small-dot" /> INTERFACE ↔ SYSTEMS</span></div><div className="hero-content"><div className="hero-eyebrow"><span className="small-dot" /> SOFTWARE ENGINEER <span className="eyebrow-divider" /> CHENNAI, INDIA</div><p className="hero-greeting">Hi, I’m Janakiram.</p><h1>Engineering ideas<br />into <span className="hero-accent">scalable</span><br /><span className="hero-accent">digital systems.</span></h1><p className="hero-subtitle">I make complex ideas feel simple — building digital experiences people enjoy using, with dependable systems behind them.</p><div className="hero-actions"><Button asChild size="lg" variant="default"><a href="#work" onClick={()=>setLower(true)}>View My Work <ArrowUpRight /></a></Button><Button asChild size="lg" variant="outline"><a href="#contact" onClick={()=>{setLower(true);setMenu(false);}}>Let’s Connect <ArrowUpRight /></a></Button></div><div className="hero-stack">Angular <span>·</span> TypeScript <span>·</span> Node.js <span>·</span> AWS</div></div><div className="hero-bottom"><a href="#about" className="scroll-link" onClick={()=>setLower(true)}><span className="scroll-icon"><ArrowDown /></span>SCROLL TO EXPLORE</a><span className="availability"><span className="small-dot" /> Open to meaningful opportunities</span></div></section><div className="stack-strip"><div className="stack-strip-inner"><span>Thoughtful interfaces. Dependable systems. Built around the people who use them.</span><strong>Angular<span>/</span>TypeScript<span>/</span>Node.js<span>/</span>AWS</strong></div></div><div ref={sentinel} className="section-sentinel" />{lower && <Suspense fallback={<div className="section-loading" aria-label="Loading portfolio" />}><Sections /></Suspense>}</main></>;
}
