import type Lenis from 'lenis';

let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Smoothly scroll to a section by id and keep the URL hash in sync. */
export function scrollToId(id: string, updateHash = true) {
  const el = document.getElementById(id);
  if (!el) return;
  if (instance && !prefersReduced()) {
    instance.scrollTo(el, { offset: -72, duration: 1.2 });
  } else {
    el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' });
  }
  if (updateHash) {
    try {
      history.replaceState(null, '', `#${id}`);
    } catch {
      /* ignore: some sandboxed frames refuse history changes */
    }
  }
}

export function scrollToTop() {
  if (instance && !prefersReduced()) instance.scrollTo(0, { duration: 1.1 });
  else window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
}

/** Lock or unlock page scrolling (used by the loader, mobile menu and modals). */
export function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? 'hidden' : '';
  if (instance) {
    if (locked) instance.stop();
    else instance.start();
  }
}
