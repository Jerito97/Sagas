import { describe, expect, it } from 'vitest';
import { cpSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import works from '../data/star-wars/works.json';
import characters from '../data/star-wars/characters.json';
import timeline from '../data/star-wars/timeline.json';
import eras from '../data/star-wars/eras.json';
import trees from '../data/star-wars/trees.json';
import planets from '../data/star-wars/planets.json';
import factions from '../data/star-wars/factions.json';
import ships from '../data/star-wars/ships.json';
import glossary from '../data/star-wars/glossary.json';
import { backlinks, resolveRef } from '../src/core/entities';
import { buildDocs, buildIndex, search } from '../src/core/search';
import { bbyAby } from '../src/core/calendar';
import { validateData } from '../scripts/validate';
import type { SagaData } from '../src/core/data';

const data = {
  saga: { id: 'star-wars' },
  calendar: bbyAby,
  works,
  worksById: new Map(works.map((w) => [w.id, w])),
  characters,
  charactersById: new Map(characters.map((c) => [c.id, c])),
  timeline,
  eras,
  erasById: new Map(eras.map((e) => [e.id, e])),
  trees,
  planets,
  factions,
  ships,
  glossary,
} as unknown as SagaData;

const labels = { film: 'Film', character: 'Character', planets: 'Planet', factions: 'Faction', ships: 'Ship', glossary: 'Term', event: 'Event', tree: 'Tree', era: 'Era' };

describe('enciclopedia', () => {
  it('resuelve cualquier id de la saga a un enlace', () => {
    expect(resolveRef(data, 'tatooine', labels)?.href).toBe('/star-wars/explore/planets/tatooine');
    expect(resolveRef(data, 'han-solo', labels)?.href).toBe('/star-wars/characters/han-solo');
    expect(resolveRef(data, 'a-new-hope', labels)?.kind).toBe('Film');
    expect(resolveRef(data, 'no-existe', labels)).toBeNull();
  });

  it('encuentra quién menciona una entrada', () => {
    const b = backlinks(data, 'galactic-empire').map((x) => x.entry.id);
    expect(b).toContain('tie-fighter');
    expect(b).toContain('inquisitorius');
  });

  it('los personajes apuntan a planetas y facciones que existen', () => {
    const p = new Set(planets.map((x) => x.id));
    const f = new Set(factions.map((x) => x.id));
    for (const c of characters as { homeworld?: string; affiliations?: string[] }[]) {
      if (c.homeworld) expect(p.has(c.homeworld)).toBe(true);
      for (const a of c.affiliations ?? []) expect(f.has(a)).toBe(true);
    }
  });

  it('el buscador incluye la enciclopedia y respeta los spoilers', () => {
    const off = buildIndex(buildDocs(data, false));
    const on = buildIndex(buildDocs(data, true));
    expect(search(off, 'falcon').some((h) => h.id === 'ship:millennium-falcon')).toBe(true);
    expect(search(off, 'kyber').some((h) => h.id === 'term:kyber-crystal')).toBe(true);
    expect(search(off, 'exegol').some((h) => h.id === 'planet:exegol')).toBe(false);
    expect(search(on, 'exegol').some((h) => h.id === 'planet:exegol')).toBe(true);
  });

  it('el validador detecta referencias rotas', () => {
    const dir = mkdtempSync(join(tmpdir(), 'sagas-enc-'));
    cpSync(join(__dirname, '..', 'data'), dir, { recursive: true });
    const chars = structuredClone(characters) as { homeworld?: string }[];
    chars[0].homeworld = 'planeta-fantasma';
    writeFileSync(join(dir, 'star-wars', 'characters.json'), JSON.stringify(chars));
    const sh = structuredClone(ships) as { owners?: string[] }[];
    sh[0].owners = ['nadie'];
    writeFileSync(join(dir, 'star-wars', 'ships.json'), JSON.stringify(sh));
    const r = validateData(dir).errors.join('\n');
    expect(r).toMatch(/homeworld apunta a "planeta-fantasma"/);
    expect(r).toMatch(/owners apunta a "nadie"/);
  });
});
