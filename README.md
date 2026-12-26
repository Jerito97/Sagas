# Sagas

Guía personal (PWA, instalable en iPhone) de mis sagas favoritas. Incluye **Star Wars**, **El Señor de los Anillos** y **Harry Potter**, sobre la misma base.

- Sin cuentas ni backend: el progreso se guarda en el dispositivo (localStorage) y se puede exportar/importar desde **Progress**.
- Funciona offline una vez abierta.
- Todo el arte es propio (CSS/SVG/shaders). Sin logos, pósters ni tipografías oficiales: las que se usan son libres (OFL).

## Uso rápido

```bash
npm install
npm run dev        # servidor local
npm run validate   # valida /data
npm test           # tests
npm run build      # valida + compila a dist/
```

**Publicar:** cada push a `main` valida, compila y publica en GitHub Pages (`.github/workflows/deploy.yml`).
Una sola vez: en GitHub → *Settings → Pages → Build and deployment → Source* elegir **GitHub Actions**.

**Instalar en iPhone:** abrir la URL en Safari → Compartir → *Agregar a inicio*.

## Estructura

```
data/
  sagas.json               registro de sagas
  star-wars/
    works.json             obras
    eras.json              eras (Canon y Legends)
    orders.json            órdenes de "Where to start"
    characters.json        personajes
    relations.json         familia y maestro/aprendiz
    trees.json             árboles a dibujar
    timeline.json          sucesos de la línea de tiempo
    quiz.json              preguntas del quiz
src/
  app/        shell, ruteo (hash), contexto de saga, tab bar
  core/       esquemas (Zod), calendario, carga de datos, órdenes, progreso
  components/ piezas de UI reusables
  sections/   pantallas (Inicio, Obras, Ficha, Por dónde empezar, Progreso)
  sagas/      tema (variables CSS) y arte SVG de cada saga
  i18n/       todos los textos de la interfaz (en)
scripts/
  validate.ts        control de los datos
  missing-prompts.ts prompts de las imágenes que faltan
  art/               ilustrador propio (SVG → WebP)
```

---

# Cómo cargar datos a mano

1. Editás el JSON correspondiente en `data/<saga>/`.
2. Corrés `npm run validate`. Si hay errores, te dice archivo, id y campo.
3. Hacés commit. El deploy vuelve a validar: si algo está mal, no se publica.

## Reglas generales

- **`id`**: slug en minúsculas con guiones (`a-new-hope`, `luke-skywalker`). **Único en toda la saga**, no solo en su archivo, así cualquier referencia es solo el id.
- **Años en el universo**: siempre número. En Star Wars, **negativo = BBY**, **positivo = ABY**, y `0` es el año de la batalla de Yavin (se muestra "0 BBY"). Se aceptan decimales (`6.5`).
- **Fechas reales**: `"AAAA-MM-DD"`. Si no sabés el día, `"AAAA-MM"` o `"AAAA"`. Convención: estreno original en EE.UU. (cine o Disney+).
- **Idioma**: toda la app está en inglés: títulos y nombres originales, y resúmenes, notas y descripciones escritos de cero en inglés.
- **Valores fijos** (`type`, `continuity`, `verdict`…): en inglés, tal cual la tabla. La app los traduce.

### Campos opcionales que tiene cualquier entidad

| Campo | Para qué |
|---|---|
| `needsReview` | `true` si el dato es dudoso. Se ve un ⚠ ("Needs review") en la app y el validador lo lista. |
| `reviewNote` | Por qué está en duda, o cualquier aclaración (se muestra en la ficha, en inglés). |
| `authorNote` | **Tu** recomendación: `{ "verdict": "...", "text": "..." }` (uno de los dos o ambos). |

`verdict` puede ser `essential`, `recommended`, `optional` o `skippable` (se ven como Essential, Recommended, Optional, Skippable). Se muestra como badge en la tarjeta; `text` aparece como "Author’s note" en la ficha.

## `works.json`: obras

```jsonc
{
  "id": "andor",                    // obligatorio
  "title": "Andor",                 // obligatorio
  "type": "series",                 // film | series | animated | book | comic | game | special
  "continuity": "canon",            // canon | legends | non-canon
  "era": "reign-of-the-empire",     // id de eras.json, o null
  "episode": 4,                     // opcional: número de episodio de la saga principal
  "inUniverseStart": -5,            // número, o null si no tiene lugar fijo (antologías)
  "inUniverseEnd": -1,              // ídem; null solo si start también es null
  "chronoOrder": 1,                 // opcional: desempata obras del mismo año (menor = antes)
  "releaseDate": "2022-09-21",      // obligatorio
  "releaseEnd": "2025-05-13",       // opcional: fin de emisión (series)
  "seasons": [                      // opcional
    { "n": 1, "releaseDate": "2022-09-21", "inUniverseStart": -5, "inUniverseEnd": -5 },
    { "n": 2, "releaseDate": "2025-04-22", "inUniverseStart": -4, "inUniverseEnd": -1, "title": "…", "needsReview": true }
  ],
  "creators": ["…"],                // opcional
  "summary": "Spoiler-free…",       // obligatorio
  "spoilerSummary": "…",            // opcional: se ve detrás de "Show spoilers"
  "essential": true,                // obligatorio: alimenta "Lo mínimo indispensable"
  "fringe": true,                   // opcional: obra al margen (infantil, cortos, no canon). Solo entra en "Completist".
  "entryPoint": true,               // opcional (Legends): buen punto para arrancar esa era
  "related": ["rogue-one"],         // opcional: ids de otras entradas
  "needsReview": false, "reviewNote": "…", "authorNote": { "verdict": "essential", "text": "…" }
}
```

## `eras.json`: eras

```json
{ "id": "age-of-rebellion", "name": "Age of Rebellion", "continuity": "canon",
  "start": 0, "end": 4, "description": "…" }
```

Las obras de Legends tienen que usar eras de Legends (prefijo `legends-`), y las de Canon, eras de Canon.

## `orders.json`: órdenes de "Where to start"

Hay dos tipos:

```jsonc
// Calculado: se arma solo a partir de works.json
{ "id": "chronological", "name": "Chronological order", "description": "…", "icon": "calendar",
  "kind": "computed", "sortBy": "inUniverse",          // inUniverse | release
  "filter": { "continuity": ["canon"], "types": ["film"], "essentialOnly": false, "includeFringe": false } }

// Curado: lista a mano, en el orden que quieras
{ "id": "my-marathon", "name": "My marathon", "icon": "star",
  "kind": "curated", "items": ["a-new-hope", "the-empire-strikes-back", "andor"] }
```

`icon` puede ser `calendar`, `clapper`, `star`, `trophy` o `book`. Hoy "The bare essentials" sale de las obras con `essential: true`; si preferís armarlo vos a mano, cambialo a `curated`.

## `sagas.json`: registro de sagas

```json
{ "id": "star-wars", "name": "Star Wars", "tagline": "…", "enabled": true,
  "calendar": "bby-aby", "workTypes": ["film", "series", "animated", "book", "comic", "game"] }
```

`cover` (opcional) es el id de la obra cuya ilustración se usa de portada en el selector de sagas. `calendar` define cómo se muestran los años: `bby-aby` (Star Wars), `gregorian` (Harry Potter) y `ages` (Edades de la Tierra Media). `workTypes` define qué tipos se aceptan y el orden de los filtros.

## `characters.json`: personajes

```jsonc
{
  "id": "anakin-skywalker",                 // obligatorio
  "name": "Anakin Skywalker",               // obligatorio
  "aliases": ["Ani"],                       // opcional: siempre visibles
  "spoilerAliases": ["Darth Vader"],        // opcional: solo con "Spoilers on"
  "species": "Human",
  "homeworld": "tatooine",                  // id de planets.json
  "affiliations": ["jedi-order"],           // ids de factions.json
  "role": "Jedi Knight",
  "forceSensitive": true,                   // opcional: anillo en el avatar y filtro "Force users"
  "born": -41, "died": 4,                   // opcionales, mismo formato de años que las obras
  "continuity": "canon",                    // canon | legends | non-canon | both
  "summary": "Spoiler-free…",               // obligatorio
  "spoilerSummary": "…",                    // opcional: solo con "Spoilers on"
  "appearsIn": ["the-phantom-menace"],      // obligatorio (puede ser []): ids de works.json
  "needsReview": false, "reviewNote": "…", "authorNote": { "text": "…" }
}
```

"Appears in" de cada obra (la lista de personajes en su ficha) se arma sola a partir de `appearsIn`.

## `relations.json`: familia y maestros

Cada entrada es una relación entre dos personajes (no llevan `id`):

```jsonc
{ "from": "anakin-skywalker", "to": "luke-skywalker", "type": "parent", "spoiler": true }
{ "from": "owen-lars", "to": "luke-skywalker", "type": "parent", "adoptive": true, "note": "Raised him on Tatooine as his uncle." }
{ "from": "han-solo", "to": "leia-organa", "type": "partner" }
{ "from": "obi-wan-kenobi", "to": "anakin-skywalker", "type": "master" }
```

- `type`: `parent` (from es padre o madre de to), `partner` (pareja: da igual el orden) o `master` (from entrenó a to).
- Hermanos se deducen (comparten un padre); no hace falta cargarlos.
- `adoptive: true`: crianza o adopción; se dibuja con línea punteada.
- `spoiler: true`: la relación es una revelación de la trama. Se oculta hasta que el usuario activa "Spoilers on" (el árbol avisa cuántas conexiones hay ocultas).
- El validador rechaza duplicados, personajes inexistentes y ciclos (alguien que sea su propio ancestro o maestro).

## `trees.json`: árboles

```json
{ "id": "skywalker-family", "name": "Skywalker · Solo · Organa", "kind": "family",
  "description": "…", "members": ["shmi-skywalker", "anakin-skywalker", "…"] }
```

- `kind`: `family` (usa `parent` y `partner`) o `lineage` (usa `master`).
- `members`: quiénes entran. El dibujo (generaciones, parejas, posiciones) se calcula solo: para sumar a alguien al árbol, agregalo a `members` y cargá sus relaciones.
- Ojo con los ids: son únicos en toda la saga, así que un árbol no puede llamarse igual que un personaje (por eso `palpatine-family`), ni una obra igual que un personaje (por eso la serie es `obi-wan-kenobi-series`).

## `timeline.json`: línea de tiempo

```jsonc
{
  "id": "battle-of-yavin",          // obligatorio, único en la saga
  "year": 0,                        // obligatorio, mismo formato de años que las obras
  "yearEnd": 0,                     // opcional: si dura varios años
  "order": 3,                       // opcional: desempata sucesos del mismo año (menor = antes)
  "title": "Battle of Yavin",
  "description": "…",               // en inglés, escrita de cero
  "continuity": "canon",
  "era": "age-of-rebellion",        // opcional: si falta, se deduce por el año
  "importance": "major",            // major (aparece en "Key moments") | minor
  "spoiler": false,                 // true: se ve como "Plot event hidden" sin "Spoilers on"
  "works": ["a-new-hope"],          // opcional: ids de obras
  "characters": ["luke-skywalker"], // opcional: ids de personajes
  "needsReview": false, "reviewNote": "…"
}
```

- Cada suceso aparece también en las fichas de sus obras y personajes ("Key events").
- Ojo con los spoilers indirectos: un suceso visible no debería etiquetar a un personaje cuya presencia revela un giro (por ejemplo, Anakin en un suceso donde aparece Vader). Hay un test que lo controla para Anakin.
- "Events + works" mezcla en la línea las obras según su `inUniverseStart`.

## `quiz.json`: preguntas del quiz

```jsonc
{
  "id": "q-han-ship",                  // único en toda la saga (por eso el prefijo q-)
  "difficulty": "easy",                // easy | medium | hard
  "question": "What is the name of Han Solo's ship?",
  "options": ["Millennium Falcon", "Ghost", "Razor Crest", "Slave I"],  // 2 a 6
  "answer": 0,                         // índice (desde 0) de la correcta; la app mezcla el orden
  "explanation": "…",                  // opcional: se muestra después de responder
  "continuity": "canon",
  "spoiler": false,                    // true: solo entra con "Spoilers on"
  "related": ["han-solo", "solo"]      // opcional: botones a fichas de obras o personajes
}
```

- Cada partida son 10 preguntas al azar del nivel elegido (o de todos, en "Mixed").
- El récord por nivel se guarda en el dispositivo; el mejor aparece en el inicio.
- El validador avisa si un nivel tiene menos de 10 preguntas sin spoilers.

## Enciclopedia: `planets.json`, `factions.json`, `ships.json`, `glossary.json`

Se ven en *Home → Encyclopedia* (`#/<saga>/explore`). Las cuatro comparten estos campos:

```jsonc
{
  "id": "tatooine",
  "name": "Tatooine",
  "continuity": "canon",                   // canon | legends | non-canon | both
  "summary": "…",                          // escrito de cero, en inglés
  "spoilerSummary": "…",                   // opcional: solo con "Spoilers on"
  "spoiler": true,                         // opcional: TODA la entrada es una revelación (se oculta)
  "appearsIn": ["a-new-hope"],             // opcional: ids de works.json
  "related": ["hutt-clan", "jawa"]         // opcional: cualquier id de la saga
  // + needsReview / reviewNote / authorNote
}
```

Campos propios de cada archivo:

| Archivo | Campos | Valores |
|---|---|---|
| `planets.json` | `region`, `terrain` | `region`: Deep Core, Core Worlds, Colonies, Inner Rim, Expansion Region, Mid Rim, Outer Rim, Wild Space, Unknown Regions. `terrain`: texto corto ("Desert", "Ice"); también elige el color del planeta dibujado. |
| `factions.json` | `kind`, `founded`, `dissolved`, `leaders` | `kind`: government, military, order, criminal, clan, other. Años en el calendario de la saga. `leaders`: ids de personajes. |
| `ships.json` | `kind`, `model`, `manufacturer`, `owners`, `factions` | `kind`: starfighter, freighter, capital, station, transport, other. `owners`: ids de personajes; `factions`: ids de facciones. |
| `glossary.json` | `category` | force, technology, culture, politics, military, species, other. |

El validador revisa que `homeworld` y `affiliations` de los personajes, y `leaders`, `owners`, `factions`, `appearsIn` y `related` de estas entradas apunten a cosas que existen. Ojo: los ids son únicos en **toda** la saga; si choca con otro (por ejemplo la serie `resistance` y la facción), usá otro id (`the-resistance`).

La ficha de cada entrada arma sola las listas inversas: quiénes nacieron en un planeta, qué personajes pertenecen a una facción, qué naves usa y dónde se la menciona.

## Textos propios de cada saga (`labels` en `sagas.json`)

Por defecto la app usa los nombres de Star Wars ("Planets", "Force users"…). Cada saga puede reemplazarlos:

```jsonc
"labels": {
  "forceUsers": "Wizards & Ring-wielders",   // filtro de personajes y leyenda de árboles
  "homeworld": "Home",
  "placeGlyph": "map",                       // lugares con ícono de mapa en vez de planeta
  "kinds": { "planets": "Places", "factions": "Peoples & realms", "glossary": "Lore & artifacts" },
  "singular": { "planets": "Place" },
  "shipKinds": { "starfighter": "Brooms" },  // Harry Potter
  "factionKinds": { "government": "Realms" },
  "categories": { "force": "Powers", "technology": "Artifacts" }
}
```

En El Señor de los Anillos `planets.json` guarda **lugares** y `region` es texto libre (las regiones se muestran en el orden en que aparecen en el archivo).

### Calendario de las Edades (`"calendar": "ages"`)

Un solo número encadena las Edades: Tercera Edad = el año tal cual (T.A. 3019 → `3019`); Segunda Edad = año − 3441 (S.A. 3441 → `0`, S.A. 1 → `-3440`); Primera Edad = año − 4031 (F.A. 590 → `-3441`); Cuarta Edad = año + 3021 (Fo.A. 1 → `3022`); `-4031` o menos = Años de los Árboles.

## Imágenes propias (opcional)

Si dejás un archivo en `data/<saga>/art/<carpeta>/<id>.svg` (también sirve `.webp` o `.png`), la app lo usa en lugar de la ilustración incluida.

| Carpeta | Dónde se ve |
|---|---|
| `characters/` | retratos, avatares y ficha del personaje |
| `planets/`, `ships/`, `factions/`, `glossary/` | ícono en listas y fichas de la enciclopedia |
| `works/` | ilustración cuadrada de la obra |

Ej: `data/star-wars/art/characters/yoda.svg`. Una versión `<id>--spoiler.*` solo se muestra con "Spoilers on" (ej: `anakin-skywalker--spoiler.webp` con la imagen de Vader). Si además existe `<id>--full.*` (o `<id>--spoiler--full.*`), la ficha muestra esa imagen entera arriba; la de `<id>.*` queda como miniatura recortada en las listas. Usá formato cuadrado (viewBox `0 0 96 96`) y arte propio: nada de fotos, pósters ni logos oficiales.

Los prompts para generarlas están en `docs/prompts-imagenes.md` (Star Wars), `docs/prompts-imagenes-lotr.md` y `docs/prompts-imagenes-hp.md`. `npm run prompts:faltantes` escribe `docs/prompts-faltantes-<saga>.md` con solo los que todavía no tienen imagen.

### Ilustraciones incluidas (`--drawn`)

Todo lo que todavía no tiene imagen tuya muestra una ilustración propia, `<id>--drawn.webp` (miniatura) y `<id>--drawn--full.webp` (ficha). Son un respaldo: apenas existe `<id>.webp`, esa gana sola y no hace falta borrar nada. `npm run prompts:faltantes` las sigue contando como faltantes.

Se dibujan por código en `scripts/art/`: `bust.mjs` arma los retratos a partir de rasgos (`people-*.mjs`), `motifs.mjs` y `objects.mjs` tienen objetos, emblemas, naves y mundos, y `works.mjs` las escenas y tapas. Harry Potter tiene todo lo suyo en `people-hp.mjs` y `hp.mjs`. Para regenerarlas (necesita Playwright):

```bash
node scripts/art/render.mjs                 # todas
node scripts/art/render.mjs 'characters/yoda'  # solo las que coinciden
```

Una entidad nueva sin dibujo muestra un ícono hasta que tenga imagen (las obras de tipo libro de Star Wars reciben una tapa automática).

## Favoritos, puntaje y notas

El corazón de cada ficha guarda un favorito; en las obras se puede poner de 1 a 5 estrellas y una nota privada. Todo queda en el dispositivo y viaja en el respaldo de *Progress → Export*. Los respaldos viejos siguen sirviendo.

## Buscador

No necesita datos propios: indexa obras, personajes, sucesos, eras, árboles, planetas, facciones, naves y glosario. Tolera errores de tipeo y acentos. Sin spoilers no indexa `spoilerAliases`, `spoilerSummary` ni sucesos o entradas con `spoiler: true`.

## Sumar una saga nueva

1. Entrada en `data/sagas.json` (con `enabled: false` mientras se arma).
2. Carpeta `data/<id>/` con sus JSON.
3. `src/sagas/<id>/theme.css`: variables bajo `[data-saga='<id>']` (copiá las de Star Wars como base).
4. `src/sagas/<id>/scene.webp` (imagen de cabecera), registrada en `src/sagas/index.ts` junto con sus partículas (`stars`, `embers` o `candles`). Las tres actuales se calculan con shaders propios: `PLAYWRIGHT=<ruta> node scripts/art/scenes.mjs [saga]`.
5. Si hace falta, un calendario nuevo en `src/core/calendar`.

