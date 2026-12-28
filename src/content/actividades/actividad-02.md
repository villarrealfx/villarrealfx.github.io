---
title: "Identificación de la CPU"
order: 2
summary: "Estudio comparativo de tres equipos para identificar sus procesadores, generaciones, zócalos y características técnicas."
type: "Estudio comparativo"
tags: ["CPU", "Hardware", "Comparativa"]
draft: true
objective: "Identificar las características técnicas de los procesadores de tres equipos y relacionarlas con sus posibilidades de uso, compatibilidad y mantenimiento."
reflection:
  learned: >-
    Aprendí la importancia que tiene el CPU en un sistema computacional, que
    existen procesos para la identificación fidedigna de sus características,
    que todos los sistemas operativos tienen funciones nativas para ese fin y
    aprendí a identificar la relación entre el modelo de CPU, su generación y
    el socket que utiliza.
  challenge: >-
    El reto fue adecuar la búsqueda de información según el sistema operativo,
    adaptarme a la antigüedad tanto del sistema operativo como del CPU e
    integrar los diferentes tipos y modos de terminales más allá de la búsqueda
    exclusivamente visual.
  contribution: >-
    La integración de estas herramientas de diagnóstico y el conocimiento de
    la importancia de manejarlas de forma adecuada, junto con el uso y cuidado
    de la CPU, aportan a mi stack de habilidades técnicas un gran valor, al
    permitirme realizar de manera adecuada las actividades esenciales para el
    diagnóstico y mantenimiento en la vida real.
tools:
  - lscpu
  - dmidecode
  - /proc/cpuinfo
  - prtdiag
  - dxdiag
  - HWiNFO64
  - lm-sensors
  - htop
sources: []
evidence:
  - label: "Infografía: comparativa técnica de procesadores evaluados"
    description: "Tres equipos comparados por generación, socket, arquitectura, núcleos, frecuencia, caché, consumo y características adicionales."
    url: "/trabajos/actividad-02/infografia-comparativa-procesadores.jpg"
  - label: "Infografía: guía de diagnóstico y mantenimiento por terminal"
    description: "Comandos de auditoría y mantenimiento para Linux, Solaris 8/Unix y Windows PowerShell."
    url: "/trabajos/actividad-02/infografia-diagnostico-terminal.jpg"
  - label: "Fotografía: estación Sun Blade 150"
    description: "Vista frontal de la estación Sun Microsystems SunBlade 150."
    url: "/trabajos/actividad-02/foto-sun-blade-150.jpg"
  - label: "Fotografía: puesto de trabajo Sun Blade 150"
    description: "La estación Sun Blade 150 con sus tres monitores."
    url: "/trabajos/actividad-02/foto-sun-blade-monitores.jpg"
  - label: "Fotografía: PC de escritorio Linux (CORPOELEC)"
    description: "PC de escritorio con monitor HP y torre negra; en pantalla se muestra el Portafolio Digital."
    url: "/trabajos/actividad-02/foto-pc-escritorio-linux.jpg"
  - label: "Fotografía de la laptop Windows (pendiente)"
    description: "Espacio reservado para la fotografía real de la laptop; se incorporará cuando esté disponible."
---

## Desarrollo

### Equipos evaluados

| **Equipo** | **Marca y modelo de CPU** | **Generación** | **Socket** | **Características técnicas** |
| --- | --- | --- | --- | --- |
| **PC Escritorio Linux** (`CORPOELEC`) | **Intel Core i5-3470** | 3.ª Generación (*Ivy Bridge*, 2012, 22 nm) | **FCLGA1155** (Socket H2) | • **Arquitectura:** x86_64 (64 bits)<br>• **Núcleos / Hilos:** 4 núcleos / 4 hilos<br>• **Frecuencia:** 3.20 GHz base / 3.60 GHz turbo<br>• **Caché:** 256 KiB L1 • 1 MiB L2 • 6 MiB L3<br>• **Consumo (TDP):** 77 W<br>• **Extras:** VT-x/EPT, AVX, AES-NI, gráficos Intel HD 2500 |
| **Estación Sun Blade 150** (`Valera-u03val`) | **Sun UltraSPARC-IIe** (Rev. 3.3) | Familia UltraSPARC II (arquitectura `sun4u` / `sparcv9`, ~2002) | **Soldado en placa (BGA)** *(módulo fijo de fábrica)* | • **Arquitectura:** SPARC V9 (64 bits RISC)<br>• **Núcleos / Hilos:** 1 núcleo / 1 hilo (mononúcleo)<br>• **Frecuencia:** 650 MHz (bus de sistema a 93 MHz)<br>• **Caché:** 32 KB L1 • 512 KB L2 integrada (*E$*)<br>• **Consumo (TDP):** ~13 W<br>• **Extras:** Unidad de punto flotante (`sparcv9` FPU), controlador PC133 |
| **Laptop Windows** (`Laptop-PC`) | **Intel Core i5-4300U** | 4.ª Generación (*Haswell-ULT*, 2013, 22 nm) | **FCBGA1168** *(soldado en placa base; Windows lo reporta genéricamente como `SOCKET 0`)* | • **Arquitectura:** x86_64 (64 bits)<br>• **Núcleos / Hilos:** 2 núcleos / 4 hilos (*Hyper-Threading*)<br>• **Frecuencia:** 1.90 GHz base / 2.90 GHz turbo *(reportado a 2.50 GHz)*<br>• **Caché:** 128 KB L1 • 512 KB L2 • 3 MB L3<br>• **Consumo (TDP):** 15 W (serie U de ultra bajo consumo)<br>• **Extras:** VT-x/EPT, VT-d, AVX2, AES-NI, gráficos Intel HD 4400 |

### Recomendaciones de uso y cuidado

| **N.º** | **Recomendación** | **Importancia y desarrollo técnico** | **Resumen de cómo hacerlo (paso a paso)** |
| --- | --- | --- | --- |
| **1** | **Renovación periódica de la pasta térmica** | La pasta térmica rellena las imperfecciones microscópicas entre el encapsulado de la CPU (*IHS*) y la base del disipador. Con el tiempo y los ciclos de calor se seca o cristaliza, pierde conductividad y provoca sobrecalentamiento o estrangulamiento térmico (*thermal throttling*). | 1. Apaga y desconecta el equipo por completo.<br>2. Retira el disipador aflojando los tornillos en cruz.<br>3. Limpia los restos viejos de ambos lados con **alcohol isopropílico** (≥90 %) y un paño sin pelusa o hisopo.<br>4. Aplica una gota del tamaño de un grano de arroz en el centro del procesador.<br>5. Coloca el disipador y aprieta los tornillos en cruz de forma uniforme.<br>*(Frecuencia: cada 1 a 2 años en uso normal; cada 6-12 meses en uso intensivo).* |
| **2** | **Limpieza profunda del sistema de refrigeración y flujo de aire** | El polvo acumulado obstruye las aletas de aluminio del disipador y frena las aspas de los ventiladores. Impide evacuar el calor del procesador y obliga a los ventiladores a girar al máximo, acelerando su desgaste mecánico. | 1. Abre el chasis o la tapa inferior (en laptops).<br>2. **Sujeta las aspas del ventilador** con un dedo o palillo antes de soplar aire (evita que gire libremente y genere corriente inversa o dañe sus rodamientos).<br>3. Usa aire comprimido o un soplador electrónico en ráfagas cortas desde adentro hacia afuera.<br>4. Retira pelusas adheridas con una brocha antiestática suave.<br>*(Frecuencia: cada 3 a 6 meses según el polvo del entorno).* |
| **3** | **Monitoreo continuo de temperaturas y frecuencias** | Vigilar la temperatura permite detectar fallos de refrigeración antes de que el chip sufra degradación por electromigración o apagados de emergencia. Lo ideal en reposo es **35 °C – 50 °C** y bajo carga máxima no superar los **80 °C – 85 °C**. | • **En Linux:** instala `lm-sensors` y ejecuta `sensors` en terminal (o usa `psensor` en entorno gráfico).<br>• **En Windows:** usa herramientas ligeras como *HWiNFO64*, *Core Temp* o *Open Hardware Monitor* para ver temperaturas por núcleo y frecuencias.<br>• **En Solaris/Servidores:** revisa periódicamente con `prtdiag -v` (como se comprobó en la Sun Blade 150, que marcaba 39 °C). |
| **4** | **Protección eléctrica y estabilidad de voltaje** | Las fluctuaciones de la red eléctrica, los picos de voltaje y los cortes bruscos estresan los módulos reguladores de voltaje (*VRM*) de la placa base, que entregan energía limpia y exacta al procesador. | 1. Conecta siempre los equipos de escritorio y estaciones críticas a un **UPS (Sistema de Alimentación Ininterrumpida)** con regulación automática de voltaje (*AVR*).<br>2. Utiliza fuentes de poder certificadas (80 Plus) y verifica que sus ventiladores funcionen.<br>3. En laptops, usa únicamente el cargador original o uno con exactamente el mismo voltaje y amperaje recomendado. |
| **5** | **Gestión eficiente de energía y procesos en segundo plano** | Mantener la CPU trabajando innecesariamente al 100 % por software mal optimizado, telemetría excesiva o planes de energía mal configurados eleva el consumo eléctrico y mantiene el silicio bajo estrés térmico constante. | • **En Windows:** selecciona el plan *Equilibrado* en Opciones de Energía (permite bajar la frecuencia en reposo) y desactiva programas innecesarios en el *Administrador de tareas > Inicio*.<br>• **En Linux:** verifica qué procesos consumen más CPU con `htop` o `top` y ajusta el gobernador de frecuencia (`cpupower`) si es necesario. |
| **6** | **Manipulación segura y prevención de daños físicos/ESD** | Los procesadores tienen pines extremadamente delicados (en el chip o en el socket de la placa) y son sensibles a descargas electrostáticas (*ESD*), que pueden dañar circuitos internos de forma invisible o inmediata. | 1. Antes de tocar componentes internos, descarga tu estática tocando una superficie metálica conectada a tierra o usa una **pulsera antiestática**.<br>2. Sujeta siempre la CPU por los bordes; nunca toques los contactos dorados ni la superficie recién limpia.<br>3. Al instalarla, alinea el triángulo dorado de la esquina con la marca del socket y déjala caer por su propio peso sin hacer presión. |

### Infografías

<figure>
  <a href="/trabajos/actividad-02/infografia-comparativa-procesadores.jpg" target="_blank" rel="noopener noreferrer">
    <img src="/trabajos/actividad-02/infografia-comparativa-procesadores.jpg" alt="Infografía «Comparativa técnica de procesadores evaluados»: PC de escritorio Linux con Intel Core i5-3470, estación Sun Blade 150 con Sun UltraSPARC-IIe y laptop Windows con Intel Core i5-4300U; incluye generación, socket, arquitectura, núcleos, frecuencia, caché, consumo y características adicionales." loading="lazy" decoding="async" width="864" height="1152" />
  </a>
  <figcaption>Figura 1. Comparativa técnica de los procesadores evaluados.</figcaption>
</figure>

<figure>
  <a href="/trabajos/actividad-02/infografia-diagnostico-terminal.jpg" target="_blank" rel="noopener noreferrer">
    <img src="/trabajos/actividad-02/infografia-diagnostico-terminal.jpg" alt="Infografía «Guía de diagnóstico y mantenimiento de hardware por terminal»: comandos de auditoría y mantenimiento para Linux, Solaris 8/Unix y Windows PowerShell." loading="lazy" decoding="async" width="864" height="1152" />
  </a>
  <figcaption>Figura 2. Guía de diagnóstico y mantenimiento de hardware por terminal.</figcaption>
</figure>

### Fotografías

<figure>
  <a href="/trabajos/actividad-02/foto-sun-blade-150.jpg" target="_blank" rel="noopener noreferrer">
    <img src="/trabajos/actividad-02/foto-sun-blade-150.jpg" alt="Vista frontal de la estación Sun Blade 150, con el logotipo de Sun Microsystems y la etiqueta SunBlade 150." loading="lazy" decoding="async" width="1600" height="1205" />
  </a>
  <figcaption>Figura 3. Estación Sun Blade 150 utilizada en el laboratorio.</figcaption>
</figure>

<figure>
  <a href="/trabajos/actividad-02/foto-sun-blade-monitores.jpg" target="_blank" rel="noopener noreferrer">
    <img src="/trabajos/actividad-02/foto-sun-blade-monitores.jpg" alt="Puesto de trabajo de la estación Sun Blade 150 con tres monitores que muestran Energy Management and Information Systems." loading="lazy" decoding="async" width="1600" height="1205" />
  </a>
  <figcaption>Figura 4. Puesto de trabajo de la Sun Blade 150.</figcaption>
</figure>

<figure>
  <a href="/trabajos/actividad-02/foto-pc-escritorio-linux.jpg" target="_blank" rel="noopener noreferrer">
    <img src="/trabajos/actividad-02/foto-pc-escritorio-linux.jpg" alt="PC de escritorio Linux (CORPOELEC) con monitor HP y torre negra; en la pantalla se muestra el Portafolio Digital." loading="lazy" decoding="async" width="1600" height="1205" />
  </a>
  <figcaption>Figura 5. PC de escritorio Linux (CORPOELEC).</figcaption>
</figure>

<!-- Reservado para la fotografía real de la laptop. Sustituir este bloque cuando esté disponible. -->
<figure id="foto-laptop-pendiente">
  <div class="photo-placeholder__frame" role="img" aria-label="Fotografía de la laptop Windows pendiente de incorporar">
    <span class="photo-placeholder__label">Fotografía pendiente</span>
    <span class="photo-placeholder__title">Laptop Windows</span>
    <span class="photo-placeholder__hint">Equipo Laptop-PC · Intel Core i5-4300U. Se reemplazará por una fotografía real del equipo.</span>
  </div>
  <figcaption>Figura 6. Laptop Windows (fotografía pendiente).</figcaption>
</figure>
