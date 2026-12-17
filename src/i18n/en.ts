import type { Continuity, Verdict, WorkType } from '../core/schema';

/** All fixed interface text. */
export const t = {
  appName: 'Sagas',
  appTagline: 'My favorite sagas, in order',
  soon: 'Coming soon',
  back: 'Back',
  tabs: { home: 'Home', works: 'Works', start: 'Start', progress: 'Progress' },
  labels: { type: 'Type', continuity: 'Continuity', era: 'Era', creators: 'Created by', sections: 'Sections' },
  home: {
    whereToStart: 'Where to start?',
    whereToStartSub: 'Pick your way through the saga',
    yourProgress: 'Your progress',
    seenOrRead: 'Works watched or read',
    whatsNext: 'Up next',
    allDone: 'You finished this order!',
    pickOrder: 'Pick an order to see what’s next',
    of: 'of',
  },
  works: {
    title: 'Works',
    all: 'All',
    allEras: 'All eras',
    allContinuities: 'All continuities',
    empty: 'No works match these filters.',
    count: (n: number) => (n === 1 ? '1 work' : `${n} works`),
    inUniverse: 'In-universe',
    release: 'Released',
    releaseRange: 'Aired',
    seasons: 'Seasons',
    season: (n: number) => `Season ${n}`,
    noFixedPlace: 'No fixed place in the timeline',
    related: 'Related',
    spoilers: 'Spoiler summary',
    showSpoilers: 'Show spoilers',
    hideSpoilers: 'Hide spoilers',
    authorNote: 'Author’s note',
    needsReview: 'Needs review',
    markSeen: 'Mark as watched',
    markRead: 'Mark as read',
    markPlayed: 'Mark as played',
    seen: 'Watched',
    read: 'Read',
    played: 'Played',
    entryPoint: 'Entry point',
    fringe: 'Side content',
    episode: (n: number) => `Episode ${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'][n - 1] ?? n}`,
    notFound: 'We couldn’t find that work.',
  },
  start: {
    title: 'Where to start',
    canon: 'Canon',
    legends: 'Legends',
    legendsIntro:
      'Legends is the pre-2014 Expanded Universe: no longer canon, but home to many beloved stories. It is organized by era; works marked as entry points are good places to begin.',
    choose: 'Use this order for “Up next”',
    chosen: 'Your current order',
    items: (n: number, seen: number) => `${seen} of ${n} done`,
    noEntries: 'No works added for this era yet.',
  },
  progress: {
    title: 'Progress',
    byType: 'By type',
    byContinuity: 'By continuity',
    backup: 'Backup',
    backupText:
      'Progress is saved only on this device. Export it to keep a backup or move it to another phone.',
    export: 'Export progress',
    import: 'Import progress',
    imported: 'Progress imported.',
    importError: 'That file is not a valid progress backup.',
    reset: 'Clear progress for this saga',
    resetConfirm: 'Are you sure? Everything you marked in this saga will be cleared.',
  },
  typePlural: {
    film: 'Films',
    series: 'Series',
    animated: 'Animated',
    book: 'Books',
    comic: 'Comics',
    game: 'Games',
    special: 'Specials',
  } satisfies Record<WorkType, string>,
  typeSingular: {
    film: 'Film',
    series: 'Series',
    animated: 'Animated series',
    book: 'Book',
    comic: 'Comic',
    game: 'Game',
    special: 'Special',
  } satisfies Record<WorkType, string>,
  continuity: { canon: 'Canon', legends: 'Legends', 'non-canon': 'Non-canon' } satisfies Record<Continuity, string>,
  verdict: {
    essential: 'Essential',
    recommended: 'Recommended',
    optional: 'Optional',
    skippable: 'Skippable',
  } satisfies Record<Verdict, string>,
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "1977-05-25" → "May 25, 1977"; accepts partial dates. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!m) return String(y);
  if (!d) return `${MONTHS[m - 1]} ${y}`;
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}
