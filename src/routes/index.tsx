import { createFileRoute } from '@tanstack/react-router';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Braces, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AmbientBackground, Cursor } from '@/components/portfolio/Motion';
import { ContactActions } from '@/components/portfolio/ContactActions';
import { HeroStage } from '@/components/portfolio/HeroStage';
import { Glyphs, HeroCore } from '@/components/portfolio/HeroCore';
import { ThemeToggle } from '@/components/portfolio/ThemeToggle';
import { SlideText } from '@/components/portfolio/SlideText';
import { INTRO_MS, Loader } from '@/components/portfolio/Loader';
const Sections = lazy(() => import('@/components/portfolio/Sections'));

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Janakiram — Full-Stack Software Engineer in Chennai' },
      { name: 'description', content: 'Janakiram is a full-stack software engineer in Chennai who builds friendly, dependable web applications with Angular, TypeScript, Node.js, and AI-assisted development.' },
      { property: 'og:title', content: 'Janakiram — Software that makes complicated things feel simple' },
      { property: 'og:description', content: 'Meet Janakiram and explore the enterprise applications and workflows he has built for real teams.' },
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
  ['AI', 'ai'],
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
      <Loader />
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
        <div className="hero-track">
        <section className="hero" id="home">
          <HeroStage>
            <div className="stage-layer stage-sky" data-depth="0.04" aria-hidden="true" />
            <div className="stage-layer stage-name" data-depth="0.26">
              <SlideText as="h1" className="hero-name" by="char" step={55} delay={INTRO_MS + 150} segments={[{ text: 'Janakiram' }]} />
            </div>
            <div className="stage-layer stage-core" data-depth="0.5" aria-hidden="true">
              <HeroCore />
            </div>
            <div className="stage-layer stage-glyphs" data-depth="0.72" aria-hidden="true">
              <Glyphs />
            </div>
          </HeroStage>
          <div className="section-inner hero-content">
            <div className="hero-eyebrow">
              <span className="small-dot" /> Chennai, India <span className="eyebrow-divider" /> Open to meaningful opportunities
            </div>
            <SlideText
              as="p"
              className="hero-tagline"
              delay={INTRO_MS + 700}
              step={65}
              segments={[{ text: 'Full-stack developer who makes complicated things ' }, { text: 'feel simple.', className: 'gradient-text' }]}
            />
            <p className="hero-subtitle">I build complete web applications, from the screens people use to the services that power them. Friendly on the surface, dependable underneath.</p>
            <div className="hero-actions">
              <Button asChild size="lg" variant="default">
                <a href="#work" onClick={() => setLower(true)}>
                  See what I’ve built <ArrowUpRight />
                </a>
              </Button>
              <ContactActions resumeOnly compact />
            </div>
          </div>
          <a href="#about" className="scroll-link" onClick={() => setLower(true)}>
            <span className="scroll-icon">
              <ArrowDown />
            </span>
            Scroll to explore
          </a>
        </section>
        </div>
        <div className="page-sheet">
          <AmbientBackground />
          <div className="stack-strip">
            <div className="section-inner stack-strip-inner">
              <span>The tools I reach for most</span>
              <strong>
                Angular<span>/</span>TypeScript<span>/</span>Node.js<span>/</span>AWS<span>/</span>AI-assisted
              </strong>
            </div>
          </div>
          <div ref={sentinel} className="section-sentinel" />
          {lower && (
            <Suspense fallback={<div className="section-loading" aria-label="Loading portfolio" />}>
              <Sections />
            </Suspense>
          )}
        </div>
      </main>
    </>
  );
}
