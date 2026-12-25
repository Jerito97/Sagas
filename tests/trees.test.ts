import { describe, expect, it } from 'vitest';
import relations from '../data/star-wars/relations.json';
import trees from '../data/star-wars/trees.json';
import { kinOf, visible, hiddenCount, visibleMembers } from '../src/core/relations';
import { layoutTree, NODE_W } from '../src/core/tree-layout';
import type { Relation, Tree } from '../src/core/schema';

const R = relations as Relation[];
const T = trees as Tree[];

describe('relaciones derivadas', () => {
  it('con spoilers: Luke y Leia son hermanos, hijos de Anakin y Padmé', () => {
    const k = kinOf('luke-skywalker', visible(R, true));
    expect(k.siblings).toContain('leia-organa');
    expect(k.parents.map((p) => p.id)).toEqual(expect.arrayContaining(['anakin-skywalker', 'padme-amidala']));
    expect(k.masters.map((m) => m.id).sort()).toEqual(['obi-wan-kenobi', 'yoda']);
  });
  it('sin spoilers: no se revela quién es el padre', () => {
    const k = kinOf('luke-skywalker', visible(R, false));
    expect(k.parents.map((p) => p.id)).not.toContain('anakin-skywalker');
    expect(k.siblings).not.toContain('leia-organa');
    expect(hiddenCount(R, new Set(['anakin-skywalker', 'luke-skywalker']))).toBeGreaterThan(0);
  });
});

describe('layout de árboles', () => {
  for (const spoilers of [false, true]) {
    for (const tree of T) {
      it(`${tree.id} (spoilers ${spoilers ? 'on' : 'off'}): sin superposiciones y con jerarquía`, () => {
        const rels = visible(R, spoilers);
        const { nodes } = layoutTree(tree, rels);
        expect(nodes).toHaveLength(tree.members.length);
        const by = new Map(nodes.map((n) => [n.id, n]));
        // Nada se pisa en la misma fila.
        for (const a of nodes)
          for (const b of nodes)
            if (a !== b && a.y === b.y) expect(Math.abs(a.x - b.x)).toBeGreaterThanOrEqual(NODE_W);
        const down = tree.kind === 'family' ? 'parent' : 'master';
        for (const r of rels.filter((r) => by.has(r.from) && by.has(r.to))) {
          if (r.type === down) expect(by.get(r.to)!.y).toBeGreaterThan(by.get(r.from)!.y);
          if (r.type === 'partner' && tree.kind === 'family') expect(by.get(r.to)!.y).toBe(by.get(r.from)!.y);
        }
      });
    }
  }
});

import timeline from '../data/star-wars/timeline.json';
import type { TimelineEvent } from '../src/core/schema';

describe('línea de tiempo y spoilers', () => {
  it('ningún suceso visible sin spoilers vincula a Anakin con Vader', () => {
    const vaderWorks = ['rogue-one', 'a-new-hope', 'the-empire-strikes-back', 'return-of-the-jedi', 'obi-wan-kenobi-series', 'rebels'];
    for (const ev of timeline as TimelineEvent[]) {
      if (ev.spoiler || !ev.characters?.includes('anakin-skywalker')) continue;
      expect(ev.works?.some((w) => vaderWorks.includes(w)) ?? false, ev.id).toBe(false);
    }
  });
});

describe('integrantes que delatan un spoiler', () => {
  const tree = { kind: 'family' as const, members: ['a', 'b', 'c'] };
  const rels = [{ from: 'a', to: 'b', type: 'parent' as const }, { from: 'a', to: 'c', type: 'parent' as const, spoiler: true }];
  it('se ocultan con spoilers apagados, salvo el personaje desde el que se entró', () => {
    expect(visibleMembers(tree, rels, false)).toEqual(['a', 'b']);
    expect(visibleMembers(tree, rels, false, 'c')).toEqual(['a', 'b', 'c']);
    expect(visibleMembers(tree, rels, true)).toEqual(['a', 'b', 'c']);
  });
});
