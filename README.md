# Portafolio Digital — Arquitectura del Computador

Portafolio académico individual de **Carlos Villarreal** para la unidad
curricular **Arquitectura del Computador** de la **UNETI** (período 2026-2).

Sitio estático construido con [Astro](https://astro.build) y publicado en
GitHub Pages.

## Enlaces

- Sitio: <https://villarrealfx.github.io/>
- Repositorio: <https://github.com/villarrealfx/villarrealfx.github.io>
- Perfil profesional: <https://www.linkedin.com/in/carlos-villarreal-paredes/>

## Estado

La estructura, la portada, el sistema visual y la página del autor están
construidas. Las tres fichas de actividad están en `src/content/actividades/`
como borradores: la portada y la página «Autor» se ven completas, y el índice
de trabajos mostrará las fichas en desarrollo mientras se ejecuta `npm run dev`.
En producción, Astro excluye los borradores hasta que se cambie `draft: true`
por `draft: false`. Las fechas de las tres actividades serán la fecha de
publicación en el sitio y se fijarán en el envío final.

## Desarrollo local

Requiere Node 22.23.4 o superior.

```sh
npm install
npm run dev
```

El servidor local queda en <http://localhost:4321/>.

Otros comandos:

```sh
npm run build          # genera el sitio estático en dist/
npm run preview        # sirve la compilación local
npm run assets         # regenera favicon.ico y og-image.png
```

## Estructura

```text
src/
  assets/              imagen de autor y SVG de la imagen social
  components/          cabecera, pie, fichas, cubiertas, iconos, sello
  content/actividades/ una ficha Markdown por actividad
  data/site.ts         datos del autor, institución, proyecto y enlaces
  layouts/BaseLayout   metadatos, fuentes, cabecera, contenido y pie
  pages/               inicio, autor, índice de trabajos, ficha y 404
  styles/global.css    sistema visual «Archivo vivo»
  utils/               fechas y consulta de actividades
_docs/                 plan, requisitos, trazabilidad y manual de identidad
```

## Cómo añadir una actividad

1. Crea un archivo `src/content/actividades/<slug>.md`.
2. Completa el frontmatter: título, orden, fecha, resumen, objetivo,
   reflexión individual, herramientas, fuentes y evidencias.
3. Escribe el desarrollo en Markdown. El cuerpo debe incluir un encabezado
   `## Desarrollo`.
4. Cuando esté revisada, cambia `draft: true` por `draft: false`.
5. Ejecuta `npm run build` y publica el cambio.

El índice, la portada y el sitemap se actualizan automáticamente. No se edita
la maquetación.

## Publicación en GitHub Pages

El repositorio debe llamarse `villarrealfx.github.io` y ser público. El flujo
de GitHub Actions en `.github/workflows/deploy.yml` construye y publica el sitio
en cada envío a `main`.

Para activarlo:

1. Crea el repositorio público `villarrealfx.github.io`.
2. En **Settings → Pages**, elige **GitHub Actions** como origen.
3. Envía la rama `main`.

El sitio queda en <https://villarrealfx.github.io/>.

## Datos del autor

El bloque «Autor» parte del perfil profesional público de Carlos Villarreal
(GitHub, LinkedIn y el README de su perfil). La fotografía actual es la versión
profesional proporcionada por el autor, adaptada a 4:5; se conserva
`src/assets/author-github.jpg` como respaldo. Si se cambia la foto, actualiza
`src/assets/author.jpg` y el texto alternativo en `src/data/site.ts`.

## Pendientes de contenido

- [x] Validar el nombre, el rol y la formación actual.
- [ ] Confirmar las fechas de los cursos y certificados.
- [ ] Reemplazar las tres fichas provisionales por el contenido definitivo.
- [x] Confirmar que las tres actividades corresponden al laboratorio en curso.
- [ ] Recibir el material de las tres actividades.

## Manual de identidad

El sistema visual se documenta en [`_docs/identity-manual.md`](_docs/identity-manual.md).
Incluye concepto, logotipo, paleta, tipografías, retícula, componentes, voz y
usos incorrectos.
