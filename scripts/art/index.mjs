import { readFileSync } from 'node:fs';
import { sheet } from './style.mjs';
import { bust } from './bust.mjs';
import { lotrPeople } from './people-lotr.mjs';
import { swPeople } from './people-sw.mjs';
import { hpPeople } from './people-hp.mjs';
import { emblems, lore, loreBusts, planets, ships } from './objects.mjs';
import { works } from './works.mjs';
import { hpEmblems, hpLore, hpPlaces, hpShips, hpWorks } from './hp.mjs';

const DIR = { 'lord-of-the-rings': 'data/lord-of-the-rings/art', 'star-wars': 'data/star-wars/art', 'harry-potter': 'data/harry-potter/art' };

/** Todas las láminas: { file (sin extensión), svg }. */
export function drawings() {
  const out = [];
  const add = (saga, folder, id, body, bg) => out.push({ file: `${DIR[saga]}/${folder}/${id}`, svg: sheet(id, body, bg) });
  for (const c of lotrPeople) add('lord-of-the-rings', 'characters', c.id, c.draw ? c.draw(c) : bust(c), c.bg);
  for (const c of swPeople) add('star-wars', 'characters', c.id, c.draw ? c.draw(c) : bust(c), c.bg);
  for (const c of hpPeople) add('harry-potter', 'characters', c.id, c.draw ? c.draw(c) : bust(c), c.bg);
  for (const saga of Object.keys(DIR)) {
    if (!emblems[saga]) continue;
    for (const [id, body] of Object.entries(emblems[saga])) add(saga, 'factions', id, body);
    for (const [id, body] of Object.entries(lore[saga])) add(saga, 'glossary', id, body);
    for (const c of loreBusts[saga]) add(saga, 'glossary', c.id, bust(c));
  }
  for (const saga of Object.keys(DIR)) {
    if (saga === 'harry-potter') continue;
    const ids = JSON.parse(readFileSync(`data/${saga}/works.json`, 'utf8')).map((w) => w.id);
    for (const [id, body] of works(saga, ids)) add(saga, 'works', id, body);
  }
  for (const [id, body] of Object.entries(ships)) add('star-wars', 'ships', id, body);
  for (const [id, body] of Object.entries(planets)) add('star-wars', 'planets', id, body);
  for (const [folder, items] of Object.entries({ factions: hpEmblems, glossary: hpLore, planets: hpPlaces, ships: hpShips, works: hpWorks })) {
    for (const [id, body] of Object.entries(items)) add('harry-potter', folder, id, body);
  }
  // Criaturas que comparten dibujo con un personaje.
  const same = (list, id) => { const c = list.find((x) => x.id === id); return [c.draw(c), c.bg]; };
  add('lord-of-the-rings', 'glossary', 'ent', ...same(lotrPeople, 'treebeard'));
  add('lord-of-the-rings', 'glossary', 'dragon', ...same(lotrPeople, 'smaug'));
  add('star-wars', 'glossary', 'wookiee', ...same(swPeople, 'chewbacca'));
  add('star-wars', 'glossary', 'hutt', ...same(swPeople, 'jabba-the-hutt'));
  return out;
}
