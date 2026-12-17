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

    for (const o of orders) {
      if (o.kind === 'curated') for (const id of o.items) if (!workIds.has(id)) report.errors.push(`${saga.id}/orders.json "${o.id}": la obra "${id}" no existe`);
      if (o.kind === 'computed') for (const t of o.filter?.types ?? []) if (!saga.workTypes.includes(t)) report.errors.push(`${saga.id}/orders.json "${o.id}": tipo "${t}" no habilitado en la saga`);
    }
  }
  return report;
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
