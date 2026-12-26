import { useEffect, useRef } from 'preact/hooks';
import { sagaLooks } from '../sagas';
import { Ambient } from './Ambient';

/** Cabecera del inicio de una saga: su escena a todo el ancho, con profundidad al desplazarse. */
export function Hero({ sagaId, name, tagline }: { sagaId: string; name: string; tagline?: string }) {
  const ref = useRef<HTMLElement>(null);
  const look = sagaLooks[sagaId];
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const move = () => {
      frame ||= requestAnimationFrame(() => {
        frame = 0;
        ref.current?.style.setProperty('--sy', String(Math.min(Math.max(window.scrollY, 0), 700)));
      });
    };
    move();
    window.addEventListener('scroll', move, { passive: true });
    return () => {
      window.removeEventListener('scroll', move);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <header class="hero" ref={ref}>
      {look && (
        <div class="hero-scene">
          <img src={look.scene} alt="" />
          <Ambient mode={look.ambient} />
        </div>
      )}
      <div class="hero-text">
        <h1 class="hero-title">{name}</h1>
        {tagline && <p class="hero-tagline">{tagline}</p>}
      </div>
    </header>
  );
}
