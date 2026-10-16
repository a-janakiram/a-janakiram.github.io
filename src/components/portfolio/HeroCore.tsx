import { Braces, Code2, LayoutDashboard, Server, Sparkles, Terminal } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';

// Decorative hero artwork. Everything here is aria-hidden: it is purely visual.

const codeRows: [number, number, string][] = [
  [0, 46, 'a'],
  [12, 70, 'b'],
  [12, 54, 'c'],
  [24, 78, 'a'],
  [12, 40, 'b'],
  [0, 62, 'c'],
  [12, 34, 'a'],
];

function CodeFace() {
  return (
    <>
      <span className="face-dots">
        <i /> <i /> <i />
      </span>
      <span className="face-code">
        {codeRows.map(([indent, width, tone], i) => (
          <i key={i} className={`tone-${tone}`} style={{ marginLeft: `${indent}%`, width: `${width}%` }} />
        ))}
      </span>
    </>
  );
}

function IconFace({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <span className="face-icon">
      {icon}
      <small>{label}</small>
    </span>
  );
}

// A glass cube whose faces read as the parts of a software system. It spins slowly, tilts toward the pointer,
// and its faces drift apart as the hero is scrolled away (--ho, set by HeroStage).
export function HeroCore() {
  return (
    <div className="core-scene" aria-hidden="true">
      <div className="core-heart" />
      <div className="core-cube">
        <div className="core-face face-front"><CodeFace /></div>
        <div className="core-face face-back"><IconFace icon={<Braces />} label="api" /></div>
        <div className="core-face face-right"><IconFace icon={<LayoutDashboard />} label="ui" /></div>
        <div className="core-face face-left"><IconFace icon={<Server />} label="server" /></div>
        <div className="core-face face-top"><IconFace icon={<Sparkles />} label="ai" /></div>
        <div className="core-face face-bottom"><IconFace icon={<Terminal />} label="build" /></div>
      </div>
    </div>
  );
}

type Glyph = { className: string; scatter: { dx: number; dy: number; rot: number }; size?: number; children: ReactNode; text?: boolean };

const glyphs: Glyph[] = [
  { className: 'glyph-a', scatter: { dx: -420, dy: -260, rot: -25 }, children: <Code2 /> },
  { className: 'glyph-b', scatter: { dx: 380, dy: -300, rot: 30 }, text: true, children: '</>' },
  { className: 'glyph-c', scatter: { dx: 460, dy: -40, rot: 40 }, size: 42, children: <Sparkles /> },
  { className: 'glyph-f', scatter: { dx: 300, dy: 340, rot: -20 }, children: <Terminal /> },
];

// Each icon drifts on its own; on scroll the outer wrapper carries it outward (see .glyph in styles.css).
export function Glyphs() {
  return (
    <>
      {glyphs.map(({ className, scatter, size, children, text }) => (
        <span key={className} className={`glyph ${className}`} style={{ '--dx': `${scatter.dx}px`, '--dy': `${scatter.dy}px`, '--rot': `${scatter.rot}deg`, '--size': `${size ?? 54}px` } as CSSProperties}>
          <span className={`glyph-chip ${text ? 'glyph-text' : ''}`}>{children}</span>
        </span>
      ))}
    </>
  );
}
