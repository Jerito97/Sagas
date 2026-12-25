import { beforeEach, describe, expect, it } from 'vitest';
import { pickArt } from '../src/core/art-pick';
import { dailyPick } from '../src/core/daily';
import { exportAll, importAll, readProgress, setNote, setRating, toggleFavorite } from '../src/core/storage';

describe('pickArt', () => {
  const pick = (files: string[], spoilers: boolean) => pickArt((k) => files.includes(k), 'x', spoilers);
  it('la imagen del usuario le gana a la dibujada', () => {
    expect(pick(['x', 'x--drawn'], false)).toBe('x');
    expect(pick(['x--drawn'], false)).toBe('x--drawn');
    expect(pick([], true)).toBeUndefined();
  });
  it('la variante con spoilers solo sale con spoilers activados', () => {
    const files = ['x', 'x--drawn', 'x--spoiler--drawn'];
    expect(pick(files, false)).toBe('x');
    expect(pick(files, true)).toBe('x--spoiler--drawn');
    expect(pick([...files, 'x--spoiler'], true)).toBe('x--spoiler');
  });
});

describe('dailyPick', () => {
  it('es estable en el día y cambia al avanzar', () => {
    const pool = Array.from({ length: 50 }, (_, i) => i);
    const a = dailyPick(pool, new Date(2026, 0, 5, 1));
    expect(dailyPick(pool, new Date(2026, 0, 5, 23))).toBe(a);
    expect(dailyPick(pool, new Date(2026, 0, 5), 1)).not.toBe(a);
    expect(dailyPick([], new Date())).toBeUndefined();
  });
});

describe('favoritos, puntaje y notas', () => {
  beforeEach(() => {
    const m = new Map<string, string>();
    (globalThis as { localStorage?: unknown }).localStorage = {
      getItem: (k: string) => m.get(k) ?? null,
      setItem: (k: string, v: string) => void m.set(k, v),
      removeItem: (k: string) => void m.delete(k),
      key: (i: number) => [...m.keys()][i] ?? null,
      get length() {
        return m.size;
      },
    };
  });
  it('un progreso viejo, sin los campos nuevos, sigue sirviendo', () => {
    localStorage.setItem('sagas:v1:s', JSON.stringify({ version: 1, seen: { a: '2026-01-01' }, order: null, quiz: {} }));
    toggleFavorite('s', 'a');
    setRating('s', 'a', 4);
    setNote('s', 'a', '  great  ');
    const p = readProgress('s');
    expect(p.seen.a).toBe('2026-01-01');
    expect(p.favorites?.a).toBeTruthy();
    expect(p.ratings).toEqual({ a: 4 });
    expect(p.notes).toEqual({ a: 'great' });
  });
  it('se borran al vaciarlos y viajan en el respaldo', () => {
    setRating('s', 'a', 5);
    const backup = exportAll();
    setRating('s', 'a', 0);
    expect(readProgress('s').ratings).toEqual({});
    expect(importAll(backup)).toBe(true);
    expect(readProgress('s').ratings).toEqual({ a: 5 });
  });
  it('rechaza un respaldo con campos rotos', () => {
    expect(importAll(JSON.stringify({ app: 'sagas', progress: { s: { version: 1, seen: {}, quiz: {}, notes: { a: {} } } } }))).toBe(false);
  });
});
