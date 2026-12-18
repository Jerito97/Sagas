import { describe, expect, it } from 'vitest';
import quiz from '../data/star-wars/quiz.json';
import works from '../data/star-wars/works.json';
import characters from '../data/star-wars/characters.json';
import timeline from '../data/star-wars/timeline.json';
import eras from '../data/star-wars/eras.json';
import trees from '../data/star-wars/trees.json';
import planets from '../data/star-wars/planets.json';
import factions from '../data/star-wars/factions.json';
import ships from '../data/star-wars/ships.json';
import glossary from '../data/star-wars/glossary.json';
import { buildDocs, buildIndex, search } from '../src/core/search';
import { bbyAby } from '../src/core/calendar';
import type { SagaData } from '../src/core/data';
import type { Question } from '../src/core/schema';

const data = {
  saga: { id: 'star-wars' },
  calendar: bbyAby,
  works,
  characters,
  timeline,
  eras,
  trees,
  planets,
  factions,
  ships,
  glossary,
} as unknown as SagaData;

describe('buscador', () => {
  const off = buildIndex(buildDocs(data, false));
  const on = buildIndex(buildDocs(data, true));
  it('encuentra con errores de tipeo y sin acentos', () => {
    expect(search(off, 'tatoine').some((h) => h.title === 'A boy on Tatooine')).toBe(true);
    expect(search(off, 'padme')[0].id).toBe('character:padme-amidala');
    expect(search(off, 'mandalorian').some((h) => h.id === 'work:the-mandalorian')).toBe(true);
  });
  it('sin spoilers, "Darth Vader" no lleva a Anakin; con spoilers sí', () => {
    expect(search(off, 'darth vader').some((h) => h.id === 'character:anakin-skywalker')).toBe(false);
    expect(search(on, 'darth vader')[0].id).toBe('character:anakin-skywalker');
    expect(search(off, 'ben solo').some((h) => h.id === 'character:kylo-ren')).toBe(false);
  });
});

describe('quiz', () => {
  const Q = quiz as Question[];
  it('cada nivel tiene al menos 10 preguntas sin spoilers', () => {
    for (const d of ['easy', 'medium', 'hard']) expect(Q.filter((q) => q.difficulty === d && !q.spoiler).length).toBeGreaterThanOrEqual(10);
  });
  it('las preguntas sin spoiler no revelan identidades ocultas', () => {
    const secret = /darth vader|ben solo|is luke's father|palpatine is|grandfather/i;
    for (const q of Q.filter((q) => !q.spoiler)) expect(`${q.question} ${q.options.join(' ')} ${q.explanation}`, q.id).not.toMatch(secret);
  });
});
