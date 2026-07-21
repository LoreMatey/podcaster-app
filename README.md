# Podcaster App

Mini Single Page Application para explorar podcasts musicales, ver el detalle de un podcast y reproducir episodios.

## Objetivo de la prueba

Esta aplicación implementa la prueba técnica con las tres vistas requeridas:

1. Vista principal (`/`)
2. Detalle de podcast (`/podcast/:podcastId`)
3. Detalle de episodio (`/podcast/:podcastId/episode/:episodeId`)

La navegación es 100% cliente (sin recarga completa del documento) y el enrutado utiliza URLs limpias (sin hash `#`).

## Stack técnico

- React + TypeScript
- React Router (SPA con `createBrowserRouter`)
- Vite (modo development y build de producción)
- CSS Modules
- `localStorage` para caché con expiración

## Instalación

Requisitos:

- Node.js 20+ (recomendado)
- npm 10+ (recomendado)

Instalar dependencias:

```bash
npm install
```

## Ejecución

### Modo development

Sirve assets sin minificar, con hot reload:

```bash
npm run dev
```

Por defecto Vite levanta el proyecto en `http://localhost:5173`.

### Modo production

Genera assets concatenados y minimizados:

```bash
npm run build
```

Previsualizar la build de producción en local:

```bash
npm run preview
```

Alternativa para servir la carpeta `dist` con `serve` (por ejemplo, en puerto 8080):

```bash
npx serve -s dist -l 8080
```

Nota: si `serve` no está instalado, `npx` pedirá confirmación para instalarlo temporalmente (por ejemplo `serve@14.2.6`).

## Scripts disponibles

- `npm run dev`: entorno de desarrollo.
- `npm run build`: comprobación TypeScript + build de producción.
- `npm run preview`: servidor local para revisar la build.
- `npm run lint`: análisis estático con ESLint.

## Funcionalidades implementadas

### 1) Vista principal (`/`)

- Carga el top 100 de podcasts musicales desde Apple.
- Renderiza tarjetas con imagen, título y autor.
- Filtro por texto sobre título y autor.
- Filtrado reactivo mientras el usuario escribe (con debounce ligero).
- Navegación al detalle del podcast al pulsar una tarjeta.

### 2) Detalle de podcast (`/podcast/:podcastId`)

- Barra lateral con portada, título, autor y descripción.
- Sección principal con contador de episodios y tabla de capítulos.
- Tabla con título, fecha de publicación y duración.
- Navegación al detalle de episodio al pulsar el título.

### 3) Detalle de episodio (`/podcast/:podcastId/episode/:episodeId`)

- Mantiene la misma barra lateral del podcast.
- Imagen, título y autor del lateral enlazan al detalle del podcast.
- Sección principal con título del episodio, descripción y reproductor HTML5 (`audio`).
- Las descripciones con HTML se renderizan interpretadas.

### 4) Cabecera y estado de navegación

- El título de la app enlaza a la vista principal.
- Durante cambios de ruta en cliente se muestra indicador visual en cabecera.

## Caché en cliente (24 horas)

Se almacena información en `localStorage` con timestamp y expiración de 1 día:

- Listado de podcasts (clave global).
- Detalle de cada podcast (clave por `podcastId`).

Si la entrada ha expirado, se invalida y se vuelve a solicitar al servicio externo.

## Servicios externos

- Top podcasts:
  - `https://itunes.apple.com/us/rss/toppodcasts/limit=100/genre=1310/json`
- Detalle de podcast + episodios:
  - `https://itunes.apple.com/lookup?id={podcastId}&media=podcast&entity=podcastEpisode&limit=20`

Para obtener la descripción completa del feed RSS y evitar limitaciones CORS se usa un proxy HTTP.

## Restricciones y decisiones

- No se usa hash routing (`#`), se usa enrutado con History API (`createBrowserRouter`).
- SPA sin recarga completa de documento en navegación interna.
- Se permite cualquier librería JS/CSS (sin AngularJS ni Ember).
- No se implementa UX específica de errores: los fallos se reportan en consola.

## Estructura principal

- `src/components`: componentes de UI reutilizables.
- `src/context`: contextos con su provider.
- `src/hooks`: hooks de uso global en la aplicación.
- `src/layouts`: layout compartido para detalle de podcast/episodio.
- `src/services`: llamadas a APIs externas.
- `src/storage`: Gestión de caché en almacenamiento local.
- `src/utils`: utilidades (formateo de fechas, tiempos, etc.).
- `src/views`: vistas de cada ruta.

## Notas

- La aplicación está orientada a revisión en Chrome de escritorio, según la especificación de la prueba.
- En modo development se muestra un control de demo en la UI (botón) para activar un delay simulado en la navegación entre rutas.
- Este delay permite comprobar visualmente, de forma consistente, el requisito del indicador de estado de navegación en la esquina superior derecha durante las transiciones.
- Se ha sustituido el proxy propuesto para la prueba (`api.allorigins.win`) por `corsproxy.io`, ya que el primero producía timeouts frecuentes e impedía obtener resultados para mostrar en la aplicación.
