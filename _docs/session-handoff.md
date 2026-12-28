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

## Pendientes

1. Validar nombre completo, formación y datos institucionales.
2. Las tres actividades ya tienen contenido y reflexión; queda la publicación
   final y el reemplazo de la fotografía de la laptop.
3. Crear y activar el repositorio `villarrealfx.github.io`.
4. Publicar y verificar la URL.
5. Completar el contenido de cada ficha y cambiar `draft` a `false`.
6. Revisar accesibilidad y rendimiento finales.
7. Reemplazar el marcador de la fotografía de la laptop cuando se reciba la
   fotografía real.

## Comandos

- `npm run dev`: previsualización local.
- `npm run build`: compilación.
- `npm run assets`: regenerar favicon e imagen social.

## Nota sobre contenido

Las tres fichas están como borradores. En producción se excluyen hasta que se
cambie `draft: true` por `draft: false`. Las reflexiones y el desarrollo deben
ser redactados por el autor; no se fabrican experiencias.
