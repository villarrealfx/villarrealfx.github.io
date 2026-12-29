# Session handoff

## Resumen ejecutivo

El proyecto es un portafolio académico individual de Arquitectura del
Computador para la UNETI, con tres actividades de laboratorio. Se construyó la
base en Astro, el sistema visual «Archivo vivo», la portada, la página del
autor, el índice de trabajos, la ficha dinámica, el pie global, la imagen
social, el favicon y el flujo de despliegue a GitHub Pages.

## Decisiones

- D-001: alcance de una asignatura y tres actividades.
- D-002: entrega el 15 de enero de 2027.
- D-003: identidad «Archivo vivo».
- D-004: GitHub Pages como plataforma.
- D-005: trabajo individual; sin cédula en la web.
- D-006: el nombre visible del producto es «Portafolio Digital —
  Arquitectura del Computador».
- D-007: la portada usa una ilustración técnica propia.
- D-008: la página del autor parte del perfil público de Carlos Villarreal.
- D-009: el repositorio será `villarrealfx.github.io`.
- D-010: se incorpora la formación técnica anterior y una fotografía
  profesional nueva, adaptada a 4:5 con grano editorial sutil.
- D-011: la formación técnica anterior se cursó en el IUTET, estado Trujillo.
- D-012: las fechas de las tres actividades serán la fecha de publicación en el
  sitio; se fijarán en el push final.
- D-013: primera publicación el 29 de diciembre de 2026; las fichas pasan a
  `draft: false` con esa fecha de publicación.

## Pendientes

1. Confirmar fechas de cursos y certificados (opcional).
2. Ejecutar Lighthouse sobre la URL publicada y ajustar si hace falta.
3. Cada cambio futuro se publica con un push a `main`; Actions despliega solo.

## Publicación

- La versión 1.0.0 está publicada en <https://villarrealfx.github.io/> desde el
  29 de diciembre de 2026. El flujo «Deploy to GitHub Pages» terminó en verde.
- Documento de entrega:
  `entrega/Resumen_Portafolio_Digital_Arquitectura_del_Computador.pdf`
  (resumen en APA 7 de la versión 1.0.0).

## Comandos

- `npm run dev`: previsualización local.
- `npm run build`: compilación.
- `npm run assets`: regenerar favicon e imagen social.
- `node entrega/render-pdf.mjs`: regenerar el PDF de entrega.

## Nota sobre contenido

Las tres fichas están publicadas con fecha del 29 de diciembre de 2026 y son
visibles en producción. Las reflexiones y el desarrollo son del autor; no se
fabrican experiencias.
