import { useEffect, useRef } from 'preact/hooks';
import type { AmbientMode } from '../sagas';

type Draw = (g: CanvasRenderingContext2D, w: number, h: number, s: number) => void;

const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const TAU = Math.PI * 2;

/** Estrellas que titilan y, cada tanto, una estela que cruza. */
const stars: Draw = (g, w, h, s) => {
  g.fillStyle = '#dff4ff';
  for (let i = 0; i < 46; i++) {
    g.globalAlpha = 0.12 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(s * (0.5 + rnd(i, 1) * 1.6) + i), 3);
    g.beginPath();
    g.arc(rnd(i, 2) * w, rnd(i, 3) * h * 0.42, 0.5 + rnd(i, 4) * 0.9, 0, TAU);
    g.fill();
  }
  const cycle = 7;
  const n = Math.floor(s / cycle);
  const p = (s - n * cycle) / 1.1;
  if (p < 1) {
    const x = w * (0.05 + rnd(n, 5) * 0.5) + p * w * 0.55;
    const y = h * (0.05 + rnd(n, 6) * 0.2) + p * h * 0.1;
    const tail = g.createLinearGradient(x, y, x - 90, y - 90 * ((h * 0.1) / (w * 0.55)));
    tail.addColorStop(0, '#bfeeff');
    tail.addColorStop(1, 'transparent');
    g.globalAlpha = Math.sin(p * Math.PI);
    g.strokeStyle = tail;
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x - 90, y - 90 * ((h * 0.1) / (w * 0.55)));
    g.stroke();
  }
};

/** Brasas que suben con el viento. */
const embers: Draw = (g, w, h, s) => {
  for (let i = 0; i < 34; i++) {
    const speed = 0.035 + rnd(i, 1) * 0.06;
    const life = (rnd(i, 2) + s * speed) % 1;
    const x = ((rnd(i, 3) + life * 0.22) % 1) * w + Math.sin(s * (0.6 + rnd(i, 4)) + i) * 14;
    const y = h * (1.02 - life * 0.95);
    const r = 0.7 + rnd(i, 5) * 1.5;
    g.globalAlpha = Math.sin(life * Math.PI) * (0.45 + 0.4 * Math.sin(s * 4 + i * 2));
    g.fillStyle = i % 3 ? '#ffb45e' : '#ff7a35';
    g.beginPath();
    g.arc(x, y, r, 0, TAU);
    g.fill();
    g.globalAlpha *= 0.18;
    g.beginPath();
    g.arc(x, y, r * 4, 0, TAU);
    g.fill();
  }
};

/** Velas suspendidas en el aire, con la llama que tiembla. */
const candles: Draw = (g, w, h, s) => {
  const spots = [[0.09, 0.24, 0.95], [0.24, 0.12, 0.6], [0.88, 0.44, 1], [0.76, 0.08, 0.55], [0.93, 0.18, 0.7], [0.05, 0.45, 0.6], [0.42, 0.08, 0.42]];
  spots.forEach(([fx, fy, k], i) => {
    const x = fx * w;
    const y = fy * h + Math.sin(s * 0.7 + i * 1.9) * 5 * k;
    const flick = 0.9 + 0.1 * Math.sin(s * 9 + i * 5) * Math.sin(s * 5.3 + i);
    g.globalAlpha = 0.55 * flick;
    const glow = g.createRadialGradient(x, y - 5 * k, 0, x, y - 5 * k, 42 * k);
    glow.addColorStop(0, 'rgba(255,190,100,.9)');
    glow.addColorStop(0.25, 'rgba(255,160,70,.32)');
    glow.addColorStop(1, 'rgba(255,150,60,0)');
    g.fillStyle = glow;
    g.fillRect(x - 42 * k, y - 47 * k, 84 * k, 84 * k);
    g.globalAlpha = 1;
    const wax = g.createLinearGradient(0, y, 0, y + 26 * k);
    wax.addColorStop(0, '#ffe2ab');
    wax.addColorStop(0.3, '#cdb48b');
    wax.addColorStop(1, '#4b4252');
    g.fillStyle = wax;
    g.fillRect(x - 2.6 * k, y, 5.2 * k, 26 * k);
    g.fillStyle = '#fff3c9';
    g.beginPath();
    g.moveTo(x, y - 12 * k * flick);
    g.quadraticCurveTo(x + 4.6 * k, y - 2 * k, x, y);
    g.quadraticCurveTo(x - 4.6 * k, y - 2 * k, x, y - 12 * k * flick);
    g.fill();
  });
};

const modes: Record<AmbientMode, Draw> = { stars, embers, candles };

/** Capa animada sobre la escena. Se detiene fuera de pantalla y queda quieta si se pidió menos movimiento. */
export function Ambient({ mode }: { mode: AmbientMode }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const g = c.getContext('2d');
    if (!g) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let frame = 0;
    let visible = true;
    const paint = (ms: number) => {
      const w = c.clientWidth;
      const h = c.clientHeight;
      if (c.width !== Math.round(w * dpr)) c.width = Math.round(w * dpr);
      if (c.height !== Math.round(h * dpr)) c.height = Math.round(h * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, w, h);
      modes[mode](g, w, h, still ? 2 : ms / 1000);
      frame = !still && visible ? requestAnimationFrame(paint) : 0;
    };
    frame = requestAnimationFrame(paint);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(paint);
    });
    io.observe(c);
    return () => {
      visible = false;
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, [mode]);
  return <canvas ref={ref} class="ambient" aria-hidden="true" />;
}
