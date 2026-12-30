import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';

const HeroScene = lazy(() => import('./HeroScene'));

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override componentDidCatch() {
    this.props.onError();
  }
  override render() {
    return this.state.failed ? null : this.props.children;
  }
}

// Static layered illustration: the default view, the mobile view, and the fallback if 3D cannot load.
export function WorkspaceIllustration() {
  return (
    <svg className="ws-illustration" viewBox="0 0 600 600" role="img" aria-label="Illustration of a code editor connected to a browser, a database, a cloud service and a software component">
      <defs>
        <radialGradient id="ws-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" className="ws-stop-a" />
          <stop offset="1" className="ws-stop-b" />
        </radialGradient>
      </defs>
      <circle cx="300" cy="300" r="270" fill="url(#ws-glow)" />
      <g className="ws-links">
        <path d="M300 300 110 150M300 300 465 152M300 300 110 440M300 300 470 440" />
      </g>
      <g className="ws-float-a">
        <g transform="translate(110 150)">
          <circle r="26" className="ws-alt" />
          <circle cx="30" cy="8" r="20" className="ws-alt" />
          <circle cx="-28" cy="10" r="18" className="ws-alt" />
          <circle cx="8" cy="-20" r="20" className="ws-alt" />
        </g>
      </g>
      <g className="ws-float-b">
        <rect x="390" y="96" width="150" height="108" rx="14" className="ws-body ws-outline" />
        <rect x="390" y="96" width="150" height="24" rx="14" className="ws-bezel" />
        <circle cx="404" cy="108" r="3.5" className="ws-violet" />
        <circle cx="416" cy="108" r="3.5" className="ws-alt" />
        <circle cx="428" cy="108" r="3.5" className="ws-accent" />
        <rect x="402" y="130" width="126" height="32" rx="7" className="ws-accent" opacity="0.8" />
        <rect x="402" y="170" width="60" height="22" rx="6" className="ws-alt" />
        <rect x="468" y="170" width="60" height="22" rx="6" className="ws-alt" />
      </g>
      <g className="ws-float-c">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="70" y={414 + i * 26} width="80" height="22" rx="11" className="ws-body ws-outline" />
            <rect x="82" y={422 + i * 26} width="24" height="6" rx="3" className={i === 1 ? 'ws-violet' : 'ws-alt'} />
          </g>
        ))}
      </g>
      <g className="ws-float-d">
        <polygon points="470,398 502,414 470,430 438,414" className="ws-accent" />
        <polygon points="438,414 470,430 470,466 438,450" className="ws-violet" />
        <polygon points="470,430 502,414 502,450 470,466" className="ws-alt" />
      </g>
      <g className="ws-float-e">
        <rect x="162" y="214" width="300" height="200" rx="18" className="ws-shadow" />
        <rect x="150" y="200" width="300" height="200" rx="18" className="ws-body ws-outline" />
        <circle cx="174" cy="220" r="5" className="ws-violet" />
        <circle cx="192" cy="220" r="5" className="ws-alt" />
        <circle cx="210" cy="220" r="5" className="ws-accent" />
        <rect x="162" y="236" width="276" height="152" rx="10" className="ws-screen" />
        <rect x="178" y="254" width="70" height="8" rx="4" className="ws-accent" />
        <rect x="256" y="254" width="48" height="8" rx="4" className="ws-violet" />
        <rect x="196" y="274" width="112" height="8" rx="4" className="ws-alt" />
        <rect x="196" y="294" width="80" height="8" rx="4" className="ws-accent" />
        <rect x="284" y="294" width="60" height="8" rx="4" className="ws-alt" />
        <rect x="214" y="314" width="130" height="8" rx="4" className="ws-violet" />
        <rect x="196" y="334" width="92" height="8" rx="4" className="ws-alt" />
        <rect x="178" y="354" width="50" height="8" rx="4" className="ws-accent" />
      </g>
      <g className="ws-float-c">
        <path d="M300 96 l7 21 21 7 -21 7 -7 21 -7 -21 -21 -7 21 -7z" className="ws-violet" />
        <path d="M352 150 l4 12 12 4 -12 4 -4 12 -4 -12 -12 -4 12 -4z" className="ws-alt" />
      </g>
    </svg>
  );
}

export function WorkspaceVisual() {
  const host = useRef<HTMLDivElement>(null);
  const [wants3d, setWants3d] = useState(false);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const decide = () => setWants3d(query.matches && hasWebGL());
    // Wait until the browser is idle so the hero text and page content always render first.
    const idle = typeof window.requestIdleCallback === 'function' ? window.requestIdleCallback(decide, { timeout: 1500 }) : window.setTimeout(decide, 400);
    query.addEventListener('change', decide);
    return () => {
      query.removeEventListener('change', decide);
      if (typeof window.cancelIdleCallback === 'function' && typeof window.requestIdleCallback === 'function') window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, []);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    // The scene sits far down the page: start loading shortly before it scrolls into view, and pause it when it leaves.
    const preload = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setNear(true);
        preload.disconnect();
      }
    }, { rootMargin: '700px 0px' });
    const observer = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)));
    preload.observe(el);
    observer.observe(el);
    return () => {
      preload.disconnect();
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={host} className="workspace-visual" data-ready={ready && !failed} data-paused={!inView}>
      <WorkspaceIllustration />
      {wants3d && near && !failed && (
        <SceneBoundary onError={() => setFailed(true)}>
          <Suspense fallback={null}>
            <HeroScene active={inView} onReady={() => setReady(true)} onError={() => setFailed(true)} />
          </Suspense>
        </SceneBoundary>
      )}
    </div>
  );
}
