import { describe, expect, it } from 'vitest';
import { ages } from '../src/core/calendar';

describe('calendario de las Edades', () => {
  it('muestra cada Edad con su abreviatura', () => {
    expect(ages.year(2941)).toBe('T.A. 2941');
    expect(ages.year(0)).toBe('S.A. 3441');
    expect(ages.year(-3440)).toBe('S.A. 1');
    expect(ages.year(-3441)).toBe('F.A. 590');
    expect(ages.year(3022)).toBe('Fo.A. 1');
    expect(ages.year(-4500)).toBe('Years of the Trees');
  });
  it('compacta los rangos dentro de una misma Edad', () => {
    expect(ages.range(3018, 3019)).toBe('T.A. 3018–3019');
    expect(ages.range(-1941, 2)).toBe('S.A. 1500 – T.A. 2');
  });
});
