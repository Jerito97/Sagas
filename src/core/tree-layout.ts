import type { Relation, Tree } from './schema';

export const NODE_W = 124;
export const NODE_H = 52;
const GAP_X = 22;
const GAP_Y = 64;
const S = NODE_W + GAP_X;

export interface LaidNode {
  id: string;
  x: number; // esquina superior izquierda
  y: number;
  layer: number;
}

export interface LaidEdge {
  key: string;
  d: string; // path SVG
  dashed: boolean;
  kind: 'parent' | 'partner' | 'master';
}

export interface Layout {
  nodes: LaidNode[];
  edges: LaidEdge[];
  width: number;
  height: number;
}

/**
 * Layout por capas para árboles genealógicos (padres → hijos, parejas en la misma fila)
 * y linajes (maestro → aprendiz). Las relaciones ya vienen filtradas por spoilers.
 */
export function layoutTree(tree: Tree, allRelations: Relation[]): Layout {
  const members = tree.members;
  const inTree = new Set(members);
  const rels = allRelations.filter((r) => inTree.has(r.from) && inTree.has(r.to));
  const downType = tree.kind === 'family' ? 'parent' : 'master';
  const down = rels.filter((r) => r.type === downType);
  const partners = tree.kind === 'family' ? rels.filter((r) => r.type === 'partner') : [];

  const ups = new Map<string, string[]>(members.map((m) => [m, []]));
  const downs = new Map<string, string[]>(members.map((m) => [m, []]));
  for (const r of down) {
    ups.get(r.to)!.push(r.from);
    downs.get(r.from)!.push(r.to);
  }
  const partnerOf = new Map<string, string[]>(members.map((m) => [m, []]));
  for (const r of partners) {
    partnerOf.get(r.from)!.push(r.to);
    partnerOf.get(r.to)!.push(r.from);
  }

  const layer = new Map<string, number>();
  const x = new Map<string, number>();
  let offsetX = 0;
  const comps = components(members, ups, downs, partnerOf);
  const loners = comps.filter((c) => c.length === 1).map((c) => c[0]);
  for (const comp of comps.filter((c) => c.length > 1)) {
    layoutComponent(comp, ups, downs, partnerOf, layer, x);
    const xs = comp.map((m) => x.get(m)!);
    const min = Math.min(...xs);
    for (const m of comp) x.set(m, x.get(m)! - min + offsetX);
    offsetX += Math.max(...xs) - min + S + GAP_X;
  }
  // Personajes sin relaciones visibles: en una grilla de dos columnas al final.
  loners.forEach((m, i) => {
    layer.set(m, Math.floor(i / 2));
    x.set(m, offsetX + (i % 2) * S);
  });

  const minX = Math.min(...x.values());
  const PAD = 12;
  const nodes: LaidNode[] = members.map((m) => ({
    id: m,
    layer: layer.get(m)!,
    x: x.get(m)! - minX + PAD,
    y: layer.get(m)! * (NODE_H + GAP_Y) + PAD,
  }));
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const width = Math.max(...nodes.map((n) => n.x)) + NODE_W + PAD;
  const height = Math.max(...nodes.map((n) => n.y)) + NODE_H + PAD;

  // 4) Aristas.
  const edges: LaidEdge[] = [];
  const cx = (n: LaidNode) => n.x + NODE_W / 2;
  const elbow = (x1: number, y1: number, x2: number, y2: number) => {
    const my = y2 - GAP_Y / 2;
    return `M${x1} ${y1} V${my} H${x2} V${y2}`;
  };
  for (const r of partners) {
    const a = byId.get(r.from)!;
    const b = byId.get(r.to)!;
    const [l, rr] = a.x < b.x ? [a, b] : [b, a];
    edges.push({
      key: `p-${r.from}-${r.to}`,
      kind: 'partner',
      dashed: l.layer !== rr.layer,
      d: `M${l.x + NODE_W} ${l.y + NODE_H / 2} L${rr.x} ${rr.y + NODE_H / 2}`,
    });
  }
  if (tree.kind === 'family') {
    // Agrupa los padres de cada hijo en parejas para salir del medio de la pareja.
    for (const m of members) {
      const parentRels = down.filter((r) => r.to === m);
      const used = new Set<string>();
      for (const r of parentRels) {
        if (used.has(r.from)) continue;
        used.add(r.from);
        const mate = parentRels.find((o) => !used.has(o.from) && partnerOf.get(r.from)!.includes(o.from));
        const child = byId.get(m)!;
        const p = byId.get(r.from)!;
        let sx = cx(p);
        let sy = p.y + NODE_H;
        if (mate && byId.get(mate.from)!.layer === p.layer) {
          used.add(mate.from);
          const q = byId.get(mate.from)!;
          sx = (Math.max(p.x, q.x) + Math.min(p.x, q.x) + NODE_W) / 2;
          sy = p.y + NODE_H / 2;
        }
        edges.push({ key: `c-${r.from}-${m}`, kind: 'parent', dashed: !!r.adoptive, d: elbow(sx, sy, cx(child), child.y) });
      }
    }
  } else {
    for (const r of down) {
      const a = byId.get(r.from)!;
      const b = byId.get(r.to)!;
      edges.push({ key: `m-${r.from}-${r.to}`, kind: 'master', dashed: false, d: elbow(cx(a), a.y + NODE_H, cx(b), b.y) });
    }
  }
  return { nodes, edges, width, height };
}

/** Capas, orden y posición x de un grupo conectado. Escribe en layer y x. */
function layoutComponent(
  members: string[],
  ups: Map<string, string[]>,
  downs: Map<string, string[]>,
  partnerOf: Map<string, string[]>,
  layer: Map<string, number>,
  x: Map<string, number>,
) {
  // 1) Capas: camino más largo desde las raíces; las parejas comparten capa.
  for (const m of members) layer.set(m, 0);
  for (let iter = 0; iter < members.length * 2; iter++) {
    let changed = false;
    for (const m of members) {
      let l = layer.get(m)!;
      for (const p of ups.get(m)!) l = Math.max(l, layer.get(p)! + 1);
      for (const q of partnerOf.get(m)!) l = Math.max(l, layer.get(q)!);
      if (l !== layer.get(m)) {
        layer.set(m, l);
        changed = true;
      }
    }
    // Quien no tiene padres baja hasta quedar justo arriba de sus hijos.
    for (const m of members) {
      const kids = downs.get(m)!;
      if (ups.get(m)!.length || !kids.length) continue;
      const target = Math.min(...kids.map((k) => layer.get(k)!)) - 1;
      const partnerLayers = partnerOf.get(m)!.map((q) => layer.get(q)!);
      const t = Math.max(target, ...partnerLayers);
      if (t > layer.get(m)!) {
        layer.set(m, t);
        changed = true;
      }
    }
    if (!changed) break;
  }

  const depth = Math.max(0, ...layer.values()) + 1;
  let rows: string[][] = Array.from({ length: depth }, () => []);
  for (const m of members) rows[layer.get(m)!].push(m);
  rows = rows.filter((r) => r.length);
  rows.forEach((row, i) => row.forEach((m) => layer.set(m, i)));

  // 2) Orden dentro de cada fila: baricentro, varias pasadas.
  const pos = new Map<string, number>();
  const setPos = () => rows.forEach((row) => row.forEach((m, i) => pos.set(m, i)));
  setPos();
  const bary = (m: string, nbrs: string[]) => (nbrs.length ? nbrs.reduce((s, n) => s + pos.get(n)!, 0) / nbrs.length : pos.get(m)!);
  for (let pass = 0; pass < 6; pass++) {
    const downward = pass % 2 === 0;
    const order = downward ? rows.map((_, i) => i).slice(1) : rows.map((_, i) => i).reverse().slice(1);
    for (const i of order) {
      const key = new Map(rows[i].map((m) => [m, bary(m, downward ? ups.get(m)! : downs.get(m)!)]));
      rows[i].sort((a, b) => key.get(a)! - key.get(b)!);
      rows[i] = groupPartners(rows[i], partnerOf);
      setPos();
    }
  }
  if (rows.length) rows[0] = groupPartners(rows[0], partnerOf);

  // 3) Coordenadas x: centrar cada nodo sobre sus vecinos sin solaparse.
  rows.forEach((row) => row.forEach((m, i) => x.set(m, i * S)));
  const place = (row: string[], nbrsOf: (m: string) => string[]) => {
    const desired = row.map((m) => {
      const n = nbrsOf(m);
      return n.length ? n.reduce((s, k) => s + x.get(k)!, 0) / n.length : x.get(m)!;
    });
    // Las parejas contiguas se quedan pegadas, centradas entre sus deseos.
    for (let i = 0; i + 1 < row.length; i++) {
      if (partnerOf.get(row[i])?.includes(row[i + 1])) {
        const mid = (desired[i] + desired[i + 1]) / 2;
        desired[i] = mid - S / 2;
        desired[i + 1] = mid + S / 2;
      }
    }
    const out: number[] = [];
    row.forEach((_, i) => out.push(i === 0 ? desired[0] : Math.max(desired[i], out[i - 1] + S)));
    const shift = desired.reduce((s, d, i) => s + (d - out[i]), 0) / row.length;
    row.forEach((m, i) => x.set(m, out[i] + shift));
  };
  for (let pass = 0; pass < 8; pass++) {
    for (let i = 1; i < rows.length; i++) place(rows[i], (m) => ups.get(m)!);
    for (let i = rows.length - 2; i >= 0; i--) place(rows[i], (m) => downs.get(m)!);
  }
  for (let i = 1; i < rows.length; i++) place(rows[i], (m) => ups.get(m)!);

}

/** Grupos conectados (por cualquier relación visible), en el orden de members. */
function components(
  members: string[],
  ups: Map<string, string[]>,
  downs: Map<string, string[]>,
  partnerOf: Map<string, string[]>,
): string[][] {
  const seen = new Set<string>();
  const out: string[][] = [];
  for (const m of members) {
    if (seen.has(m)) continue;
    const comp: string[] = [];
    const stack = [m];
    seen.add(m);
    while (stack.length) {
      const n = stack.pop()!;
      comp.push(n);
      for (const k of [...ups.get(n)!, ...downs.get(n)!, ...partnerOf.get(n)!]) {
        if (!seen.has(k)) {
          seen.add(k);
          stack.push(k);
        }
      }
    }
    out.push(members.filter((x) => comp.includes(x)));
  }
  // Los grupos grandes primero; los sueltos al final.
  return out.sort((a, b) => b.length - a.length);
}

/** Deja a cada pareja una al lado de la otra dentro de la fila. */
function groupPartners(row: string[], partnerOf: Map<string, string[]>): string[] {
  const inRow = new Set(row);
  const out: string[] = [];
  const done = new Set<string>();
  for (const m of row) {
    if (done.has(m)) continue;
    out.push(m);
    done.add(m);
    for (const q of partnerOf.get(m) ?? []) {
      if (inRow.has(q) && !done.has(q)) {
        out.push(q);
        done.add(q);
      }
    }
  }
  return out;
}
