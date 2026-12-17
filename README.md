# Sagas

Guía personal (PWA, instalable en iPhone) de mis sagas favoritas. Arranca con **Star Wars**; Harry Potter y El Señor de los Anillos se suman reusando todo.

- Sin cuentas ni backend: el progreso se guarda en el dispositivo (localStorage) y se puede exportar/importar desde **Progress**.
- Funciona offline una vez abierta.
- Todo el arte es propio (CSS/SVG). Sin logos, pósters ni tipografías oficiales.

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
    orders.json            órdenes de "Por dónde empezar"
src/
  app/        shell, ruteo (hash), contexto de saga, tab bar
  core/       esquemas (Zod), calendario, carga de datos, órdenes, progreso
  components/ piezas de UI reusables
  sections/   pantallas (Inicio, Obras, Ficha, Por dónde empezar, Progreso)
  sagas/      tema (variables CSS) y arte SVG de cada saga
  i18n/       todos los textos de la interfaz (en)
scripts/validate.ts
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

`calendar` define cómo se muestran los años: `bby-aby` (Star Wars), `gregorian` (Harry Potter) y `ages` (Edades de la Tierra Media, a definir). `workTypes` define qué tipos se aceptan y el orden de los filtros.

## Sumar una saga nueva

1. Entrada en `data/sagas.json` (con `enabled: false` mientras se arma).
2. Carpeta `data/<id>/` con sus JSON.
3. `src/sagas/<id>/theme.css`: variables bajo `[data-saga='<id>']` (copiá las de Star Wars como base).
4. `src/sagas/<id>/Hero.tsx` (arte de cabecera), registrado en `src/sagas/index.ts`.
5. Si hace falta, un calendario nuevo en `src/core/calendar`.

Próximos archivos (fases siguientes): `characters.json`, `relations.json`, `trees.json`, `timeline.json`, `factions.json`, `planets.json`, `ships.json`, `glossary.json`, `quiz.json`. Su esquema se documenta acá cuando entren.
