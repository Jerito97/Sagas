import { describe, expect, it } from 'vitest';
import { mkdtempSync, mkdirSync, writeFileSync, cpSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { bbyAby } from '../src/core/calendar';
import { nextUp, resolveOrder } from '../src/core/orders';
import { validateData } from '../scripts/validate';
import works from '../data/star-wars/works.json';
import orders from '../data/star-wars/orders.json';
import type { Order, Work } from '../src/core/schema';

describe('calendario BBY/ABY', () => {
  it('formatea años y rangos', () => {
    expect(bbyAby.year(-32)).toBe('32 BBY');
    expect(bbyAby.year(0)).toBe('0 BBY');
    expect(bbyAby.year(4)).toBe('4 ABY');
    expect(bbyAby.range(-22, -19)).toBe('22–19 BBY');
    expect(bbyAby.range(9, 10)).toBe('9–10 ABY');
    expect(bbyAby.range(0, 4)).toBe('0 BBY – 4 ABY');
    expect(bbyAby.range(-1000, -990)).toBe('1,000–990 BBY');
  });
});

describe('órdenes', () => {
  const W = works as Work[];
  const O = orders as Order[];
  const get = (id: string) => resolveOrder(O.find((o) => o.id === id)!, W).map((w) => w.id);

  it('cronológico: Rogue One justo antes de A New Hope', () => {
    const ids = get('chronological');
    expect(ids.indexOf('rogue-one')).toBe(ids.indexOf('a-new-hope') - 1);
    expect(ids.indexOf('the-phantom-menace')).toBeLessThan(ids.indexOf('attack-of-the-clones'));
    expect(ids).not.toContain('heir-to-the-empire');
    expect(ids).not.toContain('young-jedi-adventures');
  });
  it('mínimo indispensable: las 9 películas por estreno', () => {
    expect(get('essential')).toEqual([
      'a-new-hope', 'the-empire-strikes-back', 'return-of-the-jedi',
      'the-phantom-menace', 'attack-of-the-clones', 'revenge-of-the-sith',
      'the-force-awakens', 'the-last-jedi', 'the-rise-of-skywalker',
    ]);
  });
  it('completista incluye lo que está al margen', () => {
    expect(get('completist')).toContain('young-jedi-adventures');
    expect(get('completist').at(-1)).toBe('forces-of-destiny');
  });
  it('qué sigue', () => {
    const items = resolveOrder(O.find((o) => o.id === 'essential')!, W);
    expect(nextUp(items, { 'a-new-hope': 'x' })?.id).toBe('the-empire-strikes-back');
    expect(nextUp(items, Object.fromEntries(items.map((w) => [w.id, 'x'])))).toBeNull();
  });
});

describe('validador', () => {
  it('los datos reales son válidos', () => {
    expect(validateData(join(__dirname, '..', 'data')).errors).toEqual([]);
  });

  it('detecta errores típicos', () => {
    const dir = mkdtempSync(join(tmpdir(), 'sagas-'));
    cpSync(join(__dirname, '..', 'data', 'sagas.json'), join(dir, 'sagas.json'));
    mkdirSync(join(dir, 'star-wars'));
    cpSync(join(__dirname, '..', 'data', 'star-wars', 'eras.json'), join(dir, 'star-wars', 'eras.json'));
    const bad = [
      { ...(works as Work[])[0] },
      { ...(works as Work[])[0], releaseDate: '2023-02-30' },
      { ...(works as Work[])[1], id: 'otra', era: 'no-existe', related: ['fantasma'] },
      { ...(works as Work[])[2], id: 'Mal Id' },
    ];
    writeFileSync(join(dir, 'star-wars', 'works.json'), JSON.stringify(bad));
    const r = validateData(dir).errors.join('\n');
    expect(r).toMatch(/la fecha no existe/);
    writeFileSync(join(dir, 'star-wars', 'works.json'), JSON.stringify([bad[0], bad[0], bad[2]]));
    const r2 = validateData(dir).errors.join('\n');
    expect(r2).toMatch(/ya existe/);
    expect(r2).toMatch(/no está en eras.json/);
    expect(r2).toMatch(/"fantasma", que no existe/);
  });
});
