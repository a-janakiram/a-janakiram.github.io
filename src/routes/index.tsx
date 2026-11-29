import { createFileRoute } from '@tanstack/react-router';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Braces, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { tickerTechnologies } from '@/data/skills';
import { AmbientBackground, Cursor } from '@/components/portfolio/Motion';
import { HeroPortrait } from '@/components/portfolio/HeroPortrait';
import { HeroIcons } from '@/components/portfolio/HeroIcons';
import { HeroPattern } from '@/components/portfolio/HeroPattern';
import { HeroName } from '@/components/portfolio/HeroName';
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
      <HeroPortrait />
      <HeroName />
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
        <div className="hero-sky" aria-hidden="true" />
        <HeroPattern />
        <section className="hero" id="home">
          <div className="section-inner hero-inner">
            <HeroIcons />
            <div className="portrait-slot hero-slot" data-portrait-slot="hero" aria-hidden="true" />
            <div className="hero-stack">
              <div className="hero-copy">
                <span className="availability">
                  <span className="small-dot" />
                  Available for new opportunities
                </span>
                <SlideText
                  as="h1"
                  className="hero-heading"
                  delay={INTRO_MS + 350}
                  step={72}
                  segments={[{ text: 'Building Digital Experiences for the Future.' }]}
                />
                <SlideText
                  as="p"
                  className="hero-subtitle"
                  delay={INTRO_MS + 700}
                  step={28}
                  segments={[{ text: 'Software Developer focused on creating scalable, modern and engaging digital experiences.' }]}
                />
                <div className="hero-actions hero-rise">
                  <Button asChild size="lg" variant="default">
                    <a href="#work" onClick={() => setLower(true)}>
                      View My Work <ArrowUpRight />
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <a href="#contact" onClick={() => setLower(true)}>
                      Contact Me <ArrowUpRight />
                    </a>
                  </Button>
                </div>
              </div>
              <div className="hero-title">
                <span className="name-slot hero-name" data-name-slot="hero" aria-hidden="true">Janakiram</span>
              </div>
            </div>
          </div>
          <a href="#about" className="scroll-link hero-rise" onClick={() => setLower(true)}>
            <span className="scroll-icon">
              <ArrowDown />
            </span>
            Scroll to explore
          </a>
        </section>
        <div className="page-sheet">
          <AmbientBackground />
          <div className="stack-strip">
            <div className="stack-marquee">
              <span className="sr-only">Technologies: {tickerTechnologies.join(', ')}</span>
              <div className="stack-marquee-track" aria-hidden="true">
                {[false, true].map((isDuplicate) => (
                  <div className="stack-marquee-group" key={String(isDuplicate)} aria-hidden={isDuplicate}>
                    {tickerTechnologies.map((technology) => (
                      <span className="stack-marquee-item" key={technology}>
                        {technology}
                        <span className="stack-marquee-star">✦</span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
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
