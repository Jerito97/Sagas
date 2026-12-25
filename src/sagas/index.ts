/**
 * Registro de sagas: cada una aporta su tema (variables CSS bajo [data-saga="<id>"]) y su arte (SVG).
 * Para sumar una saga: crear src/sagas/<id>/ con theme.css y Hero.tsx, e importarlos acá.
 */
import type { ComponentType } from 'preact';
import './star-wars/theme.css';
import { StarWarsHero } from './star-wars/Hero';
import './lord-of-the-rings/theme.css';
import { LotrHero } from './lord-of-the-rings/Hero';
import './harry-potter/theme.css';
import { HpHero } from './harry-potter/Hero';

/** Ilustración de cabecera del inicio de cada saga. */
export const sagaHeroes: Record<string, ComponentType<{ name: string; tagline?: string }>> = {
  'star-wars': StarWarsHero,
  'lord-of-the-rings': LotrHero,
  'harry-potter': HpHero,
};
