import Lenis from 'lenis';

let activeLenis: Lenis | null = null;

export function setLenisInstance(instance: Lenis | null) {
  activeLenis = instance;
}

export function getLenisInstance() {
  return activeLenis;
}

export function smoothScrollTo(target: string | number) {
  if (typeof window === 'undefined') return;

  if (activeLenis) {
    if (typeof target === 'number') {
      activeLenis.scrollTo(target, { duration: 1.35 });
      return;
    }
    const element = document.querySelector(target);
    if (element instanceof HTMLElement) {
      activeLenis.scrollTo(element, { duration: 1.35, offset: -12 });
    }
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' });
    return;
  }
  const element = document.querySelector(target);
  element?.scrollIntoView({ behavior: 'smooth' });
}
