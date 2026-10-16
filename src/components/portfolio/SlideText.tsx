import { Fragment, useEffect, useRef, useState } from 'react';

type Segment = { text: string; className?: string };

// Headline text that slides up out of a clipped line, word by word (or letter by letter).
// The animation is pure CSS (see .slide-* in styles.css). With `when="view"` it waits until the text scrolls into view.
// The readable text is kept on the wrapper via aria-label and the animated pieces are hidden from screen readers.
// A "\n" inside a segment becomes a line break.
export function SlideText({
  segments,
  by = 'word',
  step = 70,
  delay = 0,
  when = 'load',
  className = '',
  as: Tag = 'span',
}: {
  segments: Segment[];
  by?: 'word' | 'char';
  step?: number;
  delay?: number;
  when?: 'load' | 'view';
  className?: string;
  as?: 'span' | 'h1' | 'h2' | 'p';
}) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(when === 'load');

  useEffect(() => {
    if (when !== 'view') return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [when]);

  let index = 0;
  const label = segments.map((s) => s.text).join('').replace(/\s+/g, ' ').trim();
  const pieces = (segment: Segment) => {
    const units = by === 'char' ? Array.from(segment.text) : segment.text.split(/(\s+)/);
    return units.map((unit, i) => {
      if (unit.includes('\n')) return <br key={i} />;
      if (/^\s+$/.test(unit)) return <Fragment key={i}> </Fragment>;
      if (!unit) return null;
      const order = index++;
      return (
        <span className="slide-mask" key={i}>
          <span className={`slide-inner ${segment.className ?? ''}`} style={{ animationDelay: `${delay + order * step}ms` }}>
            {unit}
          </span>
        </span>
      );
    });
  };
  return (
    <Tag ref={ref as never} className={`${className} ${when === 'view' ? 'slide-view' : ''} ${seen ? 'is-seen' : ''}`} aria-label={label}>
      {segments.map((segment, i) => (
        <span key={i} aria-hidden="true">
          {pieces(segment)}
        </span>
      ))}
    </Tag>
  );
}
