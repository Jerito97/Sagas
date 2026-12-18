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

/**
 * Tierra Media: un único eje numérico que encadena las Edades.
 *   Años de los Árboles: n <= -4031
 *   Primera Edad (P.A./F.A.) año a: n = a - 4031   (F.A. 1 = -4030, F.A. 590 = -3441)
 *   Segunda Edad (S.A.) año a:      n = a - 3441   (S.A. 1 = -3440, S.A. 3441 = 0)
 *   Tercera Edad (T.A.) año a:      n = a          (T.A. 1 = 1, T.A. 3021 = 3021)
 *   Cuarta Edad (Fo.A.) año a:      n = a + 3021
 */
type Age = { label: string; year: number } | null;
const ageOf = (n: number): Age =>
  n <= -4031 ? null : n <= -3441 ? { label: 'F.A.', year: n + 4031 } : n <= 0 ? { label: 'S.A.', year: n + 3441 } : n <= 3021 ? { label: 'T.A.', year: n } : { label: 'Fo.A.', year: n - 3021 };

export const ages: Calendar = {
  year(n) {
    const a = ageOf(n);
    return a ? `${a.label} ${a.year}` : 'Years of the Trees';
  },
  range(start, end) {
    if (start === end) return this.year(start);
    const a = ageOf(start);
    const b = ageOf(end);
    if (a && b && a.label === b.label) return `${a.label} ${a.year}–${b.year}`;
    if (!a && !b) return 'Years of the Trees';
    return `${this.year(start)} – ${this.year(end)}`;
  },
};

const calendars: Record<Saga['calendar'], Calendar> = {
  'bby-aby': bbyAby,
  gregorian,
  ages,
};

export const getCalendar = (id: Saga['calendar']) => calendars[id];
