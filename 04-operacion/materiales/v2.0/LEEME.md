# Materiales v2.0: animaciones y guías visuales

**24 de diciembre de 2026 | Temario completo, borrador para revisión**

Responde a la observación del experto: los materiales tenían pocos ejemplos gráficos. Cada tema suma dos piezas. Las siete piezas de la v1.0 no cambian, para no mover lo que ya se está revisando.

| Clave | Pieza | Qué trae |
|---|---|---|
| `AN` | Animación | Va dentro de las Concept notes (fase Explain), después de la idea central y antes de la regla, para usarla mientras se enseña. De 3 a 4 pasos, cada uno con una pregunta para el alumno. Se detiene sola al terminar cada paso. 95 de las 194 tienen un control para cambiar un dato y ver qué pasa. Sus notas para el maestro, en español, están en la guía del maestro. Al imprimir no sale: las Concept notes quedan igual que en la v1.0 |
| `VG` | Guía visual | Una hoja para imprimir: tres momentos de la animación, una confusión común en imágenes, un ejercicio sobre un dibujo y un espacio para dibujar |

**Avance:** los 194 temas. Química, `CHEM-00` a `CHEM-18` (100); física, `PHYS-00` a `PHYS-16` (94). Falta la revisión de un maestro de cada materia.

**Para verlos:** abre [`chem-v2.0.html`](../chem-v2.0.html) o [`phys-v2.0.html`](../phys-v2.0.html) con doble clic. Todos los temas tienen los botones `AN` y `VG` en color arcilla.

## Qué conviene revisar

1. ¿El dibujo muestra bien la idea o puede crear una idea errónea?
2. ¿Los pasos van en el orden en que lo explicarías?
3. ¿La confusión común es la que ves en tus alumnos?
4. ¿Qué tema necesita otro gráfico?

**Simplificaciones hechas a propósito y datos por confirmar:**

| Tema | Qué revisar |
|---|---|
| CHEM-00.01 | Tiempos de fusión de ejemplo: 15, 21 y 24 min |
| CHEM-00.05 | Densidades: madera 0.60, aluminio 2.70, aceite 0.92, miel 1.42, uva 1.10, moneda 8.9 g/cm³ |
| CHEM-01.02 | Cobre: 8.96 g/cm³ y 1085 °C. La masa del agua hirviendo se calcula con 1.0 g/mL |
| CHEM-01.03 | La báscula baja de 80.0 a 74.0 g: valores de ejemplo |
| CHEM-01.04 | La curva de calentamiento no está a escala de energía. Las partículas son genéricas: no se ve que el hielo es menos denso que el agua |
| PHYS-00.01 | La diferencia entre la bola y el modelo sin aire está exagerada para que se note |
| PHYS-01.05 | Reacción de 1.5 s y frenado de 7.0 m/s², como en la v1.0 |
| CHEM-02.01, 02.02, 03.01 | Núcleos y capas muy agrandados. Los rayos gamma se frenan «casi por completo» con plomo grueso |
| CHEM-03.02 | Se omite el antineutrino de la desintegración beta |
| CHEM-03.03 | Se muestra el promedio: con 64 átomos reales el resultado variaría |
| CHEM-04.02 | Hidrógeno: 656, 486 y 434 nm. Las distancias entre niveles no están a escala |
| CHEM-04.04 | El control sigue la regla general: cromo (24) y cobre (29) son excepciones |
| CHEM-05.03, 05.04 | Radios del periodo 2 (152, 112, 85, 77, 75, 73 y 72 pm) y energías de ionización de los elementos 1 a 20 |
| CHEM-08.01 | «Unas 20 veces más débil»: puente de hidrógeno contra enlace O–H, aproximado |
| CHEM-08.02, 08.04 | Ebullición: butano 0 °C, octano 126 °C. Fusión: sal 801 °C, cobre 1085 °C, diamante «> 3500 °C» |
| CHEM-08.05 | Curva de presión de vapor calculada con una fórmula aproximada |
| CHEM-10.05 | «Ca» y «CO₃» son los iones Ca²⁺ y CO₃²⁻, sin carga por falta de espacio |
| CHEM-11.06, 16.04 | Se supone que las sales se separan por completo. El ácido débil se dibuja más separado de lo real |
| CHEM-13.03 | El globo crece 4 veces de ancho (76 veces de volumen); el dibujo es aproximado |
| CHEM-15.04 | El sube y baja es una analogía: en equilibrio, los dos lados no son iguales |
| CHEM-16.01 | Colores del jugo de col morada por pH: aproximados |
| CHEM-17.04 | La herrumbre se forma en varios pasos; se muestra solo el primero |
| CHEM-18.01, 18.03 | Cera: de 20 a 40 carbonos. Polietileno: datos de la v1.0 |
| PHYS-04.04, 04.05 | Órbita baja: 7.7 km/s y unos 93 min por vuelta. Dibujos sin escala |
| PHYS-06.06 | Microondas de 1,100 W por 3 min contra foco de 10 W por 24 h: valores de ejemplo |
| PHYS-10.02 | Ejemplos de cada nivel en decibeles: aproximados |
| PHYS-11.01 | Longitudes de onda representativas de cada zona del espectro |
| PHYS-12.04 | Evaporar agua de la piel: 2.4 millones de J/kg (cerca de 35 °C) |
| PHYS-13.04 | Cable de 7,200 V: valor usual de distribución en EE. UU. |
| PHYS-14.01 | Deriva de los electrones muy acelerada en el dibujo |
| PHYS-14.08 | El GFCI corta en 1/40 de segundo; fuga de 0.01 A de ejemplo |
| PHYS-15.03 | Regla de la mano derecha: revisar el sentido de cada fuerza |
| PHYS-16.04 | El reloj de luz se dibuja a una velocidad cualquiera, no a 0.90c |

## Cómo agregar o cambiar un tema

1. Escribe `V2.add('CURSO-UU.TT', { … })` en `v2.0/CURSO-UU.js`. El formato está al inicio de [`motor.js`](motor.js) y los dibujos comunes (átomos, moléculas, vasos, gráficas, balanzas), en [`formas.js`](formas.js). Los mejores modelos para copiar son `CHEM-00.05` (con control) y `PHYS-01.04` (con gráficas).
2. Agrega el `<script>` de la unidad nueva en `chem-v2.0.html` o `phys-v2.0.html`, después de `formas.js` y antes de `kit.js`. Actualiza ahí el aviso de las unidades incluidas.
3. Revisa. En PowerShell, desde `materiales/`: `.\chem-v1.0\servir.ps1 -Root $PWD -Port 8766`. Abre `http://127.0.0.1:8766/chem-v2.0.html` y, en la consola del navegador:

| Orden | Para qué |
|---|---|
| `await import('/v2.0/revisar.js'); await revisarV2('CHEM-02')` | Textos cortados, encimados o chicos en todos los cuadros, guías que se pasan de la página y contenido que se sale de su hoja. Debe dar `fallas: []` |
| `await probar('CHEM-02')` | Pulsa *Play* y mueve los controles de cada tema. Debe dar `errores: []` |
| `cuadros(['CHEM-02.01'])` | Ver la animación completa en un mosaico. Recarga la página para volver |

**Reglas de dibujo:** lienzo de 640 × 300 y texto de 21 o más. El color nunca es la única pista. Nada se mueve hasta que alguien pulsa *Play*. La confusión común siempre va a la izquierda con ✗ y la idea correcta a la derecha con ✓.

**Correcciones de teoría:** se hacen en los archivos de la v1.0 (`chem-v1.0/unidades/`, `phys-v1.0/unidades/`), que la v2.0 lee directamente. Quedan para la v3.0, cuando termine la revisión del contenido.
