import { useLayoutEffect } from 'preact/hooks';
import { useLocation } from 'wouter-preact';

// Al volver atrás se recupera la posición de la lista; al abrir algo nuevo se empieza desde arriba.
const saved = new Map<string, number>();
let current = '';
let isBack = false;

if (typeof window !== 'undefined') {
  history.scrollRestoration = 'manual';
  window.addEventListener('popstate', () => (isBack = true));
  window.addEventListener('scroll', () => current && saved.set(current, window.scrollY), { passive: true });
}

export function ScrollMemory() {
  const [loc] = useLocation();
  useLayoutEffect(() => {
    const target = isBack ? saved.get(loc) ?? 0 : 0;
    isBack = false;
    current = ''; // no guardar mientras la página nueva todavía se arma
    let tries = 0;
    let frame = 0;
    const go = () => {
      window.scrollTo(0, target);
      if (window.scrollY < target - 2 && tries++ < 40) frame = requestAnimationFrame(go);
      else current = loc;
    };
    go();
    return () => cancelAnimationFrame(frame);
  }, [loc]);
  return null;
}
