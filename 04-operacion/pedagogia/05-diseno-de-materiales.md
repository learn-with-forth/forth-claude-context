# Forth — Punto 5. Diseño de materiales educativos

**Planeación académica y pedagógica | Versión 0.11 | 24 de diciembre de 2026 | Documento interno de trabajo**

Desarrolla el punto 5 del [documento maestro](../../00-contexto/documento-maestro-2026-12-07.md) («Diseño de materiales educativos — pendiente de desarrollo»). Se apoya en el pilar 6 (Science Hooks y secuencia Engage → Assess, puntos 2.8.3–2.8.6), el pilar 7 (SCIENCE Method y Student Error Log, puntos 2.9.4 y 2.9.8), el [punto 3](03-enfoque-pedagogico.md) (plantilla de sesión 3.4.1, pistas graduadas 3.4.2, UDL 3.9, retroalimentación 3.8) y el manual de marca V1.0.

**Prototipo visual (v0.1):** [`04-operacion/materiales/forth-materiales-v0.1.html`](../materiales/forth-materiales-v0.1.html). Se abre en el navegador; cada hoja se imprime en tamaño carta (la diapositiva y el exit ticket, en horizontal).

**Materiales v1.0 de química:** [`04-operacion/materiales/chem-v1.0/index.html`](../materiales/chem-v1.0/index.html), con buscador. Unidades `CHEM-00` a `CHEM-18` (los 100 temas); detalle en las secciones 5.9 y 5.10. **Códigos y clasificación:** [`04-operacion/materiales/CLASIFICACION.md`](../materiales/CLASIFICACION.md).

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

- **Código:** `CURSO-UU.TT-K#-PIEZA`, por ejemplo `CHEM-02.03-K1-PR`. Sustituye al formato `MATERIA-TEMA-NN` de la v0.1. Reglas completas en [CLASIFICACION.md](../materiales/CLASIFICACION.md).
- **Código de tema:** cada kit se ancla a un tema de los [temarios de clase](temarios/00-indice-y-convenciones.md). El kit de la soda, `CHEM-GS-01`, ya está en formato v1.0 como `CHEM-11.03-K1`.
- **Pie de cada hoja:** código completo, tipo de pieza y versión (`v1.0 draft`). La guía y la clave llevan «uso interno».
- **Archivos:** una carpeta por curso en `04-operacion/materiales/`, con un archivo de contenido por unidad y el diseño común aparte (5.9.2).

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

| Material | Estado (v0.8) |
|---|---|
| Contenidos teóricos | Formato definido (Concept notes); en v0.8, los 100 temas de química (unidades `CHEM-00` a `CHEM-18`, con el kit de la soda como `CHEM-11.03`) |
| Secuencias didácticas | Formato definido (kit + guía del maestro + clave); en v0.8, 100 kits |
| Ejercicios | Formato definido (Practice con apoyos que se retiran) |
| Bancos de preguntas | Ficha del banco de hooks definida; banco de preguntas tipo examen pendiente (ficha técnica del punto 2.9.3) |
| Rúbricas | Rúbrica de 4 puntos para el transfer (marco CER) en cada clave v1.0; pendientes las rúbricas de FRQ (punto 2.9.7) |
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

> **Actualización v0.2:** los socios aprobaron el diseño preliminar y se produjo la v1.0 de los materiales de química para los diez primeros temas (sección 5.9). Las decisiones de la tabla siguen abiertas, salvo la de la herramienta de producción, que la v1.0 resuelve de forma provisional (5.9.2).

---

## 5.9. Materiales v1.0: química, temas 1–10

Primera versión de producción del sistema aprobado en la v0.1. Cubre las unidades **CHEM-00 Foundations of Chemistry** y **CHEM-01 Matter and Change** del [temario CHEM](temarios/02-chemistry.md): 10 temas y unas 8 sesiones. La producción del resto del temario espera la luz verde de la directiva.

### 5.9.1. Qué trae cada tema

Siete piezas por tema (63 hojas tamaño carta y 10 diapositivas en total):

| Pieza | Cambio frente a la v0.1 |
|---|---|
| Diapositiva del hook (16:9) | Igual |
| Science Hook card | Igual |
| Concept notes | La caja inferior derecha cambia según el tema: frases modelo, seguridad de laboratorio, reglas o selección de instrumentos |
| Practice | La escalera de pistas pasa a una franja horizontal arriba; Practice 1 y 2 van lado a lado. El transfer admite columnas propias además de CER (por ejemplo, «I would change / measure / keep the same») |
| Exit ticket | Más espacio para escribir |
| Guía del maestro | Añade el código del tema, las sesiones y una nota para los temas de media sesión |
| **Clave de respuestas** (nueva) | Respuestas de hook, prácticas, transfer y exit ticket; rúbrica de 4 puntos para el transfer y qué hacer si el alumno falla |

Más tres hojas del curso: el Student Error Log (con ejemplos de esta unidad) y dos hojas de fichas del banco con los diez Science Hooks.

### 5.9.2. Cómo están hechos

- **Contenido separado del diseño.** Los textos están en `chem-v1.0/unidades/`, un archivo por unidad; el diseño común, en `kit.css` y `kit.js`. Corregir un texto se hace en un solo lugar, y un cambio de diseño se aplica a todas las hojas.
- **Visor:** `index.html` abre en el catálogo con buscador; cada tema y cada hoja tienen su enlace. Al imprimir desde el navegador salen solo las hojas del tema abierto, en tamaño carta.
- **Se abre** con doble clic en cualquier navegador. Requiere conexión para las fuentes Manrope e Inter; sin ella, usa fuentes del sistema y las hojas pueden quedar más largas.
- **Código de kit:** el de [CLASIFICACION.md](../materiales/CLASIFICACION.md), igual para kit, temario y registro de dominio.
- **Comprobación:** las 73 piezas se midieron en el navegador: todas caben en su página, con al menos 9 px de margen, y la vista de celular no se desborda a lo ancho.

### 5.9.3. Temas y Science Hooks

| Tema | Science Hook | Origen | Ses. |
|---|---|---|---:|
| CHEM-00.01 Scientific method and lab safety | Which melts ice faster: salt or sugar? | Nuevo | 0.5 |
| CHEM-00.02 Measurement and SI units | Why do doctors say not to measure kids' medicine with a kitchen spoon? | Nuevo | 1 |
| CHEM-00.03 Significant figures | Your calculator says 2.7058823529. Should you copy every digit? | Nuevo | 1 |
| CHEM-00.04 Dimensional analysis | How did a units mix-up destroy a spacecraft at Mars? | Nuevo | 1 |
| CHEM-00.05 Density | Why does a can of diet soda float while regular soda sinks? | Temario | 1 |
| CHEM-01.01 Classifying matter | The label says "100% pure orange juice." Would a chemist call it pure? | Nuevo | 1 |
| CHEM-01.02 Physical and chemical properties | Why is there gold inside your phone? | Nuevo | 0.5 |
| CHEM-01.03 Physical and chemical changes | Why does fruit turn brown after being cut? | Banco 2.8.3 | 0.5 |
| CHEM-01.04 States of matter and phase changes | Why does popcorn pop? | Banco 2.8.3 | 1 |
| CHEM-01.05 Separating mixtures | How can a lab tell which pen wrote a mystery note? | Nuevo | 1 |

Los temas de media sesión se planean en pareja: 00.01 con 00.02, y 01.02 con 01.03.

### 5.9.4. Verificación del contenido

Hechos y valores que conviene confirmar en la revisión científica (están redondeados y explicados así a los alumnos):

| Tema | Dato | Nota |
|---|---|---|
| 00.01 | La sal derrite el hielo más rápido que la misma masa de azúcar | Más partículas disueltas por gramo; la explicación formal llega en CHEM-11 |
| 00.02 | Las cucharas de cocina varían de tamaño; se recomienda dosificar en mL con jeringa o vasito | Recomendación pediátrica conocida en EE. UU.; sin cifras en el material |
| 00.04 | Mars Climate Orbiter (1999): datos en libra-fuerza·segundo frente a newton·segundo | 1 lbf·s ≈ 4.45 N·s |
| 00.05 | Una lata normal lleva unos 39 g de azúcar; la de dieta flota por su densidad promedio | «Often around 39 g»; varía por marca. Probar la demostración antes |
| 00.05 | Petróleo ≈ 0.8–0.95 g/mL; agua de mar ≈ 1.03 g/mL | Solo en la clave |
| 01.01 | Oro de 14 k ≈ 58 % de oro | 14/24 |
| 01.02 | Cobre funde a 1085 °C; aluminio a 660 °C y 2.70 g/cm³ | Valores redondeados |
| 01.03 | Oscurecimiento enzimático con oxígeno; el ácido lo frena | Sin nombrar la enzima en el material del alumno |
| 01.04 | Las palomitas revientan hacia los 180 °C por el vapor de agua interno | Valor aproximado |
| 01.05 | Cromatografía en papel con plumón lavable; en reciclaje real se usan separadores por corrientes de Foucault | La tinta permanente no se separa con agua |

Los datos de las tablas de práctica y del Error Log son de ejemplo y van marcados como tales.

### 5.9.5. Pendiente para la siguiente versión

- Revisión científica de los diez kits por un maestro de química y prueba con uno o dos alumnos piloto.
- ~~Confirmar el formato con la directiva.~~ Luz verde el 22 de diciembre de 2026 (5.10).
- Versión en PDF por tema, si las sesiones lo necesitan (depende del formato de trabajo del alumno, 5.8).

---

## 5.10. Producción del temario completo de química

La directiva dio luz verde el 22 de diciembre de 2026. Se produce por unidades, en el orden del temario.

### 5.10.1. Avance

| Tanda | Unidades | Temas | Estado |
|---|---|---:|---|
| 1 | CHEM-00 Foundations, CHEM-01 Matter and Change | 10 | Borrador v1.0 |
| 2 | CHEM-02 Atomic Structure, CHEM-03 Nuclear Chemistry, CHEM-04 Electrons in Atoms | 15 | Borrador v1.0 |
| 3 | CHEM-05 The Periodic Table, CHEM-06 Ionic and Metallic Bonding, CHEM-07 Covalent Bonding and Molecular Structure | 16 | Borrador v1.0 |
| 4 | CHEM-08 Intermolecular Forces and States of Matter, CHEM-09 The Mole, CHEM-10 Chemical Reactions | 18 | Borrador v1.0 |
| 5 | CHEM-11 Solutions, CHEM-12 Stoichiometry, CHEM-13 Gases | 17 | Borrador v1.0 |
| 6 | CHEM-14 Thermochemistry, CHEM-15 Reaction Rates and Equilibrium | 11 | Borrador v1.0 |
| 7 | CHEM-16 Acids and Bases, CHEM-17 Redox and Electrochemistry, CHEM-18 Introduction to Organic Chemistry | 13 | Borrador v1.0 |

El detalle por tema está en [CATALOGO.md](../materiales/chem-v1.0/CATALOGO.md).

### 5.10.2. Science Hooks por tanda

**Tanda 2** (`CHEM-02` a `CHEM-04`). Uno viene del banco 2.8.3 (los fuegos artificiales) y tres del temario (la pared, los plátanos y la momia). Los once restantes son nuevos: plomo en oro, el ion de la batería, la masa 35.45 del cloro, el control antidopaje, el detector de humo, el Sol, la quemadura con luz invisible, el dibujo clásico del átomo, los asientos del concierto, el imán y la moneda, y los globos de helio.

**Tanda 3** (`CHEM-05` a `CHEM-07`). Uno viene del banco 2.8.3 (el jabón y la grasa) y tres del temario (el sodio que explota y el oro que no, el agua con sal que conduce y la molécula de agua doblada). Los doce restantes son nuevos: el calendario, la alberca con la pasta de dientes y la sal yodada, la pantalla reforzada del celular, el pelo parado al quitarse el gorro, el calcio de la leche, las salchichas y los panes, «¿comerías *sodium hydrogen carbonate*?», el clip y el gis, el nitrógeno de las bolsas de papas, la alarma de monóxido, el sanitizante y el spray con la misma fórmula, y el grafito y el diamante.

**Tanda 4** (`CHEM-08` a `CHEM-10`). Dos vienen del banco 2.8.3 (el hielo que flota y la cebolla) y cinco del temario (los insectos sobre el agua, el agua que hierve antes en Denver, las moléculas de un trago, el mol de centavos y la leña que desaparece en la fogata). Los once restantes son nuevos: el geco en la ventana, la mantequilla y la sal en el sartén, el frasco de gomitas, la etiqueta de la tableta de calcio, el vinagre y las uvas con los mismos porcentajes, la pared de yeso que frena el fuego, el agua que gotea del escape, el aluminio que limpia la plata, la costra de la regadera, los espectadores del partido y el calentador de manos.

**Tanda 5** (`CHEM-11` a `CHEM-13`). Uno viene del banco 2.8.3 (la soda, portada del prototipo `CHEM-GS-01`) y cinco del temario (la sal en las calles con hielo, el CO₂ de un galón de gasolina, el ingrediente que se acaba en la panadería, la bolsa de papas en el avión y las llantas en la mañana fría). Los once restantes son nuevos: los faros en la niebla, el azúcar que desaparece en el té, el agua de mar que da más sed, la vitamina C del jugo concentrado, el aire que gasta la estufa, las 21 galletas de una receta para 24, la bolsa de aire del auto, los globos meteorológicos casi vacíos, el peso del aire del cuarto, el oxígeno en la montaña y el globo de helio que amanece en el piso.

Dos cambios respecto a lo planeado:

- **`CHEM-11.03` (soda).** Conserva la pregunta, las opciones, el ejemplo y el transfer del prototipo. La Practice 3, que pedía hallar el patrón de la ley de Henry, ahora usa datos de solubilidad de KNO₃ y CO₂ contra temperatura, porque el objetivo del temario pide leer curvas de solubilidad. También se ajustaron el vocabulario y la nota de la ley.
- **`CHEM-13.04` (gas ideal).** El temario sugería las palomitas, pero ese hook ya se usa en `CHEM-01.04`. Se cambió por el peso del aire del cuarto, y las palomitas quedaron como transfer con cálculo.

**Tanda 6** (`CHEM-14` y `CHEM-15`). Uno viene del banco 2.8.3 (el metal que se siente más frío que la madera) y dos del temario (la compresa fría instantánea y la comida en el refrigerador). Los ocho restantes son nuevos: la salsa de la pizza que quema, el hielo contra el agua helada, la gasolina que arde y el agua que no, el azúcar en el cuerpo y en el fuego, el cerillo que no se enciende solo, la botella cerrada durante un año, los huevos de cáscara delgada en verano y el aire que no se vuelve tóxico.

No se repitieron dos hooks que sugería el temario porque ya tienen kit: el calentador de manos (`CHEM-10.07`) y la soda en su versión de equilibrio (`CHEM-11.03`). La Practice 2 de `CHEM-14.03` y la Practice 3 de `CHEM-15.02` usan los datos simulados de los puntos 2.6 y 2.9.6 del documento maestro.

**Tanda 7** (`CHEM-16` a `CHEM-18`). Uno viene del banco 2.8.3 (la batería del teléfono) y cuatro del temario (la col morada, los antiácidos, la bici oxidada y la botella de plástico). Los ocho restantes son nuevos: el limón y el olor a pescado, el pH del refresco y del café, el vinagre en la ensalada, el conteo de gotas en la alberca, la Estatua de la Libertad, el blanqueador en los jeans, el gas, la gasolina y la cera, y el dulce que huele a plátano.

El temario marca *Why does bread rise?* como hook del banco para la unidad 16, pero no está en la tabla 2.8.3 y no se usó: su química (la fermentación) no es de ácidos y bases. Del banco queda sin usar en química *Why do glow sticks produce light?*

### 5.10.3. Datos para la revisión científica

Los valores de la tanda 3 son los de uso común en libros de texto. Se cotejaron con búsquedas en la web la dureza del oro (06.05), los radios atómicos del periodo 3 y los iónicos de Na⁺, K⁺ y Cl⁻ (05.03), los puntos de fusión de las sales (06.02) y las energías de enlace (07.01). De la tanda 4 se cotejaron del mismo modo la adhesión del geco (08.01), los puntos de ebullición del propano, el éter dimetílico y el etanol (08.02), la ebullición en Denver y el Everest (08.05), las estimaciones de arena y estrellas (09.01) y las energías de enlace (10.07). De la tanda 5 se cotejaron la solubilidad del CO₂ (11.03), las temperaturas de las sales para carretera (11.06), el CO₂ por galón y por persona (12.02), la bolsa de aire (12.05), los globos meteorológicos (13.03) y las palomitas (13.04). De la tanda 6 se cotejaron las cáscaras de huevo (15.04) y el clima de Sacramento (14.02); se buscaron, sin encontrar fuente, los porcentajes de amoniaco (15.04) y las constantes del NO (15.05). De la tanda 7 se cotejaron el pH del océano y el de los refrescos de cola (16.03), la Estatua de la Libertad (17.01), la batería (17.03), los puntos de ebullición del propano, el butano y el isobutano (18.01) y la duración del plástico (18.03). Los demás no se cotejaron: el revisor debe confirmarlos todos.

| Tema | Dato | Nota |
|---|---|---|
| 02.01 | La repulsión entre electrones impide atravesar la pared | Simplificado; la clave menciona el principio de exclusión sin nombrarlo |
| 02.02 | Se ha obtenido oro de otros elementos en aceleradores | Cantidades ínfimas |
| 02.04 | Cl-35 75.76 % (34.969 u), Cl-37 24.24 % (36.966 u) | Da 35.45 u |
| 02.05 | En Marte el argón ligero escasea más que en la Tierra | Medido por el rover Curiosity |
| 03.01 | K-40 es cerca del 0.01 % del potasio natural | La alarma se activa con cargamentos, no con un plátano |
| 03.03 | Vida media del C-14: 5,730 años; límite práctico, unos 50,000 | Redondeado |
| 03.04 | Carbón 30 kJ/g; fisión 8 × 10⁷; fusión 3 × 10⁸ | Órdenes de magnitud |
| 04.02 | Hidrógeno: 410, 434, 486 y 656 nm; sodio 589; litio 671 | Líneas visibles principales |
| 04.05 | Centavos desde 1982: 97.5 % zinc | La demostración falla con centavos de acero de 1943 |
| 04.06 | El hidrógeno del Hindenburg ardió en 1937 | Solo en la clave |
| 05.01 | Germanio: Mendeléyev predijo masa 72 y densidad 5.5; real, 72.6 y 5.3. Astato y elementos 113–118 aparecen sin clasificar | Redondeado; hay tablas que sí los clasifican |
| 05.03 | Radios en pm: Na 186, Mg 160, Al 143, Si 118, P 110, S 103, Cl 99; Na⁺ 102, K⁺ 138, Ca²⁺ 100, Sr²⁺ 118, Cl⁻ 181 | Los valores cambian según el tipo de radio y el libro; la tendencia no |
| 05.04 | El gorro deja el pelo con carga positiva | Simplificado: el signo depende de los materiales |
| 05.05 | Primera energía de ionización: Na 496, Au 890 kJ/mol | Redondeado |
| 06.02 | Puntos de fusión: NaCl 801 °C, CaCl₂ 772, MgCl₂ 714, MgO cerca de 2,850, azúcar 186 | El azúcar se descompone al fundirse y su valor no se cotejó; otras tablas dan CaCl₂ 775 y MgO 2,825 |
| 06.04 | La herrumbre como Fe₂O₃ | Simplificado: está hidratada |
| 06.05 | Dureza Vickers del oro recocido: 24K 20, 18K 150, 14K 190 | Tabla de Grimwade, citada por [Ganoksin](https://orchid.ganoksin.com/t/metal-hardness/31315); depende de la aleación y del tratamiento |
| 06.05 | El gis como sólido iónico | Puede ser CaCO₃ o CaSO₄; ambos son iónicos |
| 07.01 | Energías de enlace en kJ/mol: N≡N 941, O=O 495, C–C 347, C=C 614, C≡C 839 | Promedios; otras tablas dan N≡N 945, O=O 498, C=C 602–611 y C≡C 835–837 |
| 07.03 | El éter dimetílico hierve a −24 °C | Es el propelente de algunos aerosoles para verrugas |
| 07.04 | Ángulos: PCl₃ cerca de 100°, OF₂ cerca de 103° | Redondeado |
| 07.05 | Límites de diferencia de electronegatividad: 0.5 y 1.7 | Convención; varían según el libro |
| 07.06 | Hibridación sp² y sp³ para explicar el grafito y el diamante | Modelo; tema de Honors |
| 08.01 | El geco se pega sobre todo por fuerzas de dispersión | Es la explicación más aceptada (Autumn et al., 2002); un estudio de 2014 defiende un papel mayor de la carga eléctrica |
| 08.02 | Ebullición en °C: propano −42, éter dimetílico −24, etanol 78, butano cerca de 0, octano 126; F₂ −188, Cl₂ −34, Br₂ 59, I₂ 184 | Redondeado; solo se cotejaron los tres primeros |
| 08.03 | Densidad en g/mL: hielo 0.917; agua 0.9998 (0 °C), 1.0000 (4 °C), 0.9982 (20 °C). Calor específico de la arena, cerca de 0.8 J/(g·°C) | Sin cotejar |
| 08.04 | Fusión en °C: cobre 1,085, cuarzo cerca de 1,710, naftaleno 80, una cera 64; el diamante sigue sólido sobre 3,000 | El diamante se convierte en grafito al calentarse; no se funde a 1 atm |
| 08.05 | Denver 0.83 atm y 95 °C, Ciudad de México 0.77 y 93, Everest 0.33 y 71; agua: punto triple 0.01 °C y 0.006 atm; CO₂: −57 °C y 5.1 atm | Aproximado: cambia con el clima. No se encontró fuente para la Ciudad de México |
| 09.01 | Un trago de 18 mL tiene más moléculas que granos de arena hay en todas las playas | Las estimaciones para las playas llegan a cerca de 10²². Contando desiertos y fondo del mar llegan a 10²⁴, así que la frase no vale para «toda la arena de la Tierra» |
| 09.02 | Centavo de 2.50 g; Luna, 7.35 × 10²² kg | Vale para centavos desde 1982 |
| 09.03 | 22.4 L/mol a 0 °C y 1 atm | Hay cursos que usan 1 bar y 22.7 L/mol; las notas lo dicen |
| 09.04 | Límite de sodio: 2,300 mg al día; cucharadita de sal de 6.0 g | Recomendación para adultos en EE. UU. |
| 09.06 | El yeso es 20.9 % agua y la placa se mantiene cerca de 100 °C mientras la pierde | Simplificado: el agua sale en dos etapas |
| 10.01 | Al cortar la cebolla se forma un gas que irrita el ojo | Simplificado: intervienen dos enzimas |
| 10.04 | El aluminio regresa la plata del Ag₂S a su forma de metal | El bicarbonato ayuda a quitar la capa de óxido y conduce la corriente |
| 10.05 | CaSO₄ clasificado como insoluble | Es poco soluble; algunas tablas lo marcan aparte |
| 10.07 | Energías de enlace en kJ/mol: H–H 436, Cl–Cl 243, H–Cl 432; las sumas de los ejercicios usan C–H 413, C=O 799 (en CO₂), O–H 467 y N–H 391 | Promedios; otras tablas dan C–H 411–415, O–H 464 y N–H 389–390, así que los totales cambian un poco |
| 11.03 | CO₂: *k*H 0.034 mol/(L·atm) a 25 °C; 0.33, 0.17, 0.10 y 0.06 g por 100 g de agua a 0, 20, 40 y 60 °C. KNO₃: 13, 32, 64 y 110 g | Se cotejó la tabla del CO₂ (en g por 100 mL). La del KNO₃ solo se confirmó a 0 °C y de forma aproximada a 40 °C |
| 11.04 | Agua de mar 35 g/L; suero 9.00 g/L; Gran Lago Salado 270 g/L; límite de nitrato en EE. UU. 10 mg/L (como nitrógeno) | Sin cotejar; el lago cambia mucho según la zona y el año |
| 11.05 | Solución salina concentrada de 23.4 % para preparar la de 0.90 % | Sin cotejar; el problema es de cálculo, no un procedimiento médico |
| 11.06 | Sales para carretera, límite práctico: NaCl −9 °C, MgCl₂ −15, CaCl₂ −29. *K*f 1.86 y *K*b 0.512 °C/m | Hay fuentes que dan −23 °C para el MgCl₂; los puntos eutécticos son más bajos. Los cálculos suponen *i* ideal |
| 12.01 | Un litro de metano necesita unos 10 L de aire | Con aire de 21 % O₂ da 9.5 L |
| 12.02 | Un galón de gasolina (unos 2.8 kg) produce casi 9 kg de CO₂; una persona exhala cerca de 1.00 kg al día | La EPA usa 8,887 g por galón. Una tabla de la NASA da cerca de 0.91 a 1.04 kg al día. La gasolina se trata como octano |
| 12.05 | Primeras bolsas de aire: 130 g de NaN₃, cerca de 67 L de N₂ a STP, en unos 40 ms | Histórico: la azida es tóxica y dejó de usarse; la guía y la clave lo tratan solo en papel |
| 13.01 | Presión: Denver 0.83 atm, cabina de avión 0.75 atm | Sin cotejar la cabina; corresponde a unos 2,400 m |
| 13.03 | Globo meteorológico: 2.00 m³ en el suelo, 152 m³ a 30 km (0.0100 atm, −50 °C) | Un artículo de la AMS da un volumen unas 100 veces mayor a 30 km; el globo real varía |
| 13.04 | Aire de un cuarto de 30 m³: cerca de 36 kg. Palomita: 0.020 g de agua, revienta hacia 180 °C y unas 9 atm | Aire a 29 g/mol. El transfer supone que toda el agua se vuelve vapor; en realidad es una parte |
| 13.05 | Everest 0.33 atm; exterior a 10,700 m, 0.24 atm; vapor de agua 17.5, 23.8 y 31.8 mmHg a 20, 25 y 30 °C | Sin cotejar, salvo el Everest (08.05) |
| 13.06 | El anillo de NH₄Cl se forma más cerca del extremo del HCl | La razón 1.46 es una aproximación: en el tubo hay difusión en aire, no efusión |
| 14.02 | Calor específico en J/(g·°C): agua 4.18, aluminio 0.897, hierro 0.449, cobre 0.385. Sacramento es mucho más caluroso en verano que San Francisco | Calores específicos sin cotejar. En julio, Sacramento va de unos 34 a 16 °C; de San Francisco solo se halló un resumen de julio de 2012, de unos 19 a 12 °C |
| 14.03 | Agua: 334 J/g al fundirse y 2,260 J/g al hervir | Sin cotejar; valores usuales de libro |
| 14.04 | Δ*H*: metano −890 kJ/mol, nitrato de amonio +25.7 kJ/mol, H₂O(l) −572 kJ por 2 mol, CaCO₃ +178, NH₃ −92 | Sin cotejar. El enfriamiento de 22 °C supone que no entra calor de afuera |
| 14.05 | Energías de enlace en kJ/mol: Br–Br 193, H–Br 366, C–Cl 339, N=O 607 (en NO), más las de 10.07 | Promedios sin cotejar. Medidos: C₂H₄ + H₂ −137 kJ, 2 NO +181 kJ |
| 14.06 | Δ*H*f° en kJ/mol: CO₂ −393.5, CO −110.5, H₂O(l) −285.8, CH₄ −74.8, C₃H₈ −103.8, glucosa −1,273.3; combustión del diamante −395.4 | Sin cotejar; cambian un poco entre tablas |
| 15.03 | N₂O₄ ⇌ 2 NO₂ a 100 °C con *K* = 0.36; H₂ + I₂ ⇌ 2 HI con *K* = 50 | Concentraciones simuladas, coherentes con esas constantes |
| 15.04 | Porcentaje de NH₃: 25 y 47 % a 400 °C, 11 y 26 % a 500 °C (100 y 300 atm) | No se encontró fuente para los valores; la tendencia sí se confirmó |
| 15.04 | Con calor, las gallinas jadean, pierden CO₂ y ponen huevos de cáscara más delgada; el agua carbonatada ayuda | La tesis de Odom (Universidad de Illinois, 1982) halló menos deterioro con agua carbonatada; un estudio de 1993 no halló beneficio. El mecanismo está simplificado |
| 15.05 | N₂ + O₂ ⇌ 2 NO: *K* de 5 × 10⁻³¹ a 25 °C y 4 × 10⁻⁴ a unos 1,700 °C | No se encontró fuente; confirmar |
| 16.01 | Colores del jugo de col morada por intervalo de pH; hortensias azules en suelo ácido y rosas en suelo básico | Colores aproximados, sin cotejar. En la hortensia también influye el aluminio |
| 16.02 | El olor a pescado viene de aminas que el ácido cítrico convierte en iones | Sin cotejar; explicación usual |
| 16.03 | Refresco con pH 2.5 y café con pH 5.0 | Un artículo de Sigma-Aldrich midió 2.45 a 2.52 en una cola. El del café no se confirmó |
| 16.03 | pH del océano: de 8.2 a 8.1 desde 1850, 26 % más H⁺ | Coincide con la OMM y el WHOI; la NOAA redondea a 30 % |
| 16.04 | *K*a: HF 6.3 × 10⁻⁴, CH₃COOH 1.8 × 10⁻⁵, H₂CO₃ 4.3 × 10⁻⁷ | Sin cotejar; varían un poco entre tablas |
| 16.05 | Ácido del estómago tratado como HCl 0.10 M | Simplificación para el cálculo |
| 16.06 | Contar gotas en un kit de alberca es una titulación | Vale para kits de gotas; muchos comparan solo el color |
| 17.01 | La estatua era color cobre en 1886 y se volvió verde en unas décadas | Las fuentes dicen que ya era toda verde entre 1906 y 1920 |
| 17.02 | El blanqueador oxida el colorante; la vitamina C reduce el yodo | Sin cotejar; explicación usual |
| 17.03 | La batería pierde capacidad porque parte del litio queda atrapado en capas sólidas | Coincide con estudios del NREL y de Chalmers. Es la causa principal, no la única. Las horas del dibujo son ilustrativas |
| 17.03 | Voltajes con cobre: Zn 1.10, Fe 0.78, Mg 2.71 V | Calculados con potenciales estándar de memoria, sin cotejar |
| 17.04 | Clavos: óxido solo con agua y oxígeno, más con sal | Datos simulados |
| 18.01 | Puntos de ebullición: metano −162, propano −42, butano −1, isobutano −12, octano 126 °C | Los de propano, butano e isobutano coinciden con lo consultado; metano y octano, sin cotejar |
| 18.02 | El olor a plátano viene sobre todo del acetato de isoamilo; el ácido fórmico hierve a 101 °C | Sin cotejar |
| 18.03 | La botella dura cientos de años | Estimación muy repetida, sin medición directa. La NOAA dice que no se sabe con exactitud; el kit lo aclara |
| 18.03 | Polietileno: 0.92 g/cm³ y ~110 °C ramificado; 0.96 g/cm³ y ~130 °C lineal | Sin cotejar; valores usuales |

### 5.10.4. Cómo se comprobó

**Tandas 1 y 2.** Las 156 hojas y las 25 diapositivas se midieron en el navegador y ninguna se sale de su página. Se revisaron además las etiquetas de todas las ilustraciones, la vista de celular y la impresión a PDF de dos kits (`CHEM-03.02` y `CHEM-04.04`). Los resultados numéricos se recalcularon aparte.

**Tanda 3.** Las 99 hojas y las 16 diapositivas se midieron en el navegador, en computadora y en celular, y ninguna se desborda. Se vieron las 32 ilustraciones, al menos una hoja de cada tipo por unidad y la impresión a PDF de tres kits (`CHEM-05.04`, `CHEM-06.03` y `CHEM-07.02`). Se comprobaron las claves de los hooks y exit tickets contra sus opciones, las cargas de las fórmulas iónicas y los electrones de valencia de las estructuras de Lewis.

**Tanda 4.** Las 112 hojas y las 18 diapositivas se midieron en el navegador, en computadora y en celular, y ninguna se desborda. Se vieron las 36 ilustraciones, al menos una hoja de cada tipo por unidad y la impresión a PDF de tres kits (`CHEM-08.04`, `CHEM-09.05` y `CHEM-10.03`). Se comprobaron las 54 claves de hooks y exit tickets contra sus opciones, el balance de las ecuaciones y las masas molares, conversiones, porcentajes y fórmulas de `CHEM-09`, recalculadas aparte.

**Tanda 5.** Las 105 hojas y las 17 diapositivas se midieron en el navegador, en computadora y en celular, y ninguna se desborda. Se vieron las 34 ilustraciones, al menos una hoja de cada tipo por unidad y la impresión a PDF de tres kits (`CHEM-11.03`, `CHEM-12.02` y `CHEM-13.04`). Se comprobaron las 51 claves de hooks y exit tickets contra sus opciones, el balance de las ecuaciones y los cálculos de concentración, estequiometría y gases, recalculados aparte.

**Tanda 6.** Las 68 hojas y las 11 diapositivas se midieron en el navegador, en computadora y en celular, y ninguna se desborda. Se vieron las 22 ilustraciones, las Concept notes y las hojas de Practice de los once kits, y la impresión a PDF de dos (`CHEM-14.03` y `CHEM-15.04`). Se comprobaron las 33 claves de hooks y exit tickets contra sus opciones, el balance de las ecuaciones y los cálculos de calor, entalpía y equilibrio, recalculados aparte.

**Tanda 7.** Las 81 hojas y las 13 diapositivas se midieron en el navegador, en computadora y en celular, y ninguna se desborda. Se vieron las 26 ilustraciones, las Concept notes y las hojas de Practice de los trece kits, y la impresión a PDF de cuatro (`CHEM-16.02`, `CHEM-17.01`, `CHEM-17.03` y `CHEM-18.02`). Se comprobaron las 39 claves de hooks y exit tickets contra sus opciones, el balance de las ecuaciones, con cargas, y los cálculos de pH, titulación y voltaje, recalculados aparte.

**Nada de esto sustituye la revisión de un maestro de química.**

---

## 5.12. Materiales v2.0: animaciones y guías visuales

El experto que revisa la v1.0 observó que había pocos ejemplos gráficos y propuso agregar animaciones cortas. La v2.0 suma dos piezas por tema y deja iguales los textos de las otras siete, que siguen en revisión.

- **`AN`, animación por pasos:** va dentro de las Concept notes (fase Explain), entre la idea central y la regla, para usarla mientras se enseña. Sus notas están en la guía del maestro. No se imprime. Se detiene al final de cada paso con una pregunta para el alumno; 95 de las 194 tienen un control para cambiar un dato.
- **`VG`, guía visual:** una hoja con tres momentos de la animación, una confusión común en imágenes, un ejercicio sobre un dibujo y un espacio para dibujar.

**Avance (24 dic 2026):** los 194 temas, `CHEM-00` a `CHEM-18` y `PHYS-00` a `PHYS-16`. La primera tanda (unidades 00 y 01) se aprobó con un ajuste: la animación va dentro de las Concept notes. La v3.0 reunirá la revisión completa del contenido y los cambios sugeridos a la v2.0.

Qué revisar, datos por confirmar y cómo producir más: [v2.0/LEEME.md](../materiales/v2.0/LEEME.md). (La sección 5.11 queda reservada para los materiales v1.0 de física.)

**Cómo se comprobó:** se midieron 14,895 cuadros en computadora y en celular, con todos los valores de los controles, y ningún texto queda cortado ni encimado. Las 194 guías caben en su hoja y ninguna Concept notes se desborda. Se vieron todos los temas en mosaico y se accionaron los controles de los 194. La impresión a PDF de nueve temas sale en ocho páginas. Falta la revisión científica de un maestro de cada materia.

---

## Registro de versiones

- **v0.1 (17 dic 2026):** versión preliminar. Principios de diseño, sistema visual (roles de color, tipografía, componentes), catálogo y prototipo HTML del kit CHEM-GS-01 (diapositiva, Hook card, Concept notes, Practice, exit ticket, Error Log, guía del maestro) y ficha del banco de Science Hooks con cuatro ejemplos. Estado del resto del alcance y decisiones abiertas.
- **v0.1, actualización (17 dic 2026):** enlaza los temarios de clase (`temarios/`): código de tema en 5.4 y estado de «Planes de estudio» en 5.7.
- **v0.2 (17 dic 2026):** nueva sección 5.9 con los materiales v1.0 de química para los temas `CHEM-00.01` a `CHEM-01.05` (`materiales/chem-v1.0/`): siete piezas por tema, nueva clave de respuestas, ajustes de la plantilla de Practice, Error Log y banco de hooks del curso, siete Science Hooks nuevos y tabla de datos para la revisión científica.
- **v0.3 (22 dic 2026):** códigos definitivos y catálogo con buscador ([CLASIFICACION.md](../materiales/CLASIFICACION.md)); nueva sección 5.10 con la producción del temario completo de química: 15 kits más (`CHEM-02` a `CHEM-04`), 25 de 100 temas.
- **v0.4 (22 dic 2026):** tercera tanda de química en la sección 5.10: 16 kits más (`CHEM-05` a `CHEM-07`), 41 de 100 temas, con sus Science Hooks, sus datos para la revisión científica y lo que se comprobó.
- **v0.5 (22 dic 2026):** cuarta tanda de química en la sección 5.10: 18 kits más (`CHEM-08` a `CHEM-10`), 59 de 100 temas, con sus Science Hooks, sus datos para la revisión científica y lo que se comprobó.
- **v0.6 (22 dic 2026):** quinta tanda de química en la sección 5.10: 17 kits más (`CHEM-11` a `CHEM-13`), 76 de 100 temas. El kit de la soda pasa al formato v1.0 como `CHEM-11.03-K1`, con otra Practice 3; el conteo de 5.7 ya no lo suma aparte.
- **v0.7 (23 dic 2026):** sexta tanda de química en la sección 5.10: 11 kits más (`CHEM-14` y `CHEM-15`), 87 de 100 temas.
- **v0.8 (23 dic 2026):** séptima y última tanda de química en la sección 5.10: 13 kits más (`CHEM-16` a `CHEM-18`). Los 100 temas del temario tienen kit en borrador; falta la revisión científica.
- **v0.9 (24 dic 2026):** nueva sección 5.12 con la primera tanda de los materiales v2.0: animaciones y guías visuales para 21 temas de química y física.
- **v0.10 (24 dic 2026):** en la v2.0, las animaciones pasan a estar dentro de las Concept notes (fase Explain) y sus notas, en la guía del maestro.
- **v0.11 (24 dic 2026):** animaciones y guías visuales v2.0 para todo el temario: 173 temas más, 194 en total. Actualiza la sección 5.12.
