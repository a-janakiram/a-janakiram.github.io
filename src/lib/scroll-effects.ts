type Layer = { wrapper: HTMLElement; inner: HTMLElement; speed: number; max: number; visible: boolean };

const layers = new Map<HTMLElement, Layer>();
const progressListeners = new Set<(progress: number) => void>();
let observer: IntersectionObserver | null = null;
let reduceMotion: MediaQueryList;
let wideScreen: MediaQueryList;
let frame = 0;
let attached = false;

const isActive = () => !reduceMotion.matches && wideScreen.matches;

function render() {
  frame = 0;
  const active = isActive();
  const viewportHeight = window.innerHeight;
  for (const layer of layers.values()) {
    if (!active) {
      layer.inner.style.transform = '';
      continue;
    }
    if (!layer.visible) continue;
    const box = layer.wrapper.getBoundingClientRect();
    const distance = box.top + box.height / 2 - viewportHeight / 2;
    const offset = Math.max(-layer.max, Math.min(layer.max, -distance * layer.speed));
    layer.inner.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
  }
  if (progressListeners.size) {
    const scrollable = document.documentElement.scrollHeight - viewportHeight;
    const progress = active && scrollable > 0 ? window.scrollY / scrollable : 0;
    progressListeners.forEach((listener) => listener(progress));
  }
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(render);
}

function attach() {
  if (attached) return;
  attached = true;
  reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  wideScreen = window.matchMedia('(min-width: 900px)');
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  reduceMotion.addEventListener('change', schedule);
  wideScreen.addEventListener('change', schedule);
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const layer = layers.get(entry.target as HTMLElement);
        if (layer) layer.visible = entry.isIntersecting;
      }
      schedule();
    },
    { rootMargin: '200px 0px' },
  );
}

function detachIfIdle() {
  if (!attached || layers.size || progressListeners.size) return;
  attached = false;
  cancelAnimationFrame(frame);
  frame = 0;
  window.removeEventListener('scroll', schedule);
  window.removeEventListener('resize', schedule);
  reduceMotion.removeEventListener('change', schedule);
  wideScreen.removeEventListener('change', schedule);
  observer?.disconnect();
  observer = null;
}

// Positive speeds drift slower than the page (depth behind content); negative speeds drift faster.
export function registerParallaxLayer(wrapper: HTMLElement, inner: HTMLElement, speed: number, max: number) {
  attach();
  layers.set(wrapper, { wrapper, inner, speed, max, visible: false });
  observer?.observe(wrapper);
  schedule();
  return () => {
    observer?.unobserve(wrapper);
    layers.delete(wrapper);
    inner.style.transform = '';
    detachIfIdle();
  };
}

export function subscribeScrollProgress(listener: (progress: number) => void) {
  attach();
  progressListeners.add(listener);
  schedule();
  return () => {
    progressListeners.delete(listener);
    detachIfIdle();
  };
}
