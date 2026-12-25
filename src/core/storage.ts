import { useEffect, useState } from 'preact/hooks';

/** Progreso de una saga guardado en el dispositivo. */
export interface Progress {
  version: 1;
  /** id de obra → fecha ISO en que se marcó. */
  seen: Record<string, string>;
  /** Orden elegido para "¿Qué sigue?". */
  order: string | null;
  /** Récords del quiz por dificultad ("easy", "medium", "hard", "mixed"). */
  quiz: Record<string, QuizRecord>;
  /** Mostrar revelaciones de la trama (alias, relaciones, resúmenes con spoilers). */
  spoilers?: boolean;
  /** Favoritos de cualquier tipo: id → fecha ISO. */
  favorites?: Record<string, string>;
  /** Puntaje personal de una obra, de 1 a 5. */
  ratings?: Record<string, number>;
  /** Nota privada de una obra. */
  notes?: Record<string, string>;
}

export interface QuizRecord {
  /** Mejor partida: respuestas correctas sobre total. */
  correct: number;
  total: number;
  /** Partidas jugadas en esa dificultad. */
  played: number;
  at: string;
}

const PREFIX = 'sagas:v1:';
const empty = (): Progress => ({ version: 1, seen: {}, order: null, quiz: {} });
const listeners = new Set<() => void>();

const isMap = (x: unknown, type: string) => typeof x === 'object' && x !== null && Object.values(x).every((v) => typeof v === type);
const isMapOrMissing = (x: unknown, type: string) => x === undefined || isMap(x, type);

function isProgress(x: unknown): x is Progress {
  const p = x as Progress;
  return (
    !!p &&
    p.version === 1 &&
    typeof p.seen === 'object' &&
    p.seen !== null &&
    typeof p.quiz === 'object' &&
    p.quiz !== null &&
    isMapOrMissing(p.favorites, 'string') &&
    isMapOrMissing(p.ratings, 'number') &&
    isMapOrMissing(p.notes, 'string')
  );
}

export function readProgress(sagaId: string): Progress {
  try {
    const raw = localStorage.getItem(PREFIX + sagaId);
    const parsed = raw ? JSON.parse(raw) : null;
    return isProgress(parsed) ? { ...empty(), ...parsed } : empty();
  } catch {
    return empty();
  }
}

export function writeProgress(sagaId: string, p: Progress) {
  localStorage.setItem(PREFIX + sagaId, JSON.stringify(p));
  listeners.forEach((l) => l());
}

export function updateProgress(sagaId: string, fn: (p: Progress) => Progress) {
  writeProgress(sagaId, fn(readProgress(sagaId)));
}

export function toggleSeen(sagaId: string, workId: string) {
  updateProgress(sagaId, (p) => {
    const seen = { ...p.seen };
    if (seen[workId]) delete seen[workId];
    else seen[workId] = new Date().toISOString();
    return { ...p, seen };
  });
}

/** Copia de un mapa con la clave puesta, o sin ella si el valor está vacío. */
function withKey<T>(map: Record<string, T> | undefined, id: string, value: T | null): Record<string, T> {
  const next = { ...map };
  if (value) next[id] = value;
  else delete next[id];
  return next;
}

export function toggleFavorite(sagaId: string, id: string) {
  updateProgress(sagaId, (p) => ({ ...p, favorites: withKey(p.favorites, id, p.favorites?.[id] ? null : new Date().toISOString()) }));
}

/** Puntaje de 1 a 5; 0 lo borra. */
export function setRating(sagaId: string, workId: string, stars: number) {
  updateProgress(sagaId, (p) => ({ ...p, ratings: withKey(p.ratings, workId, Math.max(0, Math.min(5, Math.round(stars)))) }));
}

export function setNote(sagaId: string, workId: string, text: string) {
  updateProgress(sagaId, (p) => ({ ...p, notes: withKey(p.notes, workId, text.trim()) }));
}

export function setOrder(sagaId: string, orderId: string) {
  updateProgress(sagaId, (p) => ({ ...p, order: orderId }));
}

/** Guarda una partida; devuelve true si es un récord nuevo. */
export function saveQuizResult(sagaId: string, level: string, correct: number, total: number): boolean {
  let isRecord = false;
  updateProgress(sagaId, (p) => {
    const prev = p.quiz[level];
    const better = !prev || correct / total > prev.correct / prev.total || (correct / total === prev.correct / prev.total && total > prev.total);
    isRecord = better && correct > 0;
    const rec: QuizRecord = better
      ? { correct, total, played: (prev?.played ?? 0) + 1, at: new Date().toISOString() }
      : { ...prev!, played: prev!.played + 1 };
    return { ...p, quiz: { ...p.quiz, [level]: rec } };
  });
  return isRecord;
}

export function setSpoilers(sagaId: string, on: boolean) {
  updateProgress(sagaId, (p) => ({ ...p, spoilers: on }));
}

/** Hook: progreso reactivo (se actualiza al marcar algo o al cambiarlo en otra pestaña). */
export function useProgress(sagaId: string): Progress {
  const [p, setP] = useState(() => readProgress(sagaId));
  useEffect(() => {
    const update = () => setP(readProgress(sagaId));
    update();
    listeners.add(update);
    window.addEventListener('storage', update);
    return () => {
      listeners.delete(update);
      window.removeEventListener('storage', update);
    };
  }, [sagaId]);
  return p;
}

/** Archivo de respaldo con el progreso de todas las sagas. */
export function exportAll(): string {
  const out: Record<string, Progress> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)!;
    if (k.startsWith(PREFIX)) out[k.slice(PREFIX.length)] = readProgress(k.slice(PREFIX.length));
  }
  return JSON.stringify({ app: 'sagas', exportedAt: new Date().toISOString(), progress: out }, null, 2);
}

/** Importa un respaldo. Devuelve false si el archivo no es válido. */
export function importAll(text: string): boolean {
  try {
    const data = JSON.parse(text);
    if (data?.app !== 'sagas' || typeof data.progress !== 'object') return false;
    const entries = Object.entries(data.progress as Record<string, unknown>);
    if (!entries.every(([, p]) => isProgress(p))) return false;
    for (const [sagaId, p] of entries) localStorage.setItem(PREFIX + sagaId, JSON.stringify(p));
    listeners.forEach((l) => l());
    return true;
  } catch {
    return false;
  }
}

export function resetProgress(sagaId: string) {
  localStorage.removeItem(PREFIX + sagaId);
  listeners.forEach((l) => l());
}
