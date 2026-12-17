import type { Saga } from '../schema';

export interface Calendar {
  /** Un año suelto: -32 → "32 BBY". */
  year(y: number): string;
  /** Un rango: (-22, -19) → "22–19 BBY". */
  range(start: number, end: number): string;
}

/**
 * Star Wars: negativo = antes de la batalla de Yavin (BBY), positivo = después (ABY).
 * 0 es el año de la batalla de Yavin y se muestra como "0 BBY".
 */
export const bbyAby: Calendar = {
  year(y) {
    return y <= 0 ? `${fmt(-y)} BBY` : `${fmt(y)} ABY`;
  },
  range(start, end) {
    if (start === end) return this.year(start);
    const sameSide = (start <= 0 && end <= 0) || (start > 0 && end > 0);
    if (sameSide) {
      return start <= 0 ? `${fmt(-start)}–${fmt(-end)} BBY` : `${fmt(start)}–${fmt(end)} ABY`;
    }
    return `${this.year(start)} – ${this.year(end)}`;
  },
};

/** Años comunes (Harry Potter). */
export const gregorian: Calendar = {
  year: (y) => String(y),
  range: (s, e) => (s === e ? String(s) : `${s}–${e}`),
};

const fmt = (n: number) => (n === 0 ? 0 : n).toLocaleString('en-US', { maximumFractionDigits: 1 });

const calendars: Record<Saga['calendar'], Calendar> = {
  'bby-aby': bbyAby,
  gregorian,
  // El Señor de los Anillos: se definirá cuando llegue la saga (Edades).
  ages: gregorian,
};

export const getCalendar = (id: Saga['calendar']) => calendars[id];
