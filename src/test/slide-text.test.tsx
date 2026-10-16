import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { SlideText } from '@/components/portfolio/SlideText';

const parse = (html: string) => {
  const host = document.createElement('div');
  host.innerHTML = html;
  return host;
};

describe('SlideText', () => {
  it('exposes the full text to assistive tech and animates each word', () => {
    const host = parse(renderToStaticMarkup(<SlideText as="p" segments={[{ text: 'Software engineer ' }, { text: 'feel simple.', className: 'gradient-text' }]} />));
    expect(host.querySelector('p')?.getAttribute('aria-label')).toBe('Software engineer feel simple.');
    expect(host.querySelectorAll('.slide-inner')).toHaveLength(4);
    expect(host.querySelectorAll('.gradient-text')).toHaveLength(2);
  });

  it('can animate letter by letter with increasing delays', () => {
    const host = parse(renderToStaticMarkup(<SlideText by="char" step={50} delay={100} segments={[{ text: 'Jan' }]} />));
    const delays = Array.from(host.querySelectorAll<HTMLElement>('.slide-inner')).map((el) => el.style.animationDelay);
    expect(delays).toEqual(['100ms', '150ms', '200ms']);
  });
});
