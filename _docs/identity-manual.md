# Manual de identidad — «Archivo vivo»

## 1. Concepto

**Archivo vivo** es el sistema visual del Portafolio Digital de Arquitectura del
Computador de Carlos Villarreal. La idea une dos gestos: el registro ordenado
de un archivo académico (fichas, números, fechas, sellos) y la condición
abierta de una bitácora que se actualiza con cada actividad.

La promesa visual es la de un **cuaderno de laboratorio**: papel, tinta,
diagramas y anotaciones, con una jerarquía editorial que no sacrifica claridad.
La dirección se distancia de las estéticas oscuras con neón de los ejemplos
revisados y de las plantillas de portafolio genéricas.

**Frase de marca:** «Evidencia de cómo aprendo».

## 2. Personalidad

- Riguroso: fechas, fuentes y evidencia.
- Claro: jerarquía y contraste antes que decoración.
- Curioso: el error y el proceso tienen lugar en la ficha.
- Humano: primera persona, tono de estudiante en formación.

Evitar el tono de venta personal: «experto», «apasionado», «revolucionario»,
«único». El valor se demuestra con trabajo, no con adjetivos.

## 3. Logotipo

- **Wordmark:** «Carlos Villarreal» en Newsreader, acompañado de la línea
  «Portafolio Digital» en JetBrains Mono. Es la marca principal.
- **Isotipo:** monograma «CV» dentro de una ficha con una pestaña terracota. Se
  usa en el favicon y en espacios reducidos.
- **Sello:** marco rectangular con «UNETI», «Arquitectura del Computador» y el
  período. Se usa en el pie y en cubiertas. No simula aprobación oficial.
- **Área de respeto:** el alto de la letra que acompaña al logotipo.
- **Tamaños mínimos:** 120 px de ancho para el wordmark y 16 px para el
  isotipo.
- **No hacer:** deformar, rotar, aplicar sombras, contornos, degradados o
  colocar el logotipo sobre fotografías con poco contraste. No usar el escudo
  oficial de la universidad sin autorización.

## 4. Paleta

| Token | Hex | Uso |
|---|---|---|
| Tinta | `#0B1F33` | Texto principal, titulares, botón primario |
| Papel | `#F7F4EC` | Fondo general |
| Hueso | `#FFFDF8` | Tarjetas y bandas claras |
| Petróleo | `#0F766E` | Enlaces, foco, datos, énfasis funcional |
| Terracota | `#A84B25` | Acento editorial: numeración, sellos, etiquetas |
| Niebla | `#52606B` | Texto secundario y metadatos |
| Línea | `#D8D1C4` | Bordes de 1 px y divisores |
| Noche | `#07131F` | Fondo de portada, cabeceras y pie |
| Marfil | `#F2EEE4` | Texto sobre Noche |
| Petróleo claro | `#5EEAD4` | Enlaces y foco sobre Noche |
| Terracota claro | `#F4A987` | Detalles sobre Noche |
| Semánticos | `#1E7A46` / `#A15C07` / `#B42318` | Éxito / alerta / error, con texto o icono |

**Proporción:** 70 % Papel/Hueso, 20 % Tinta/Noche y 10 % acentos. El terracota
no supera el 5 % de la superficie visible.

**Contraste comprobado:** Tinta sobre Papel 15,2:1; Petróleo sobre Papel 5,0:1;
Terracota sobre Papel 5,2:1; Niebla sobre Papel 5,9:1. Sobre Noche: Marfil
16,2:1; Petróleo claro 12,7:1; Terracota claro 9,7:1.

**Reglas:** sin degradados, brillos ni sombras fuertes. Los acentos claros solo
se usan sobre fondos oscuros. Los semánticos no se usan como decoración. El
color nunca es la única señal de estado.

## 5. Tipografía

| Nivel | Fuente | Escritorio | Móvil | Uso |
|---|---|---|---|---|
| Display | Newsreader 500 | 64–96 px | 40–48 px | Nombre y portada |
| H1 | Newsreader 500 | 48 px | 34 px | Título de página |
| H2 | Newsreader 500 | 36 px | 28 px | Secciones |
| H3 | Inter 600 | 22 px | 20 px | Subsecciones |
| Cuerpo | Inter 400 | 16–17 px | 16 px | Texto |
| Lead | Inter 400 | 18 px | 17 px | Introducción |
| Etiqueta | JetBrains Mono 500 | 12 px | 12 px | Antetítulos y códigos |
| Metadatos | JetBrains Mono 400 | 13 px | 13 px | Fechas, fichas, tablas |

**Criterios**

- Tres familias: Newsreader para títulos, Inter para texto e interfaz, JetBrains
  Mono para metadatos.
- Lectura entre 65 y 75 caracteres; ancho de columna de 680 a 720 px.
- Interlineado de 1,5 a 1,6 en cuerpo; de 1,1 a 1,2 en titulares.
- Alineación a la izquierda; sin justificar.
- Comillas latinas, tildes y signos de apertura correctos.
- Las fuentes se autoalojan en formato variable optimizado.
- La jerarquía se construye con tamaño, peso y espacio, no con colores alternos.

## 6. Retícula y forma

- Retícula de 12 columnas, máximo 1180 px, canal de 24 px.
- Márgenes laterales fluidos de 20 a 48 px.
- Ancho de lectura de 720 px.
- Escala de espacio: 4, 8, 12, 16, 24, 32, 48, 64, 96 y 128 px.
- Radios: 4 px para etiquetas, 8 px para botones, 12 px para tarjetas.
- Bordes de 1 px en Línea. La separación se logra con espacio y superficies;
  las sombras son excepcionales.

## 7. Elementos gráficos

- **Retícula de cuaderno:** trama tenue en portada y estados vacíos; nunca
  debajo de texto largo.
- **Ficha:** tarjeta con borde de 1 px y superficie Hueso.
- **Pestaña:** etiqueta superior con código de actividad.
- **Sello:** registro institucional y de período, en una sola tinta.
- **Anotaciones:** reglas y etiquetas pequeñas en Terracota.
- **Cubiertas:** fondo Noche, retícula, número de ficha en Newsreader y sello.
- **Fotografía del autor:** retrato profesional con recorte 4:5 y sin filtros
  que oculten el rostro. La imagen actual es la versión profesional
  proporcionada por el autor, con un grano editorial muy sutil; se conserva la
  del perfil público de GitHub como respaldo.
- **Ilustración de portada:** diagrama editorial de CPU, memoria, entrada/salida
  y buses, dibujado con la paleta. No se usan imágenes de stock de «hackers».
- **Iconografía:** Lucide y marcas monocromáticas de redes sociales.

## 8. Componentes

Cabecera y navegación; menú móvil; botones primario, claro, contorno y fantasma;
enlaces de acción; ficha de trabajo; cubierta de ficha; etiquetas; línea de
formación; tarjetas de curso; tarjetas de proyecto; grupos de competencias;
bloque de reflexión; índice de contenidos; migas de pan; paginación entre
fichas; sello; pie de página; estado vacío; 404.

Estados: normal, hover, foco visible, activo y deshabilitado. El foco usa un
contorno de 2 px en Petróleo con desplazamiento; sobre fondos oscuros, Petróleo
claro. Los objetivos táctiles miden al menos 44 px.

## 9. Voz y tono

- Español de Venezuela, primera persona, presente y frases cortas.
- Fórmula de cada ficha: qué hice, por qué, cómo y qué aprendí.
- Se citan fuentes, fechas y retos concretos.
- Evitar: «apasionado», «experto», «único», «revolucionario», mayúsculas
  sostenidas, signos de exclamación.
- Las reflexiones son personales. No se copian de otros portafolios ni se
  fabrican.
- Si el trabajo usa inteligencia artificial, se declara según las normas de la
  asignatura.

## 10. Accesibilidad

WCAG 2.2 AA: contraste, jerarquía de encabezados, enlace para saltar al
contenido, navegación por teclado, foco visible, textos alternativos, tablas
con encabezados, subtítulos cuando haya video, respeto por el movimiento
reducido y ausencia de reproducción automática. El PDF no es la única versión:
la ficha HTML es la versión principal.

## 11. Aplicaciones

- **Portada:** Noche, retícula, titular Newsreader, ilustración de arquitectura
  del computador y datos de institución y unidad curricular.
- **Autor:** retrato profesional, presentación breve, línea de formación,
  cursos, proyectos y competencias con evidencia.
- **Trabajos:** fichas en cuadrícula, cubiertas Noche, numeración y fecha.
- **Ficha:** cabecera oscura, objetivo, desarrollo, evidencia, reflexión con
  borde terracota y navegación entre actividades.
- **Pie:** wordmark, lema, navegación, enlaces sociales, sello y copyright.

## 12. Prohibiciones

Sin degradados, neón, sombras pesadas, más de tres fuentes, párrafos en
mayúsculas, texto centrado largo, animaciones por todas partes, datos personales
sensibles, escudos institucionales sin permiso, capturas ilegibles o contenido
copiado de los ejemplos.
