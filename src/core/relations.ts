import type { Relation } from './schema';

export interface Link {
  id: string;
  rel: Relation;
}

export interface Kin {
  parents: Link[];
  children: Link[];
  partners: Link[];
  siblings: string[];
  masters: Link[];
  apprentices: Link[];
}

/** Relaciones visibles según el modo spoilers. */
export const visible = (relations: Relation[], spoilers: boolean) => relations.filter((r) => spoilers || !r.spoiler);

/** Todo lo que se sabe de un personaje, deducido de relations.json. */
export function kinOf(id: string, relations: Relation[]): Kin {
  const by = (type: Relation['type']) => relations.filter((r) => r.type === type);
  const parents = by('parent').filter((r) => r.to === id).map((rel) => ({ id: rel.from, rel }));
  const children = by('parent').filter((r) => r.from === id).map((rel) => ({ id: rel.to, rel }));
  const partners = by('partner')
    .filter((r) => r.from === id || r.to === id)
    .map((rel) => ({ id: rel.from === id ? rel.to : rel.from, rel }));
  const parentIds = new Set(parents.map((p) => p.id));
  const siblings = [
    ...new Set(by('parent').filter((r) => parentIds.has(r.from) && r.to !== id).map((r) => r.to)),
  ];
  const masters = by('master').filter((r) => r.to === id).map((rel) => ({ id: rel.from, rel }));
  const apprentices = by('master').filter((r) => r.from === id).map((rel) => ({ id: rel.to, rel }));
  return { parents, children, partners, siblings, masters, apprentices };
}

/** Cantidad de relaciones de este conjunto ocultas por spoiler. */
export function hiddenCount(relations: Relation[], members: Set<string>): number {
  return relations.filter((r) => r.spoiler && members.has(r.from) && members.has(r.to)).length;
}

/**
 * Integrantes de un árbol que se pueden mostrar: si todos los lazos que alguien tiene ahí son spoilers,
 * su sola presencia delataría el parentesco, así que se oculta (salvo `keep`, el personaje desde el que se entró).
 */
export function visibleMembers(tree: { members: string[]; kind: 'family' | 'lineage' }, relations: Relation[], spoilers: boolean, keep?: string): string[] {
  if (spoilers) return tree.members;
  const inside = new Set(tree.members);
  const links = relations.filter((r) => (r.type === 'master') === (tree.kind === 'lineage') && inside.has(r.from) && inside.has(r.to));
  const shown = tree.members.filter((id) => {
    const own = links.filter((r) => r.from === id || r.to === id);
    return id === keep || !own.length || own.some((r) => !r.spoiler);
  });
  // Si no quedaría árbol (todo es spoiler), se muestran los nombres sueltos.
  return shown.length > 1 ? shown : tree.members;
}
