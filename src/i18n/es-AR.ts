import type { Continuity, Verdict, WorkType } from '../core/schema';

/** Todos los textos fijos de la interfaz. */
export const t = {
  appName: 'Sagas',
  appTagline: 'Mis sagas, ordenadas',
  soon: 'Próximamente',
  back: 'Volver',
  tabs: { home: 'Inicio', works: 'Obras', start: 'Empezar', progress: 'Progreso' },
  home: {
    whereToStart: '¿Por dónde empezar?',
    whereToStartSub: 'Elegí tu forma de recorrer la saga',
    yourProgress: 'Tu progreso',
    seenOrRead: 'Obras vistas o leídas',
    whatsNext: '¿Qué sigue?',
    allDone: '¡Terminaste este orden!',
    pickOrder: 'Elegí un orden para ver qué sigue',
    of: 'de',
  },
  works: {
    title: 'Obras',
    all: 'Todas',
    allEras: 'Todas las eras',
    allContinuities: 'Toda continuidad',
    empty: 'No hay obras con esos filtros.',
    count: (n: number) => (n === 1 ? '1 obra' : `${n} obras`),
    inUniverse: 'En el universo',
    release: 'Estreno',
    releaseRange: 'Emisión',
    seasons: 'Temporadas',
    season: (n: number) => `Temporada ${n}`,
    noFixedPlace: 'Sin lugar fijo en la cronología',
    related: 'Relacionadas',
    spoilers: 'Resumen con spoilers',
    showSpoilers: 'Mostrar spoilers',
    hideSpoilers: 'Ocultar spoilers',
    authorNote: 'Nota del autor',
    needsReview: 'Dato a revisar',
    markSeen: 'Marcar como vista',
    markRead: 'Marcar como leída',
    markPlayed: 'Marcar como jugada',
    seen: 'Vista',
    read: 'Leída',
    played: 'Jugada',
    entryPoint: 'Punta de entrada',
    fringe: 'Al margen',
    episode: (n: number) => `Episodio ${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'][n - 1] ?? n}`,
    notFound: 'No encontramos esa obra.',
  },
  start: {
    title: 'Por dónde empezar',
    canon: 'Canon',
    legends: 'Legends',
    legendsIntro:
      'Legends es el universo expandido anterior a 2014: ya no es canon, pero tiene historias muy queridas. Está organizado por eras; las marcadas como punta de entrada son buenos lugares para arrancar.',
    choose: 'Usar este orden para "¿Qué sigue?"',
    chosen: 'Es tu orden actual',
    items: (n: number, seen: number) => `${seen} de ${n} vistas`,
    noEntries: 'Todavía no hay obras cargadas en esta era.',
  },
  progress: {
    title: 'Progreso',
    byType: 'Por tipo',
    byContinuity: 'Por continuidad',
    backup: 'Copia de seguridad',
    backupText:
      'El progreso se guarda solo en este dispositivo. Exportalo para tener un respaldo o pasarlo a otro teléfono.',
    export: 'Exportar progreso',
    import: 'Importar progreso',
    imported: 'Progreso importado.',
    importError: 'Ese archivo no es un progreso válido.',
    reset: 'Borrar progreso de esta saga',
    resetConfirm: '¿Seguro? Se borra todo lo marcado en esta saga.',
  },
  typePlural: {
    film: 'Películas',
    series: 'Series',
    animated: 'Animadas',
    book: 'Libros',
    comic: 'Cómics',
    game: 'Juegos',
    special: 'Especiales',
  } satisfies Record<WorkType, string>,
  typeSingular: {
    film: 'Película',
    series: 'Serie',
    animated: 'Serie animada',
    book: 'Libro',
    comic: 'Cómic',
    game: 'Juego',
    special: 'Especial',
  } satisfies Record<WorkType, string>,
  continuity: { canon: 'Canon', legends: 'Legends', 'non-canon': 'No canon' } satisfies Record<Continuity, string>,
  verdict: {
    essential: 'Esencial',
    recommended: 'Recomendado',
    optional: 'Opcional',
    skippable: 'Salteable',
  } satisfies Record<Verdict, string>,
};

const MONTHS = ['ene.', 'feb.', 'mar.', 'abr.', 'may.', 'jun.', 'jul.', 'ago.', 'sep.', 'oct.', 'nov.', 'dic.'];

/** "1977-05-25" → "25 may. 1977"; acepta fechas parciales. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!m) return String(y);
  if (!d) return `${MONTHS[m - 1]} ${y}`;
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
