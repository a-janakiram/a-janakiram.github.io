import { createFileRoute } from '@tanstack/react-router';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AmbientBackground, Cursor, Parallax } from '@/components/portfolio/Motion';
import { ContactActions } from '@/components/portfolio/ContactActions';
import { HeroVisual } from '@/components/portfolio/HeroVisual';
import { ThemeToggle } from '@/components/portfolio/ThemeToggle';
const Sections = lazy(() => import('@/components/portfolio/Sections'));

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Janakiram — Software Engineer in Chennai' },
      { name: 'description', content: 'Janakiram is a software engineer in Chennai who builds friendly web applications and dependable cloud services with Angular, TypeScript, Node.js, and AWS.' },
      { property: 'og:title', content: 'Janakiram — Software that makes complicated things feel simple' },
      { property: 'og:description', content: 'Meet Janakiram and explore the enterprise applications, cloud exports, and workflows he has built for real teams.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
  component: Portfolio,
});

const links = [
  ['About', 'about'],
  ['Work', 'work'],
  ['Toolkit', 'skills'],
  ['Experience', 'experience'],
];

function Portfolio() {
  const [lower, setLower] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState('home');
  const sentinel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setLower(true);
          observer.disconnect();
        }
      },
      { rootMargin: '500px' },
    );
    observer.observe(el);
    const timeout = setTimeout(() => setLower(true), 2200);
    return () => {
      observer.disconnect();
      clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    if (!lower) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: '-20% 0px -65% 0px' },
    );
    const timer = setTimeout(() => document.querySelectorAll('section[id]').forEach((el) => observer.observe(el)), 300);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [lower]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);

  const navigate = () => {
    setLower(true);
    setMenu(false);
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <AmbientBackground />
      <Cursor />
      <header className="site-header">
        <a href="#home" className="wordmark" aria-label="Janakiram home">
          <Braces />
          JANAKIRAM<span>.</span>
        </a>
        <nav id="main-navigation" className={menu ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} aria-current={active === id ? 'true' : undefined} onClick={navigate}>
              {label}
            </a>
          ))}
          <a href="#contact" className="nav-contact" onClick={navigate}>
            Say hello <ArrowUpRight />
          </a>
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <Button variant="ghost" size="icon" className="menu-toggle" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="main-navigation" onClick={() => setMenu(!menu)}>
            {menu ? <X /> : <Menu />}
          </Button>
        </div>
      </header>
      <main id="main">
        <section className="hero" id="home">
          <div className="hero-bg" aria-hidden="true">
            <Parallax className="hero-layer hero-layer-grid" speed={0.04} max={50}>
              <div className="hero-grid" />
            </Parallax>
            <Parallax className="hero-layer hero-layer-orb-a" speed={0.1} max={90}>
              <div className="hero-orb" />
            </Parallax>
            <Parallax className="hero-layer hero-layer-orb-b" speed={-0.06} max={60}>
              <div className="hero-orb hero-orb-alt" />
            </Parallax>
            <Parallax className="hero-layer hero-shape-a" speed={0.14} max={60}>
              <span className="float-shape shape-ring" />
            </Parallax>
            <Parallax className="hero-layer hero-shape-b" speed={-0.1} max={50}>
              <span className="float-shape shape-plus" />
            </Parallax>
            <Parallax className="hero-layer hero-shape-c" speed={0.08} max={50}>
              <span className="float-shape shape-square" />
            </Parallax>
          </div>
          <div className="section-inner hero-inner">
            <div className="hero-content">
              <div className="hero-eyebrow">
                <span className="small-dot" /> Hi, I’m Janakiram <span className="eyebrow-divider" /> Software engineer in Chennai
              </div>
              <h1>
                Software that makes complicated things <span className="gradient-text">feel simple.</span>
              </h1>
              <p className="hero-subtitle">I build web applications and cloud services that help real teams find the right product, export their data, and get on with their day. Friendly on the surface, dependable underneath.</p>
              <div className="hero-actions">
                <Button asChild size="lg" variant="default">
                  <a href="#work" onClick={() => setLower(true)}>
                    See what I’ve built <ArrowUpRight />
                  </a>
                </Button>
                <ContactActions resumeOnly compact />
                <a className="hero-connect" href="#contact" onClick={() => setLower(true)}>
                  Say hello <ArrowRight />
                </a>
              </div>
              <span className="availability">
                <span className="small-dot" /> Open to meaningful opportunities
              </span>
            </div>
            <HeroVisual />
          </div>
          <a href="#about" className="scroll-link" onClick={() => setLower(true)}>
            <span className="scroll-icon">
              <ArrowDown />
            </span>
            Scroll to explore
          </a>
        </section>
        <div className="stack-strip">
          <div className="section-inner stack-strip-inner">
            <span>The tools I reach for most</span>
            <strong>
              Angular<span>/</span>TypeScript<span>/</span>Node.js<span>/</span>AWS
            </strong>
          </div>
        </div>
        <div ref={sentinel} className="section-sentinel" />
        {lower && (
          <Suspense fallback={<div className="section-loading" aria-label="Loading portfolio" />}>
            <Sections />
          </Suspense>
        )}
      </main>
    </>
  );
}
