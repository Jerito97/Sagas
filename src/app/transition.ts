import type { AroundNavHandler } from 'wouter-preact';

/**
 * Al abrir una ficha, la miniatura tocada crece hasta su lugar en la página nueva.
 * Donde el navegador no lo soporta (o se pidió menos movimiento) se navega sin efecto.
 */
let touched: SVGElement | HTMLElement | null = null;

if (typeof document !== 'undefined') {
  document.addEventListener(
    'click',
    (e) => {
      const link = (e.target as Element).closest?.('a');
      touched = link?.querySelector<HTMLElement | SVGElement>('.thumb, .work-art, .avatar, .entry-glyph') ?? null;
    },
    true,
  );
}

const NAME = 'saga-art';

export const aroundNav: AroundNavHandler = (navigate, to, options) => {
  const start = document.startViewTransition?.bind(document);
  if (!start || matchMedia('(prefers-reduced-motion: reduce)').matches) return navigate(to, options);

  // En la página vieja el nombre es de la miniatura tocada; en la nueva, de la imagen de la ficha.
  document.querySelectorAll<HTMLElement>('.hero-art').forEach((el) => (el.style.viewTransitionName = 'none'));
  const from = touched;
  touched = null;
  if (from) from.style.viewTransitionName = NAME;
  document.documentElement.classList.add('is-moving');
  const vt = start(async () => {
    if (from) from.style.viewTransitionName = '';
    navigate(to, options);
    // Preact dibuja en la tarea siguiente.
    await new Promise((r) => setTimeout(r));
    document.querySelectorAll<HTMLElement>('.hero-art').forEach((el) => (el.style.viewTransitionName = ''));
  });
  vt.finished.finally(() => document.documentElement.classList.remove('is-moving'));
};
