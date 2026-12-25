# Materiales v2.0: animaciones y guías visuales

**24 de diciembre de 2026 | Primera tanda, borrador para revisión**

Responde a la observación del experto: los materiales tenían pocos ejemplos gráficos. Cada tema suma dos piezas. Las siete piezas de la v1.0 no cambian, para no mover lo que ya se está revisando.

| Clave | Pieza | Qué trae |
|---|---|---|
| `AN` | Animación | Va dentro de las Concept notes (fase Explain), después de la idea central y antes de la regla, para usarla mientras se enseña. De 3 a 4 pasos, cada uno con una pregunta para el alumno. Se detiene sola al terminar cada paso. 11 de las 21 tienen un control para cambiar un dato y ver qué pasa. Sus notas para el maestro, en español, están en la guía del maestro. Al imprimir no sale: las Concept notes quedan igual que en la v1.0 |
| `VG` | Guía visual | Una hoja para imprimir: tres momentos de la animación, una confusión común en imágenes, un ejercicio sobre un dibujo y un espacio para dibujar |

**Avance:** 21 temas. Química `CHEM-00` y `CHEM-01` (10); física `PHYS-00` y `PHYS-01` (11).

**Para verlos:** abre [`chem-v2.0.html`](../chem-v2.0.html) o [`phys-v2.0.html`](../phys-v2.0.html) con doble clic. Los temas con piezas nuevas tienen los botones `AN` y `VG` en color arcilla.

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

## Cómo agregar un tema

1. Escribe `V2.add('CHEM-02.01', { … })` en `v2.0/CHEM-02.js`. El formato está al inicio de [`motor.js`](motor.js). Los mejores modelos para copiar son `CHEM-00.05` (con control) y `PHYS-01.04` (con gráficas).
2. Agrega el `<script>` de la unidad nueva en `chem-v2.0.html` o `phys-v2.0.html`, después de `motor.js` y antes de `kit.js`. Actualiza ahí el aviso de las unidades incluidas.
3. Revisa. En PowerShell, desde `materiales/`: `.\chem-v1.0\servir.ps1 -Root $PWD -Port 8766`. Abre `http://127.0.0.1:8766/chem-v2.0.html` y, en la consola del navegador:

| Orden | Para qué |
|---|---|
| `await import('/v2.0/revisar.js'); await revisarV2('CHEM-02')` | Textos cortados, encimados o chicos en todos los cuadros, guías que se pasan de la página y contenido que se sale de su hoja. Debe dar `fallas: []` |
| `cuadros(['CHEM-02.01'])` | Ver la animación completa en un mosaico. Recarga la página para volver |

**Reglas de dibujo:** lienzo de 640 × 300 y texto de 21 o más. El color nunca es la única pista. Nada se mueve hasta que alguien pulsa *Play*. La confusión común siempre va a la izquierda con ✗ y la idea correcta a la derecha con ✓.

**Correcciones de teoría:** se hacen en los archivos de la v1.0 (`chem-v1.0/unidades/`, `phys-v1.0/unidades/`), que la v2.0 lee directamente. Quedan para la v3.0, cuando termine la revisión del contenido.
