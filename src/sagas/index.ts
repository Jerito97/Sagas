/**
 * Registro de sagas: cada una aporta su tema (variables CSS bajo [data-saga="<id>"]) y su escena de cabecera.
 * Para sumar una saga: crear src/sagas/<id>/ con theme.css y scene.webp (ver scripts/art/scenes.mjs), e importarlos acá.
 */
import './star-wars/theme.css';
import starWars from './star-wars/scene.webp';
import './lord-of-the-rings/theme.css';
import lotr from './lord-of-the-rings/scene.webp';
import './harry-potter/theme.css';
import hp from './harry-potter/scene.webp';

export type AmbientMode = 'stars' | 'embers' | 'candles';

export interface SagaLook {
  /** Imagen de cabecera del inicio y del selector de sagas. */
  scene: string;
  /** Partículas que flotan sobre la escena. */
  ambient: AmbientMode;
  /** Forma del retrato chico en las listas. */
  avatar: 'hex' | 'round';
}

export const sagaLooks: Record<string, SagaLook | undefined> = {
  'star-wars': { scene: starWars, ambient: 'stars', avatar: 'hex' },
  'lord-of-the-rings': { scene: lotr, ambient: 'embers', avatar: 'round' },
  'harry-potter': { scene: hp, ambient: 'candles', avatar: 'round' },
};
