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
construidas. Las Actividades 1, 2 y 3 están publicadas con fecha del 29 de
diciembre de 2026: contenido, evidencias y reflexión. El sitio se despliega en
GitHub Pages con el flujo `.github/workflows/deploy.yml`.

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
CHANGELOG.md           resumen legible de cambios
entrega/               documento de entrega en PDF y su fuente HTML
_docs/                 plan, requisitos, trazabilidad y manual de identidad
```

## Cómo añadir una actividad

1. Crea un archivo `src/content/actividades/<slug>.md` con un nombre único.
2. Copia la estructura siguiente y completa los campos obligatorios:
   `title`, `order`, `summary`, `objective` y `reflection`.
3. Escribe el desarrollo dentro de `## Desarrollo`. Puedes usar tablas,
   encabezados y listas.
4. Guarda las imágenes en `public/trabajos/<slug>/` y referéncialas desde el
   Markdown con `/trabajos/<slug>/imagen.jpg`.
5. Mantén `draft: true` mientras el contenido no esté revisado. Al publicarlo,
   cambia a `draft: false`.
6. Ejecuta `npm run build`, revisa la ficha en local y publica el cambio.

```markdown
---
title: "Nombre de la actividad"
order: 4
summary: "Resumen breve para la tarjeta."
type: "Actividad de laboratorio"
tags: ["Laboratorio"]
draft: true
objective: "Qué buscaba la actividad."
reflection:
  learned: "Qué aprendí."
  challenge: "Qué reto superé."
  contribution: "Aporte a mi formación."
tools: []
sources: []
evidence: []
---

## Desarrollo

Contenido de la actividad.
```

Campos opcionales: `date` (se fija al publicar), `updated`, `session`, `cover`,
`tools`, `sources`, `evidence` y `download`. El índice, la portada, la ruta
individual y el sitemap se generan automáticamente. La portada muestra las tres
fichas más recientes. No se edita la maquetación.

Si una actividad todavía no está lista, déjala con `draft: true`: no aparecerá en
producción.

## Publicación en GitHub Pages

El repositorio debe llamarse `villarrealfx.github.io` y ser público. El flujo
de GitHub Actions en `.github/workflows/deploy.yml` construye y publica el sitio
en cada envío a `main`.

### Primera publicación

1. Crea en GitHub el repositorio público `villarrealfx.github.io`, vacío (sin
   README ni `.gitignore`).
2. En **Settings → Pages → Build and deployment**, elige **GitHub Actions**
   como origen.
3. Desde el proyecto, envía la rama `main`:

   ```sh
   git push -u origin main
   ```

4. Abre **Actions** y espera a que termine el flujo «Deploy to GitHub Pages».
5. Verifica <https://villarrealfx.github.io/>.

El sitio queda en <https://villarrealfx.github.io/>.

### Cambios posteriores

No hace falta volver a crear el repositorio ni a configurar Pages. Cada cambio
sigue siempre el mismo ciclo:

```sh
npm run dev                 # revisar en local
npm run build               # comprobar que compila
git add .
git commit -m "feat(actividad-04): agrega la nueva ficha"
git push
```

El envío a `main` dispara automáticamente la compilación y el despliegue. El
resultado queda registrado en la pestaña **Actions** del repositorio.

## Cómo cambiar la fotografía o un texto

- **Fotografía:** reemplaza `src/assets/author.jpg` por una imagen 4:5. Ajusta
  el texto alternativo en `src/data/site.ts` si cambia la descripción. Astro
  optimiza la imagen al compilar.
- **Texto de una actividad:** edita el Markdown correspondiente en
  `src/content/actividades/`.
- **Perfil, formación, cursos, proyectos o competencias:** edita los arreglos en
  `src/data/site.ts`. Los párrafos fijos del perfil están en `src/pages/autor.astro`.
- **Textos de portada o contacto:** están en `src/pages/index.astro`,
  `src/pages/trabajos/index.astro` y `src/components/Footer.astro`.

Después de cualquier cambio: `npm run build`, revisa la vista local, haz un
commit y envía a `main`.

## Cómo agregar un proyecto al perfil

Agrega un objeto al arreglo `projects` de `src/data/site.ts`:

```ts
{
  title: "Nombre del proyecto",
  slug: "nombre-del-proyecto",
  description: "Qué hiciste y qué resultado obtuviste.",
  tags: ["Python", "Datos"],
  url: "https://github.com/usuario/repositorio",
}
```

La tarjeta aparece automáticamente en la página del autor, con su número de
proyecto. No hay que tocar el diseño.

## Trazabilidad

Cada cambio queda registrado en tres niveles:

1. **Git:** cada cambio es un commit con fecha, autor y diferencia. El historial
   se consulta con `git log` o en GitHub. Se recomienda un commit por cambio
   lógico y mensajes con prefijo: `feat(...)`, `fix(...)`, `docs(...)`.
2. **Registro legible:** [`CHANGELOG.md`](CHANGELOG.md) resume cada cambio para
   humanos. Añade una línea por cambio relevante.
3. **Contenido:** cada actividad puede llevar `updated`; el pie del sitio muestra
   automáticamente la fecha más reciente entre el sitio y las actividades
   publicadas. El despliegue de cada envío queda en **Actions**.

Para cambios grandes o nuevos bloques de contenido, se puede trabajar en una
rama `feature/...` y abrir un pull request antes de integrar a `main`. Para
cambios pequeños basta un commit directo.
## Datos del autor

El bloque «Autor» parte del perfil profesional público de Carlos Villarreal
(GitHub, LinkedIn y el README de su perfil). La fotografía actual es la versión
profesional proporcionada por el autor, adaptada a 4:5; se conserva
`src/assets/author-github.jpg` como respaldo. Si se cambia la foto, actualiza
`src/assets/author.jpg` y el texto alternativo en `src/data/site.ts`.

## Pendientes de contenido

- [x] Validar el nombre, el rol y la formación actual.
- [ ] Confirmar las fechas de los cursos y certificados.
- [x] Integrar la Actividad 1: ensayo, reflexión e infografía.
- [x] Integrar la Actividad 2: tablas, recomendaciones, infografías y
  fotografías.
- [x] Integrar la Actividad 3: catálogo de herramientas de hardware y software.
- [x] Confirmar que las tres actividades corresponden al laboratorio en curso.
- [x] Integrar la reflexión individual de la Actividad 3.
- [x] Incorporar la fotografía real de la laptop (Actividad 2).
- [x] Publicar el sitio el 29 de diciembre de 2026.

## Documento de entrega

El resumen de la versión 1.0.0 para el formulario de la asignatura está en
[`entrega/Resumen_Portafolio_Digital_Arquitectura_del_Computador.pdf`](entrega/Resumen_Portafolio_Digital_Arquitectura_del_Computador.pdf).
Es un documento en formato APA 7.ª edición (portada, texto a doble espacio y
referencias) con la síntesis del portafolio, las tecnologías utilizadas y el
resumen de las tres actividades. Su fuente editable es
`entrega/resumen-portafolio.html` y se regenera con
`node entrega/render-pdf.mjs` (requiere Playwright con Chromium).

## Imágenes de terceros

Las imágenes de la Actividad 3 provienen de Wikimedia Commons (licencias CC BY,
CC BY-SA, CC0 y MIT) o son capturas de los sitios oficiales del software. Cada
ficha muestra el crédito y el enlace a la fuente, y la actividad 3 incluye un
bloque de créditos con el detalle por imagen. Si se reemplaza una imagen,
mantén actualizado su crédito o elimínalo cuando ya no se use.

## Manual de identidad

El sistema visual se documenta en [`_docs/identity-manual.md`](_docs/identity-manual.md).
Incluye concepto, logotipo, paleta, tipografías, retícula, componentes, voz y
usos incorrectos.
