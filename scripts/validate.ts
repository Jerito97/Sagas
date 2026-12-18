/**
 * Valida todos los archivos de /data.
 *   npm run validate
 * Revisa el esquema de cada archivo, ids duplicados, referencias rotas y
 * coherencia de años. Sale con código 1 si hay errores.
 */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SagasFile, sagaFileSchemas, type SagaFileName } from '../src/core/schema';
import type { z } from 'zod';
import { eraForYear } from '../src/core/eras';

export interface Report {
  errors: string[];
  warnings: string[];
  review: { file: string; id: string; note?: string }[];
}

type AnyEntity = { id: string; [k: string]: unknown };

function readJson(path: string, report: Report): unknown {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (e) {
    report.errors.push(`${path}: no es JSON válido (${(e as Error).message})`);
    return undefined;
  }
}

function formatIssues(file: string, data: unknown, issues: z.core.$ZodIssue[]): string[] {
  return issues.map((i) => {
    const [idx, ...rest] = i.path;
    const entity = typeof idx === 'number' && Array.isArray(data) ? (data[idx] as AnyEntity | undefined) : undefined;
    const where = entity?.id ? `"${entity.id}"` : idx !== undefined ? `entrada ${String(idx)}` : '';
    const field = rest.length ? ` → ${rest.join('.')}` : '';
    return `${file} ${where}${field}: ${i.message}`;
  });
}

export function validateData(dataDir: string): Report {
  const report: Report = { errors: [], warnings: [], review: [] };
  const sagasPath = join(dataDir, 'sagas.json');
  const sagasRaw = readJson(sagasPath, report);
  const sagas = SagasFile.safeParse(sagasRaw);
  if (!sagas.success) {
    report.errors.push(...formatIssues('sagas.json', sagasRaw, sagas.error.issues));
    return report;
  }

  for (const saga of sagas.data) {
    const dir = join(dataDir, saga.id);
    if (!existsSync(dir)) {
      if (saga.enabled) report.errors.push(`sagas.json: la saga "${saga.id}" está habilitada pero no existe data/${saga.id}/`);
      continue;
    }
    const known = Object.keys(sagaFileSchemas);
    for (const f of readdirSync(dir)) {
      if (f.endsWith('.json') && !known.includes(f)) report.warnings.push(`${saga.id}/${f}: archivo no reconocido (se ignora)`);
    }

    const parsed: Partial<Record<SagaFileName, AnyEntity[]>> = {};
    const ids = new Map<string, string>(); // id → archivo
    for (const name of known as SagaFileName[]) {
      const path = join(dir, name);
      const label = `${saga.id}/${name}`;
      if (!existsSync(path)) continue;
      const raw = readJson(path, report);
      if (raw === undefined) continue;
      const res = sagaFileSchemas[name].safeParse(raw);
      if (!res.success) {
        report.errors.push(...formatIssues(label, raw, res.error.issues));
        continue;
      }
      const list = res.data as AnyEntity[];
      parsed[name] = list;
      for (const e of list) {
        if (!e.id) continue; // relations.json no tiene ids
        const prev = ids.get(e.id);
        if (prev) report.errors.push(`${label}: el id "${e.id}" ya existe en ${prev} (los ids son únicos en toda la saga)`);
        else ids.set(e.id, name);
        if (e.needsReview) report.review.push({ file: label, id: e.id, note: e.reviewNote as string | undefined });
        for (const s of (e.seasons as AnyEntity[] | undefined) ?? []) {
          if (s.needsReview) report.review.push({ file: label, id: `${e.id} T${s.n}`, note: s.reviewNote as string | undefined });
        }
      }
    }

    const works = (parsed['works.json'] ?? []) as unknown as z.infer<(typeof sagaFileSchemas)['works.json']>;
    const eras = (parsed['eras.json'] ?? []) as unknown as z.infer<(typeof sagaFileSchemas)['eras.json']>;
    const orders = (parsed['orders.json'] ?? []) as unknown as z.infer<(typeof sagaFileSchemas)['orders.json']>;
    const eraIds = new Map(eras.map((e) => [e.id, e]));
    const workIds = new Set(works.map((w) => w.id));
    const ref = (label: string, id: string, field: string) => {
      if (!ids.has(id)) report.errors.push(`${label}: ${field} apunta a "${id}", que no existe`);
    };

    for (const w of works) {
      const label = `${saga.id}/works.json "${w.id}"`;
      if (!saga.workTypes.includes(w.type)) report.errors.push(`${label}: el tipo "${w.type}" no está en workTypes de la saga`);
      if (w.era !== null) {
        const era = eraIds.get(w.era);
        if (!era) report.errors.push(`${label}: era apunta a "${w.era}", que no está en eras.json`);
        else if (era.continuity !== w.continuity && w.continuity !== 'non-canon')
          report.errors.push(`${label}: es ${w.continuity} pero su era "${w.era}" es ${era.continuity}`);
        else if (w.inUniverseStart !== null && (w.inUniverseStart > era.end || (w.inUniverseEnd ?? 0) < era.start))
          report.warnings.push(`${label}: sus años no caen dentro de la era "${w.era}" (${era.start}..${era.end})`);
      }
      for (const r of w.related ?? []) ref(label, r, 'related');
      if (w.related?.includes(w.id)) report.warnings.push(`${label}: se tiene a sí misma en related`);
      for (const s of w.seasons ?? []) {
        if (s.releaseDate < w.releaseDate) report.errors.push(`${label}: la temporada ${s.n} sale antes que la obra`);
        if (w.releaseEnd && s.releaseDate > w.releaseEnd) report.errors.push(`${label}: la temporada ${s.n} sale después de releaseEnd`);
        if (s.inUniverseStart !== undefined && s.inUniverseEnd !== undefined && s.inUniverseStart > s.inUniverseEnd)
          report.errors.push(`${label}: temporada ${s.n} tiene inUniverseStart > inUniverseEnd`);
      }
      const ns = (w.seasons ?? []).map((s) => s.n);
      if (new Set(ns).size !== ns.length) report.errors.push(`${label}: hay temporadas con el mismo número`);
    }

    const characters = (parsed['characters.json'] ?? []) as unknown as z.infer<(typeof sagaFileSchemas)['characters.json']>;
    const relations = (parsed['relations.json'] ?? []) as unknown as z.infer<(typeof sagaFileSchemas)['relations.json']>;
    const trees = (parsed['trees.json'] ?? []) as unknown as z.infer<(typeof sagaFileSchemas)['trees.json']>;
    const charIds = new Set(characters.map((c) => c.id));

    for (const c of characters) {
      const label = `${saga.id}/characters.json "${c.id}"`;
      for (const w of c.appearsIn) if (!workIds.has(w)) report.errors.push(`${label}: appearsIn apunta a "${w}", que no está en works.json`);
      if (new Set(c.appearsIn).size !== c.appearsIn.length) report.warnings.push(`${label}: appearsIn tiene obras repetidas`);
    }

    const seenRel = new Set<string>();
    relations.forEach((r, i) => {
      const label = `${saga.id}/relations.json #${i + 1} (${r.from} → ${r.to})`;
      if (!charIds.has(r.from)) report.errors.push(`${label}: from "${r.from}" no está en characters.json`);
      if (!charIds.has(r.to)) report.errors.push(`${label}: to "${r.to}" no está en characters.json`);
      const key = r.type === 'partner' ? [r.type, ...[r.from, r.to].sort()].join('|') : [r.type, r.from, r.to].join('|');
      if (seenRel.has(key)) report.errors.push(`${label}: relación duplicada`);
      seenRel.add(key);
      if (r.needsReview) report.review.push({ file: `${saga.id}/relations.json`, id: `${r.from} → ${r.to}`, note: r.reviewNote });
    });
    for (const type of ['parent', 'master'] as const) {
      const cycle = findCycle(relations.filter((r) => r.type === type).map((r) => [r.from, r.to]));
      if (cycle) report.errors.push(`${saga.id}/relations.json: ciclo en relaciones "${type}": ${cycle.join(' → ')}`);
    }

    for (const tr of trees) {
      const label = `${saga.id}/trees.json "${tr.id}"`;
      for (const m of tr.members) if (!charIds.has(m)) report.errors.push(`${label}: el miembro "${m}" no está en characters.json`);
      if (new Set(tr.members).size !== tr.members.length) report.errors.push(`${label}: hay miembros repetidos`);
    }

    const timeline = (parsed['timeline.json'] ?? []) as unknown as z.infer<(typeof sagaFileSchemas)['timeline.json']>;
    for (const ev of timeline) {
      const label = `${saga.id}/timeline.json "${ev.id}"`;
      for (const w of ev.works ?? []) if (!workIds.has(w)) report.errors.push(`${label}: works apunta a "${w}", que no está en works.json`);
      for (const c of ev.characters ?? []) if (!charIds.has(c)) report.errors.push(`${label}: characters apunta a "${c}", que no está en characters.json`);
      if (ev.era) {
        const era = eraIds.get(ev.era);
        if (!era) report.errors.push(`${label}: era apunta a "${ev.era}", que no está en eras.json`);
        else if (ev.year < era.start || ev.year > era.end) report.warnings.push(`${label}: el año ${ev.year} cae fuera de la era "${ev.era}"`);
      } else if (!eraForYear(ev.year, ev.continuity, eras)) {
        report.warnings.push(`${label}: ninguna era de ${ev.continuity} contiene el año ${ev.year}; se mostrará sin era`);
      }
    }

    const quiz = (parsed['quiz.json'] ?? []) as unknown as z.infer<(typeof sagaFileSchemas)['quiz.json']>;
    for (const q of quiz) {
      for (const r of q.related ?? []) ref(`${saga.id}/quiz.json "${q.id}"`, r, 'related');
    }
    const perLevel = ['easy', 'medium', 'hard'].map((d) => quiz.filter((q) => q.difficulty === d && !q.spoiler).length);
    if (quiz.length && perLevel.some((n) => n < 10))
      report.warnings.push(`${saga.id}/quiz.json: conviene tener al menos 10 preguntas sin spoilers por dificultad (hay ${perLevel.join(' / ')})`);

    // Enciclopedia: facciones, planetas, naves y glosario.
    const inFile = (file: SagaFileName) => new Set(((parsed[file] ?? []) as AnyEntity[]).map((e) => e.id as string));
    const planetIds = inFile('planets.json');
    const factionIds = inFile('factions.json');
    const must = (label: string, id: string, field: string, set: Set<string>, file: string) => {
      if (!set.has(id)) report.errors.push(`${label}: ${field} apunta a "${id}", que no está en ${file}`);
    };
    for (const c of characters) {
      const label = `${saga.id}/characters.json "${c.id}"`;
      if (c.homeworld && parsed['planets.json']) must(label, c.homeworld, 'homeworld', planetIds, 'planets.json');
      if (parsed['factions.json']) for (const a of c.affiliations ?? []) must(label, a, 'affiliations', factionIds, 'factions.json');
    }
    for (const file of ['planets.json', 'factions.json', 'ships.json', 'glossary.json'] as const) {
      for (const e of (parsed[file] ?? []) as AnyEntity[]) {
        const label = `${saga.id}/${file} "${e.id}"`;
        for (const w of (e.appearsIn as string[] | undefined) ?? []) must(label, w, 'appearsIn', workIds, 'works.json');
        for (const r of (e.related as string[] | undefined) ?? []) ref(label, r, 'related');
        if ((e.related as string[] | undefined)?.includes(e.id as string)) report.warnings.push(`${label}: se tiene a sí misma en related`);
        for (const c of (e.leaders as string[] | undefined) ?? []) must(label, c, 'leaders', charIds, 'characters.json');
        for (const c of (e.owners as string[] | undefined) ?? []) must(label, c, 'owners', charIds, 'characters.json');
        for (const f of (e.factions as string[] | undefined) ?? []) must(label, f, 'factions', factionIds, 'factions.json');
      }
    }

    for (const o of orders) {
      if (o.kind === 'curated') for (const id of o.items) if (!workIds.has(id)) report.errors.push(`${saga.id}/orders.json "${o.id}": la obra "${id}" no existe`);
      if (o.kind === 'computed') for (const t of o.filter?.types ?? []) if (!saga.workTypes.includes(t)) report.errors.push(`${saga.id}/orders.json "${o.id}": tipo "${t}" no habilitado en la saga`);
    }
  }
  return report;
}

/** Devuelve un ciclo (lista de ids) si el grafo dirigido tiene alguno. */
function findCycle(edges: [string, string][]): string[] | null {
  const adj = new Map<string, string[]>();
  for (const [a, b] of edges) adj.set(a, [...(adj.get(a) ?? []), b]);
  const state = new Map<string, 1 | 2>();
  const stack: string[] = [];
  const visit = (n: string): string[] | null => {
    if (state.get(n) === 2) return null;
    if (state.get(n) === 1) return [...stack.slice(stack.indexOf(n)), n];
    state.set(n, 1);
    stack.push(n);
    for (const m of adj.get(n) ?? []) {
      const c = visit(m);
      if (c) return c;
    }
    stack.pop();
    state.set(n, 2);
    return null;
  };
  for (const n of adj.keys()) {
    const c = visit(n);
    if (c) return c;
  }
  return null;
}

// Ejecución por consola
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'data');
  const r = validateData(root);
  for (const w of r.warnings) console.warn(`⚠  ${w}`);
  for (const e of r.errors) console.error(`✗  ${e}`);
  if (r.review.length) {
    console.log(`\n${r.review.length} entradas marcadas con needsReview:`);
    for (const x of r.review) console.log(`   · ${x.file} ${x.id}${x.note ? ` — ${x.note}` : ''}`);
  }
  if (r.errors.length) {
    console.error(`\n✗ ${r.errors.length} errores. Corregilos antes de publicar.`);
    process.exit(1);
  }
  console.log(`\n✓ Datos válidos${r.warnings.length ? ` (${r.warnings.length} avisos)` : ''}.`);
}
