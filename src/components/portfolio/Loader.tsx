import { useEffect, useState } from 'react';
import { SlideText } from './SlideText';

// Milliseconds before the loader has finished leaving. The hero's own entrance animations start after this.
export const INTRO_MS = 1700;

// Opening animation: the name slides up, a progress line fills, then the whole screen slides away upward.
// It is pure CSS (see .loader in styles.css) so it appears with the very first paint, and it is removed once finished.
export function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true);
      return;
    }
    const timer = window.setTimeout(() => setDone(true), INTRO_MS + 900);
    return () => window.clearTimeout(timer);
  }, []);
  if (done) return null;
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-inner">
        <SlideText as="p" className="loader-name" by="char" step={45} delay={80} segments={[{ text: 'Janakiram' }]} />
        <span className="loader-role">Full-stack developer</span>
        <span className="loader-track">
          <i />
        </span>
      </div>
    </div>
  );
}
