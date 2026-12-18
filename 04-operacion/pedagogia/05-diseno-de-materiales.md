# Forth — Punto 5. Diseño de materiales educativos

**Planeación académica y pedagógica | Versión 0.1 (preliminar) | 17 de diciembre de 2026 | Documento interno de trabajo**

Desarrolla el punto 5 del [documento maestro](../../00-contexto/documento-maestro-2026-12-07.md) («Diseño de materiales educativos — pendiente de desarrollo»). Se apoya en el pilar 6 (Science Hooks y secuencia Engage → Assess, puntos 2.8.3–2.8.6), el pilar 7 (SCIENCE Method y Student Error Log, puntos 2.9.4 y 2.9.8), el [punto 3](03-enfoque-pedagogico.md) (plantilla de sesión 3.4.1, pistas graduadas 3.4.2, UDL 3.9, retroalimentación 3.8) y el manual de marca V1.0.

**Prototipo visual:** [`04-operacion/materiales/forth-materiales-v0.1.html`](../materiales/forth-materiales-v0.1.html). Se abre en el navegador; cada hoja se imprime en tamaño carta (la diapositiva y el exit ticket, en horizontal).

**Estado.** Todo lo que sigue es **propuesta por aprobar**. El contenido científico del kit de ejemplo es real y está redondeado, pero no ha sido revisado por un maestro de química de Forth; los datos del Error Log son ilustrativos.

---

## 5.1. Qué buscamos con los materiales

Que sean **fáciles de digerir** para el alumno y **fáciles de impartir** para el maestro. De ahí salen ocho principios de diseño:

1. **Una idea por hoja.** Cada hoja tiene un solo propósito (abrir el tema, explicar, practicar, evaluar) y una idea clave visible en los primeros segundos.
2. **El mismo recorrido en todas las piezas.** La secuencia del punto 2.8.4 (Engage → Predict → Explain → Apply → Transfer → Assess) aparece como barra de seis fases en cada hoja. El alumno sabe dónde está; el maestro sabe qué sigue.
3. **El Science Hook es la columna vertebral.** El hook abre el tema con una predicción y la **cierra** al final de la sesión, cuando el alumno la comprueba. Así se cumple el punto 3.7: el hook se conecta con el objetivo y no queda como entretenimiento suelto.
4. **Apoyos que se retiran.** La práctica va de guiada a independiente (problema 1 casi resuelto, problema 2 con una pista, problema 3 sin ayuda) y usa la misma escalera de pistas del punto 3.4.2.
5. **El error es información.** Cada práctica remite al Student Error Log con los códigos E01–E10. Mensaje de marca: *Progress, not perfection.*
6. **Doble audiencia, dos idiomas.** Materiales del alumno en inglés estadounidense; planeación del maestro en español (como pide el punto 5 del documento maestro).
7. **Accesibles por diseño (UDL, punto 3.9).** Contraste suficiente, texto mínimo de 13 px en pantalla (≈10 pt impreso), vocabulario clave con definición, frases modelo para explicar y diagramas con texto alternativo.
8. **Funcionan en pantalla y en papel.** Las sesiones son en línea: la diapositiva se comparte en pantalla y las hojas pueden usarse como PDF, en la pizarra compartida o impresas.

---

## 5.2. Sistema visual

Aplica el manual de marca V1.0 y los tokens de [`02-marketing/marca/design-tokens.css`](../../02-marketing/marca/design-tokens.css).

### 5.2.1. Cada color tiene un trabajo

| Color | Rol en los materiales | Ejemplos |
|---|---|---|
| Pure White / Warm Ivory | Papel. Ivory también como fondo de ilustraciones y códigos | Fondo de hojas, fichas del banco |
| Forest Green | Estructura e ideas clave | Encabezado, barra de fases, caja «The big idea», texto de títulos |
| Soft Sage | Apoyo | Pistas, vocabulario, encabezados de tabla, columna del Programa A |
| Warm Clay | Lo que hace el alumno (acento, ≤ 5 % de la superficie) | Punto «te toca», caja de comprobación de la predicción, transferencia |
| Deep Forest | Texto de lectura prolongada | Cuerpo de las hojas |

**Contraste** (tabla 3.5 del manual): el cuerpo va en Deep Forest sobre blanco; el texto sobre terracota se escribe siempre en Deep Forest (4.65:1) y nunca en blanco o ivory en tamaño pequeño. Sage e ivory juntos son solo decorativos.

### 5.2.2. Tipografía

| Uso | Fuente | Tamaño orientativo en hoja carta |
|---|---|---|
| Pregunta del hook | Manrope 800 | 34 px (≈ 26 pt) |
| Títulos de bloque | Manrope 700 | 15 px |
| Idea clave | Manrope 600 | 16–17 px |
| Cuerpo | Inter 400 | 14 px |
| Etiquetas | Inter 600, mayúsculas | 12.5–13 px |

Sentence case y alineación izquierda, como pide el manual. Máximo tres pesos por hoja.

### 5.2.3. Componentes reutilizables

| Componente | Qué es | Recurso de marca |
|---|---|---|
| Encabezado de hoja | Logo, tipo de material, tema, campos *Name* y *Date* | Logo principal |
| Barra de seis fases | Fases cumplidas en forest, pendientes en sage claro, Assess en terracota | *Progress Steps* |
| Punto «te toca» | Cuadrado terracota antes de cada lugar donde el alumno escribe, predice o resuelve | *The Forth Dot* |
| Caja «The big idea» | Una sola frase, ivory sobre forest | Combinación *Signature* |
| Caja de apoyo | Fondo sage claro: vocabulario, pistas, frases modelo | — |
| Caja de atención | Fondo terracota claro: errores típicos con su código | — |
| Escala de confianza | 1 Guessing · 2 Unsure · 3 Fairly sure · 4 Certain | — |
| Marco CER | Tres columnas: Claim, Evidence, Reasoning (pilar 5) | — |
| Escalera de pistas | Cuatro pasos de menos a más ayuda (punto 3.4.2) | — |
| Ilustración | Plana, colores de marca, con etiquetas en el propio dibujo (sin leyendas aparte) | Dirección *Human Editorial Minimalism* |

Los iconos lineales de [`02-marketing/marca/iconos/`](../../02-marketing/marca/iconos/) quedan disponibles para reportes y materiales para padres; en las hojas del alumno se priorizan ilustraciones del fenómeno.

---

## 5.3. Catálogo del kit de ejemplo

El prototipo desarrolla un kit completo para el hook de química **«Why does soda lose its fizz after you open it?»** (punto 2.8.6), con código **CHEM-GS-01**, más una hoja del banco de hooks con fichas de física y química.

| Pieza | Para quién | Bloque de la sesión (3.4.1) | Fase | Formato |
|---|---|---|---|---|
| Diapositiva del hook | Maestro, en pantalla | 3 · Hook (4 min) | Engage · Predict | 16:9 |
| Science Hook card | Alumno | 3 y 7 | Engage · Predict · Assess | Carta |
| Concept notes | Alumno y maestro | 4 · Explicación y modelado | Explain | Carta |
| Practice | Alumno | 5 y 6 · Práctica y transferencia | Apply · Transfer | Carta |
| Exit ticket | Alumno; el maestro anota códigos | 7 · Cierre | Assess | Media carta, horizontal |
| Student Error Log | Alumno con el maestro | Cierre y revisión de tareas | Assess | Carta, uso continuo |
| Guía del maestro | Maestro (en español) | Antes y durante la sesión | Todas | Carta |
| Banco de Science Hooks | Maestro al planear | Al empezar un tema nuevo | Engage | Fichas |

**Cómo se usa el kit en una sesión.** El maestro abre con la diapositiva; el alumno anota en la Hook card lo que observa, su predicción y su confianza. Las Concept notes guían la explicación con un ejemplo resuelto con el SCIENCE Method. La Practice retira los apoyos y termina con un problema de transferencia (peces en un estanque caliente) respondido con CER. El exit ticket comprueba la idea central y, al final, el alumno vuelve a la Hook card para comprobar su predicción. Los errores van al Error Log y, con el exit ticket y la confianza, al registro de la sesión en Airtable (punto 3.10.4) y al reporte semanal.

**Diferenciación A/B dentro del mismo kit.** No se hacen dos kits: la guía del maestro indica qué piezas y cuánto tiempo usa cada programa (A: más tiempo en Concept notes y Practice 1–3; B: Practice 2–3, transferencia y pregunta tipo examen; en AP, conexión con equilibrio).

---

## 5.4. Nomenclatura y versiones

- **Código de kit:** `MATERIA-TEMA-NN`, por ejemplo `CHEM-GS-01` (Chemistry, Gas Solubility, kit 1) o `PHYS-PM-01` (Physics, Projectile Motion). Propuesta.
- **Código de tema:** cada kit se ancla a un tema de los [temarios de clase](temarios/00-indice-y-convenciones.md) (por ejemplo, CHEM-GS-01 → `CHEM-11.03`; PHYS-PM-01 → `PHYS-02.03`). Los temarios proponen que los kits de la v1.0 usen el código de tema más un número de kit (`CHEM-11.03-K1`); decisión abierta.
- **Pie de cada hoja:** código, tipo de pieza y versión (`v0.1 draft`). La guía del maestro lleva «uso interno».
- **Archivos:** un HTML por kit en `04-operacion/materiales/`, con los tokens de marca. Las versiones se registran al final de este documento.

---

## 5.5. Banco de Science Hooks: ficha propuesta

Formato para el banco de 100 o más ganchos del punto 2.8.3. El prototipo muestra cuatro fichas (baloncesto, soda, hielo, metal frente a madera).

| Campo | Ejemplo (soda) |
|---|---|
| Pregunta (en inglés) | Why does soda lose its fizz after you open it? |
| Materia y tema | Chemistry · gas solubility, pressure, equilibrium |
| Curso | Chemistry · AP Chemistry |
| Grado sugerido | 9.º–12.º |
| Contexto de interés | Food & drinks (los intereses los elige el alumno, punto 2.8.2) |
| Pregunta de predicción | What is inside the bubbles: air, dissolved gas, or a new gas? |
| Lleva a | Henry's law, *C* = *k*<sub>H</sub>*P* |
| Ideas erróneas previstas | Las burbujas son aire; el gas se crea al abrir; agitar añade gas |
| Transferencia sugerida | Peces en un estanque caliente (A) · buzos y presión (B) |
| Kit asociado | CHEM-GS-01 |
| Revisado por | Pendiente |

**Propuesta:** guardar el banco como tabla de Airtable («Science Hooks») para filtrar por materia, curso e interés. No se ha creado; requiere el visto bueno de Rafael.

---

## 5.6. Verificación del contenido del kit de ejemplo

| Dato | Valor usado | Nota |
|---|---|---|
| *k*<sub>H</sub> del CO₂ en agua a 25 °C | 0.034 mol/(L·atm) | Valor de referencia habitual, redondeado |
| Presión de CO₂ en una botella cerrada | 2.5 atm | Valor de ejemplo; varía según bebida y temperatura |
| CO₂ en el aire | ≈ 0.0004 atm | Redondeado (≈ 400 ppm) |
| Concentración sellada / abierta | 0.085 / ≈ 0.000014 mol/L | Calculadas con los valores anteriores |
| Conversión | 1 atm = 101.3 kPa | Base del problema 2 (trampa E04) |
| Temperatura | Un líquido más caliente disuelve menos gas | Base del exit ticket y de la transferencia |

Antes de usar el kit con alumnos: revisión por un maestro de química de Forth, ajuste a la notación de la escuela del alumno (punto 4.2.4) y prueba con uno o dos alumnos piloto.

---

## 5.7. Alcance completo del punto 5 y avance

El documento maestro enumera los materiales del punto 5. Estado tras esta versión:

| Material | Estado en v0.1 |
|---|---|
| Contenidos teóricos | Formato definido (Concept notes); un tema desarrollado |
| Secuencias didácticas | Formato definido (kit + guía del maestro); un kit |
| Ejercicios | Formato definido (Practice con apoyos que se retiran) |
| Bancos de preguntas | Ficha del banco de hooks definida; banco de preguntas tipo examen pendiente (ficha técnica del punto 2.9.3) |
| Rúbricas | Pendiente (partir de la rúbrica de 4 puntos del punto 2.9.7 y del marco CER) |
| Diagnósticos | Pendiente (instrumentos del punto 3.5: diagnóstico de 10 preguntas y mini-diagnóstico en vivo) |
| Planes de estudio | Temarios de clase completos por curso en [`temarios/`](temarios/00-indice-y-convenciones.md) (v1.0 borrador, 17 dic 2026: 472 temas en 7 temarios). Pendiente la plantilla del plan escrito del alumno (punto 3.3.1) |
| Simuladores | Pendiente (especificación del simulador de baloncesto, punto 2.8.5) |
| Reportes individuales | Pendiente (reporte semanal a padres, punto 3.8.3, con iconos de marca) |

---

## 5.8. Decisiones abiertas

| Decisión | Quién | Afecta a |
|---|---|---|
| Aprobar el sistema visual (roles de color, barra de fases, punto «te toca») | Rafael y Luis | Todos los materiales |
| Herramienta de producción: HTML con tokens (actual), Google Slides/Docs o Canva | Rafael y Luis | Quién puede editar los materiales |
| Formato de trabajo del alumno: PDF rellenable, pizarra compartida o impresión | Rafael y Luis (depende de la plataforma, punto 3.14) | Hook card, Practice, Error Log |
| Temas prioritarios para los siguientes kits | Luis | Orden de producción |
| Revisión científica de cada kit antes de usarlo | Luis | Calidad y confianza de las familias |
| Crear la tabla «Science Hooks» en Airtable | Rafael | Banco de hooks |
| Nivel de detalle del guion en la guía del maestro | Luis, tras probarla con maestros | Formación (punto 3.11.2) |

Siguientes pasos sugeridos: (1) revisar este prototipo con los socios; (2) producir un segundo kit de física (`PHYS-PM-01`, baloncesto) para validar que el sistema funciona en las dos materias; (3) diseñar el reporte semanal a padres y la plantilla del diagnóstico.

---

## Registro de versiones

- **v0.1 (17 dic 2026):** versión preliminar. Principios de diseño, sistema visual (roles de color, tipografía, componentes), catálogo y prototipo HTML del kit CHEM-GS-01 (diapositiva, Hook card, Concept notes, Practice, exit ticket, Error Log, guía del maestro) y ficha del banco de Science Hooks con cuatro ejemplos. Estado del resto del alcance y decisiones abiertas.
- **v0.1, actualización (17 dic 2026):** enlaza los temarios de clase (`temarios/`): código de tema en 5.4 y estado de «Planes de estudio» en 5.7.
