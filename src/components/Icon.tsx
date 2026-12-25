/** Íconos propios, trazos simples en SVG. */
const paths: Record<string, string> = {
  home: 'M3 11.5 12 4l9 7.5M5.5 9.5V20h5v-5.5h3V20h5V9.5',
  works: 'M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z',
  start: 'M5 19 19 5M9 5h10v10M5 12v7h7',
  progress: 'M12 3a9 9 0 1 0 9 9M12 3v9l6.5-6.2',
  back: 'M15 5l-7 7 7 7',
  sagas: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  chevron: 'M9 5l7 7-7 7',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5M8 14h2M12 14h2M16 14h0M8 17h2M12 17h2',
  clapper: 'M4 9h16v11H4zM4 9l2-5 14 0-2 5M9 4l-2 5M14 4l-2 5',
  star: 'M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.8z',
  trophy: 'M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v3M8 21h8l-1-4H9z',
  book: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11',
  film: 'M4 5h16v14H4zM8 5v14M16 5v14M4 9h4M4 15h4M16 9h4M16 15h4',
  series: 'M3 6h18v11H3zM8 21h8M12 17v4',
  animated: 'M12 3l2 5h5l-4 3.5 1.5 5.5L12 14l-4.5 3 1.5-5.5L5 8h5z',
  comic: 'M4 4h16v12H9l-5 4z',
  game: 'M6 9h12a4 4 0 0 1 0 8l-2-2H8l-2 2a4 4 0 0 1 0-8zM8 11v4M6 13h4M16 12h0M18 14h0',
  special: 'M12 3v18M3 12h18M6 6l12 12M18 6 6 18',
  download: 'M12 4v11M7 10l5 5 5-5M5 20h14',
  upload: 'M12 20V9M7 14l5-5 5 5M5 4h14',
  trash: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7.5M18 14a6 6 0 0 1 4 7',
  tree: 'M12 3v5M6 13V9h12v4M12 8v5M4 13h4v4H4zM10 13h4v4h-4zM16 13h4v4h-4zM6 17v2M18 17v2',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3.5 2',
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5 20 20',
  planet: 'M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM3 15.5c-1.6 1.9-1.6 3 .2 3.3 2.6.4 8.4-1.3 13.5-4.3 5-3 7.6-6.3 5.6-7.2-.7-.3-1.8-.2-3.2.2',
  shield: 'M12 3l8 3v6c0 4.5-3.4 7.8-8 9-4.6-1.2-8-4.5-8-9V6zM12 8v8M8.5 11h7',
  ship: 'M12 3l3 7 6 3-6 1.5L12 21l-3-6.5L3 13l6-3zM12 10v4',
  glossary: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 7h6M9 10h4',
  map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14',
  mountain: 'M2 20l7-12 4 6 3-4 6 10zM9 8l2 3',
  ring: 'M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z',
  heart: 'M12 20.5S3.5 15.6 3.5 9.3A4.8 4.8 0 0 1 12 6.4a4.8 4.8 0 0 1 8.5 2.9c0 6.3-8.5 11.2-8.5 11.2z',
  shuffle: 'M3 7h3.5c5 0 5.5 10 10.5 10H21M18 14l3 3-3 3M3 17h3.5c1.6 0 2.7-1 3.6-2.4M13.3 9.3C14.2 8 15.3 7 17 7h4M18 4l3 3-3 3',
  close: 'M6 6l12 12M18 6 6 18',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  list: 'M4 6h16M4 12h16M4 18h16',
  alert: 'M12 4 2.5 20h19zM12 10v4M12 17h0',
};

export type IconName = keyof typeof paths;

export function Icon({ name, size = 22, class: cls }: { name: IconName | string; size?: number; class?: string }) {
  return (
    <svg
      class={`icon ${cls ?? ''}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name] ?? paths.star} />
    </svg>
  );
}
