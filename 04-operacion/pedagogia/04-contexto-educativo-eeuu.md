# Forth — Punto 4. Contexto educativo estadounidense

**Planeación académica y pedagógica | Versión 0.1 | 17 de diciembre de 2026 | Documento interno de trabajo**

Desarrolla el punto 4 del [documento maestro](../../00-contexto/documento-maestro-2026-12-07.md), que solo tenía una nota preliminar («Investigar NGSS, variaciones curriculares por escuela y estado, SAT, ACT, AP Chemistry y AP Physics; distinguir estándares, pruebas de admisión y cursos/exámenes avanzados»), y la tabla de evaluaciones objetivo del punto 2.9.2. Se articula con el [punto 3, enfoque pedagógico](03-enfoque-pedagogico.md), y con el manual de marca V1.0.

**Nivel de certeza.** Los formatos de exámenes y las políticas de admisión se consultaron el 17 de diciembre de 2026, sobre todo en páginas del College Board, de NYSED y en guías de terceros. Donde las fuentes no coinciden o no se pudo confirmar en la fuente oficial, se indica **«por verificar»**. Los formatos cambian casi cada año: **antes de diseñar un simulador o un plan de examen, se revisa la página oficial del examen ese mismo ciclo.** Lo marcado como **propuesta** son decisiones de Forth, no hechos del sistema educativo.

---

## 4.1. Por qué importa este punto

Un alumno de Forth no estudia «química» en abstracto: estudia el curso concreto de su escuela, con el temario, la notación, las fechas y los criterios de calificación de su maestro, en un estado con sus propios estándares, y tal vez se prepara para un examen externo con formato propio. Si el maestro de Forth no conoce ese contexto:

- enseña con una notación o un orden distintos a los de la escuela y confunde al alumno;
- prepara para un examen con un formato que ya no existe;
- promete o insinúa resultados de admisión que no dependen de Forth (lo que el manual de marca prohíbe);
- pierde credibilidad con los padres, que son quienes compran.

El principio que se desprende es: **Forth enseña el curso real del alumno, con los estándares como marco y la evaluación objetivo como meta.**

---

## 4.2. El high school en Estados Unidos

### 4.2.1. Estructura y calendario

| Aspecto | Lo habitual | Implicación para Forth |
|---|---|---|
| Grados | 9th (freshman) a 12th (senior), de 14 a 18 años aprox. | Coincide con los segmentos del punto 1.7 |
| Año escolar | De mediados de agosto o inicios de septiembre a finales de mayo o mediados de junio; varía por distrito | La demanda sigue el calendario escolar (4.7.2) |
| Periodos | Semestres, trimestres o *quarters*; boletas (*report cards*) al final de cada periodo | Los reportes de Forth pueden alinearse con estos cortes |
| Exámenes de periodo | *Midterms* y *finals*: típicamente en diciembre–enero y en mayo–junio | Picos de demanda; ciclos cortos de repaso |
| Vacaciones | Invierno (finales de diciembre), primavera (marzo o abril), verano (junio a agosto) | Ventanas para regularización intensiva o preparación anticipada |

La organización la decide cada distrito escolar (*school district*), no un sistema nacional. Dos escuelas del mismo estado pueden tener calendarios, temarios y políticas distintas.

### 4.2.2. Niveles de curso

| Nivel | Descripción | Programa de Forth más probable |
|---|---|---|
| Regular / College Prep (CP) | Curso estándar del grado | A o B según diagnóstico |
| Honors | Mayor ritmo y profundidad; suele pesar más en el GPA | B, o A en temas concretos |
| AP (Advanced Placement) | Curso de nivel universitario introductorio con examen externo del College Board en mayo | B4 |
| IB (International Baccalaureate) | Programa internacional; Chemistry y Physics en nivel SL o HL | B (fuera del alcance inicial; por decidir) |
| Dual enrollment | Curso universitario tomado durante el high school | Fuera del alcance inicial |

### 4.2.3. Calificaciones

- **Escala de letras:** A, B, C, D y F (reprobado). Los cortes en porcentaje varían por escuela (es común que 90 % o más sea A, pero no es universal).
- **GPA** (*Grade Point Average*): promedio en escala de 4.0 (*unweighted*). Muchas escuelas usan un GPA ponderado (*weighted*) que da puntos extra a Honors y AP.
- **Componentes típicos de la nota:** tareas (*homework*), *quizzes*, exámenes de unidad (*unit tests*), laboratorios y reportes de laboratorio (*lab reports*), proyectos y examen final. Algunos distritos usan calificación por estándares (*standards-based grading*), con escalas de 1 a 4.
- **Prácticas frecuentes que en México pueden ser menos comunes:** crédito parcial (*partial credit*) por procedimiento, repetir exámenes (*retakes*), puntos extra (*extra credit*) y fechas límite flexibles. Cada escuela tiene su política.
- **Portales de calificaciones:** padres y alumnos consultan las notas en línea (PowerSchool, Infinite Campus, Canvas, Schoology, Google Classroom, entre otros). Son la evidencia que más ven los padres.

### 4.2.4. Química y física en la secuencia de cursos

- **Secuencia más común:** Biology (9.º) → Chemistry (10.º) → Physics (11.º o 12.º). Algunas escuelas usan *Physics First* (física en 9.º) o un curso integrado de ciencias físicas (*Physical Science*) en 9.º. Muchos alumnos no llevan física.
- **Prerrequisitos matemáticos aproximados:**

| Curso | Matemáticas que suele suponer |
|---|---|
| Chemistry (regular / honors) | Algebra 1 aprobado; Algebra 2 en paralelo ayuda |
| Physics (regular / honors) | Algebra 1 y nociones de geometría; trigonometría básica en muchos cursos |
| AP Chemistry | Algebra 2; logaritmos para pH y equilibrio |
| AP Physics 1 y 2 | Álgebra y trigonometría (*algebra-based*) |
| AP Physics C | Cálculo diferencial e integral, previo o en paralelo (*calculus-based*) |

Esto confirma la importancia del pilar 3 y del subperfil A2: muchas dificultades en ciencias son matemáticas.

- **Unidades:** en la vida diaria se usa el sistema anglosajón (millas, libras, °F), pero los cursos de ciencias trabajan en SI. La conversión es una fuente frecuente de errores (código E04 del Error Log) y también un buen Science Hook (el ejemplo de 60 mph del punto 2.5).
- **Cifras significativas** (*significant figures*): en química de EE. UU. suelen calificarse con rigor. Los maestros de Forth deben dominarlas y aplicarlas como lo pide el maestro de la escuela.

---

## 4.3. Estándares de ciencias

### 4.3.1. NGSS y el Framework

- El **Framework for K-12 Science Education** (National Research Council, 2012) es la base conceptual; los **Next Generation Science Standards (NGSS)** (2013) lo traducen en estándares.
- **Adopción:** unos 20 estados más el Distrito de Columbia adoptaron las NGSS; alrededor de otros 24 usan estándares propios basados en el Framework. Los conteos encontrados son de 2021–2023: **por verificar** la cifra actual. Estados grandes como Texas (TEKS) y Florida tienen estándares propios.
- Los estándares dicen **qué** debe saber hacer el alumno, no **cómo** se enseña ni qué libro se usa. El currículo lo elige el distrito o la escuela.

### 4.3.2. Las tres dimensiones de las NGSS

| Dimensión | Contenido | Ejemplos para química y física |
|---|---|---|
| Ideas disciplinares centrales (DCI) | En ciencias físicas de high school: HS-PS1 Matter and Its Interactions; HS-PS2 Motion and Stability: Forces and Interactions; HS-PS3 Energy; HS-PS4 Waves and Their Applications | Estructura atómica, reacciones, leyes de Newton, conservación de la energía, ondas |
| Prácticas de ciencia e ingeniería (SEP) | 8 prácticas: hacer preguntas y definir problemas; desarrollar y usar modelos; planear y realizar investigaciones; analizar e interpretar datos; usar matemáticas y pensamiento computacional; construir explicaciones y diseñar soluciones; argumentar a partir de evidencia; obtener, evaluar y comunicar información | Diseñar un experimento, interpretar una gráfica, argumentar con CER |
| Conceptos transversales (CCC) | 7 conceptos: patrones; causa y efecto; escala, proporción y cantidad; sistemas y modelos de sistemas; energía y materia; estructura y función; estabilidad y cambio | Explicar por qué una reacción se acelera con la temperatura (causa y efecto) |

Las NGSS se enseñan a partir de **fenómenos** observables, lo que coincide con los Science Hooks del pilar 6.

### 4.3.3. Correspondencia entre los pilares de Forth y las prácticas NGSS

| Pilar de Forth (punto 2.2) | Prácticas NGSS relacionadas |
|---|---|
| 1. Comprensión conceptual | Desarrollar y usar modelos; construir explicaciones |
| 2. Razonamiento científico | Hacer preguntas; planear investigaciones |
| 3. Resolución matemática | Usar matemáticas y pensamiento computacional |
| 4. Datos | Analizar e interpretar datos |
| 5. Evidencia y argumentación | Argumentar a partir de evidencia; obtener, evaluar y comunicar información |
| 6. Aplicación cotidiana | Enseñanza a partir de fenómenos; diseñar soluciones |
| 7. Preparación de exámenes | Transversal (las pruebas estatales y AP evalúan las prácticas, no solo el contenido) |

Esta correspondencia es una propuesta de Forth. Sirve para explicar a los padres, en su propio lenguaje, que el trabajo de Forth está alineado con lo que la escuela evalúa.

### 4.3.4. Pruebas estatales

- La ley federal (ESSA) exige evaluar ciencias **una vez** en high school; en muchos estados esa prueba es de biología o de ciencias integradas, no de química ni física.
- **Excepción relevante: Nueva York.** Los Regents Exams de química y física se renovaron para alinearse con los estándares estatales de 2016; la primera aplicación de las nuevas versiones (*Physical Science: Chemistry* y *Physical Science: Physics*) estaba programada para junio de 2026, con documentos de NYSED que no coinciden en la fecha exacta. **Por verificar** si se aplicaron así y cómo convive la versión anterior.
- Para la mayoría de los alumnos de Forth, el peso real está en la **calificación del curso** y, si aplica, en el **examen AP**.

---

## 4.4. Evaluaciones externas

### 4.4.1. Mapa general

| Evaluación | Qué es | Quién la presenta | Papel de Forth |
|---|---|---|---|
| Exámenes escolares | Quizzes, unit tests, midterms y finals del curso | Todos | Núcleo del servicio (A y B) |
| Prueba estatal de ciencias | Requisito estatal; contenido según el estado | Según estado | Apoyo puntual (por ejemplo, Regents en NY) |
| AP Chemistry / AP Physics | Examen del College Board al final del curso AP, en mayo; puntuación de 1 a 5; puede dar crédito universitario según la institución | Alumnos de cursos AP (o autodidactas) | Preparación disciplinar completa (B4) |
| SAT | Prueba de admisión digital: Reading and Writing y Math | Alumnos de 11.º y 12.º que solicitan college (o según el estado, como prueba escolar) | Solo apoyo indirecto (matemáticas y lectura de datos), **no** preparación SAT mientras no se confirme el servicio |
| ACT | Prueba de admisión: English, Math, Reading y Science opcional | Alternativa al SAT | Igual que SAT; la sección de Science es la más cercana a Forth |
| PSAT/NMSQT | Versión previa del SAT, normalmente en octubre de 11.º; da acceso al programa National Merit | 10.º y 11.º | Fuera del alcance |
| IB Chemistry / Physics | Exámenes finales del programa IB | Alumnos IB | Por decidir |

Los AP no son exámenes de admisión: miden el dominio de un curso. El SAT y el ACT sí se usan en admisión, pero no son pruebas de ciencias.

### 4.4.2. Exámenes AP de química y física (verificar cada ciclo)

Para mayo de 2026, el College Board describe AP Chemistry, AP Physics 1 y AP Physics C: Mechanics como exámenes **híbridos digitales** (el cambio empezó en 2025 según guías de terceros; **por verificar** Physics 2 y C: E&M): la sección de opción múltiple se responde en la aplicación Bluebook y las preguntas abiertas se ven en Bluebook pero **se contestan a mano** en un cuadernillo de papel.

| Examen | Opción múltiple | Respuesta abierta (FRQ) | Notas |
|---|---|---|---|
| AP Chemistry | 60 preguntas, 90 min, 50 % | 7 preguntas, 105 min, 50 %: 3 largas (10 pts c/u) y 4 cortas (4 pts c/u) | Formato confirmado en el College Board para 2026. 9 unidades, de estructura atómica a electroquímica |
| AP Physics 1: Algebra-Based | 40 preguntas, 80 min, 50 % | 4 preguntas, 100 min, 50 %: una de cada tipo (rutinas matemáticas, traducción entre representaciones, diseño y análisis experimental, traducción cualitativa/cuantitativa) | Curso revisado en 2024–25: 8 unidades, incluye **fluidos** (antes en Physics 2). Hubo aclaraciones para mayo de 2026; terceros reportan cambios de número de preguntas y tiempos para 2027: **por verificar** |
| AP Physics 2: Algebra-Based | Mismo esquema que Physics 1 según el rediseño de 2024–25 | Ídem | **Por verificar** en la página oficial. Unidades: termodinámica, electricidad, circuitos, magnetismo, óptica, ondas y física moderna |
| AP Physics C: Mechanics | 40 preguntas, 80 min, 50 % (2026) | 100 min, 50 % | El College Board anunció cambios en número de preguntas y tiempos **a partir de mayo de 2027**: **por verificar** las cifras nuevas |
| AP Physics C: Electricity and Magnetism | Formato análogo a C: Mechanics | Ídem | **Por verificar** |

**Calendario AP 2027** (página de alumnos del College Board, consultada el 17 dic 2026): exámenes entre el 3 y el 14 de mayo de 2027. Physics C: Mechanics el lunes 3 de mayo; Physics 1 y Physics C: E&M el miércoles 5; Physics 2 el jueves 6. Para Chemistry las fuentes no coinciden (3, 6 o 7 de mayo): **por verificar**. Las puntuaciones se publican normalmente en julio.

**Implicaciones pedagógicas de los AP:**

- **Práctica de FRQ escritas a mano** con el cuadernillo de muestra, no solo en pantalla. El maestro de Forth debe revisar procedimientos manuscritos (fotografía o pizarra).
- **Criterios oficiales de puntuación** (*scoring guidelines*) de FRQ anteriores, públicos en AP Central: son la base del banco de práctica que ya ofrece el servicio. Las preguntas de opción múltiple oficiales no se publican completas; se usan preguntas propias, señaladas como no oficiales (punto 2.9.6).
- **Prácticas científicas del curso:** AP Physics 1 evalúa tres prácticas (crear representaciones, rutinas matemáticas, cuestionamiento científico y argumentación) y AP Chemistry seis. Encajan con los pilares 2 a 5.
- **Ritmo del curso escolar:** el maestro AP de la escuela suele ir con prisa para terminar antes de mayo. Forth ayuda a consolidar lo visto, no a adelantar temas sin coordinación con el curso.

### 4.4.3. SAT y ACT (verificar cada ciclo)

| Prueba | Formato vigente | Relación con ciencias |
|---|---|---|
| SAT digital | Desde 2024, totalmente digital y adaptativo por módulos: Reading and Writing y Math, cada una con dos módulos; puntuación total de 400 a 1600. Las fuentes dan entre 2 h 14 min y 2 h 24 min, según se cuente o no el descanso | No tiene sección de ciencias, pero incluye textos con contexto científico, gráficas y tablas. Forth aporta matemáticas (pilar 3) e interpretación de datos (pilar 4) |
| ACT mejorado (*enhanced ACT*) | Desde 2025: English, Math y Reading forman la puntuación compuesta (1 a 36); **Science es opcional** y ya no cuenta en la compuesta. Unas 131 preguntas y 2 h 5 min sin Science; 171 preguntas y unas 2 h 45 min con Science. Con Science se obtiene además un *STEM score* | La sección opcional de Science evalúa interpretación de datos, diseño experimental y comparación de puntos de vista: pilares 2, 4 y 5. Algunos programas STEM podrían valorarla: **por verificar** caso por caso |

Fuente principal de estos datos: guías de terceros; no se confirmaron en act.org ni en collegeboard.org en esta revisión.

**Restricción de marca y marketing:** el documento maestro de marketing indica que no se debe anunciar preparación SAT/ACT, asesoría de admisión ni ensayos hasta confirmar que forman parte del servicio. Mientras tanto, Forth habla de «math and data skills that also support test readiness», no de «SAT prep».

---

## 4.5. Admisión universitaria: lo que conviene saber (y no prometer)

- **Qué pesa más:** en general, las calificaciones y el rigor de los cursos (llevar Honors o AP) son centrales en la admisión. Los exámenes, ensayos, actividades y cartas pesan distinto en cada institución.
- **Exámenes estandarizados:** la mayoría de las universidades siguen siendo *test-optional*, pero varias muy selectivas volvieron a exigir SAT o ACT (*test-required*). Según recopilaciones de terceros consultadas: seis de las ocho Ivy (Harvard, Yale, Brown, Dartmouth, Cornell y Penn) para el ciclo 2026–27, con Princeton y Columbia en 2027–28; también MIT, Caltech, Stanford, Georgetown y Johns Hopkins, y los sistemas públicos de Florida, Georgia y Tennessee, entre otros. **Por verificar** en la página oficial de cada institución antes de mencionarlo a una familia.
- **Créditos AP:** cada universidad decide si da crédito o colocación avanzada y con qué puntuación.
- **Carreras STEM:** suelen esperar química y física en el expediente; un buen desempeño en esos cursos es en sí mismo una señal para la admisión.

**Lo que Forth puede decir:** que fortalece las competencias y la preparación del alumno para sus cursos y evaluaciones. **Lo que no puede decir:** que garantiza notas, puntuaciones o admisiones (manual de marca, sección 7.4).

---

## 4.6. Inclusión, ajustes y reglas del entorno escolar

### 4.6.1. Ajustes para alumnos con discapacidad

- **IEP** (*Individualized Education Program*, bajo la ley IDEA) y **plan 504** (bajo la Sección 504 de la *Rehabilitation Act*) son los documentos con los que la escuela formaliza apoyos: más tiempo, pausas, lectura en voz alta, uso de calculadora, entre otros.
- **En exámenes del College Board** (AP, SAT) y del ACT, los ajustes no se heredan automáticamente: deben solicitarse y aprobarse por los procesos de cada organización, normalmente a través de la escuela. Forth no gestiona estas solicitudes, pero puede recordarlas a la familia con tiempo.
- Forth replica en sus sesiones los ajustes que la familia comparta voluntariamente y **no diagnostica** condiciones de aprendizaje ni de salud.

### 4.6.2. Alumnos que aprenden inglés

Alrededor de uno de cada diez alumnos de escuelas públicas de EE. UU. está clasificado como *English learner* (NCES; **por verificar** la cifra más reciente). En familias hispanohablantes, un maestro bilingüe de Forth puede aclarar un concepto en español. **Propuesta:** permitirlo como apoyo puntual, manteniendo el inglés como lengua del curso, de los materiales y de la evaluación.

### 4.6.3. Integridad académica

- Las escuelas tienen políticas de honestidad académica, y cada vez más políticas sobre el uso de inteligencia artificial.
- El manual de marca ya lo establece: Forth **no resuelve tareas escolares por el alumno** (sección 1.5). En la práctica, el maestro trabaja con problemas análogos y nunca entrega respuestas de trabajos que se califican.

### 4.6.4. Privacidad y menores

La regulación aplicable a un servicio privado de tutoría con menores (leyes estatales de privacidad de datos de estudiantes, COPPA para menores de 13 años, grabación de sesiones, verificación de antecedentes) está en manos de la revisión legal pendiente (tabla «Políticas pendientes»). FERPA regula a las escuelas, no directamente a Forth, pero afecta a la información escolar que la familia decida compartir.

---

## 4.7. Logística: horarios y calendario

### 4.7.1. Zonas horarias

México eliminó el horario de verano en 2022 (salvo zonas fronterizas); la Ciudad de México está en UTC−6 todo el año. EE. UU. adelanta el reloj del segundo domingo de marzo al primer domingo de noviembre.

| Zona de EE. UU. | Diferencia con CDMX (noviembre–marzo) | Diferencia con CDMX (marzo–noviembre) |
|---|---|---|
| Eastern (Nueva York, Florida) | +1 h | +2 h |
| Central (Texas, Illinois) | 0 h | +1 h |
| Mountain (Colorado) | −1 h | 0 h |
| Arizona (sin horario de verano) | −1 h | −1 h |
| Pacific (California) | −2 h | −1 h |

Las sesiones serán sobre todo después de clases (aprox. de 3:30 a 9:00 p. m., hora local del alumno) y en fines de semana. **Propuesta:** guardar los horarios en la hora del alumno y mostrar la conversión al maestro; revisar los cambios de horario de marzo y noviembre, cuando se descuadran las citas recurrentes.

### 4.7.2. Calendario anual de Forth (propuesta)

| Periodo | Qué pasa en la escuela | Foco de Forth |
|---|---|---|
| Agosto–septiembre | Inicio de curso | Diagnóstico y planes; alumnos que arrastran lagunas del año anterior |
| Octubre–noviembre | Primeros exámenes y boletas | Regularización (A) tras las primeras notas |
| Diciembre–enero | Midterms o finals de semestre | Repasos intensivos |
| Febrero–abril | Segundo semestre; preparación AP | Ciclos regulares; arranque de preparación AP |
| Mayo | Exámenes AP (dos primeras semanas) y finals | Sesiones de repaso y simulación |
| Junio–agosto | Verano | Regularización, cursos de verano y preparación anticipada del siguiente curso |

---

## 4.8. Implicaciones para el diseño de Forth

### 4.8.1. Catálogo inicial de cursos

| Materia | Niveles que atiende Forth | Observación |
|---|---|---|
| Chemistry | Regular, Honors, AP Chemistry | Confirmado en el handoff |
| Physics | Regular, Honors, AP Physics 1, 2 y C | El handoff menciona AP Physics 1, 2 y C; C requiere maestros con dominio de cálculo |
| IB, dual enrollment, SAT/ACT | No por ahora | Decisión pendiente de Rafael y Luis |

### 4.8.2. Información que se recoge del contexto escolar

Se añade al cuestionario de ingreso (punto 1.9) y al Student Academic Profile (punto 1.10):

| Dato | Para qué |
|---|---|
| Estado, distrito y nombre de la escuela | Estándares y calendario |
| Nombre y nivel exacto del curso (por ejemplo, «Honors Chemistry») | Programa, ritmo y profundidad |
| Programa o temario del curso (*syllabus*), libro o plataforma | Seguir el orden y la notación de la escuela |
| Calificación actual y fechas de próximos exámenes | Prioridades y urgencia |
| Políticas relevantes: retakes, crédito parcial, uso de calculadora | Estrategia de preparación |
| Examen externo previsto (AP, Regents, etc.) y fecha | Plan de preparación |
| Ajustes IEP/504 (opcional) | Accesibilidad |
| Zona horaria y disponibilidad | Agenda |
| Acceso a ejemplos de exámenes o tareas ya calificadas (opcional) | Diagnóstico de errores reales |

### 4.8.3. Reglas pedagógicas que se desprenden

1. **El curso real manda.** El plan de Forth sigue el temario, el orden y la notación del curso del alumno; los estándares sirven de marco cuando el temario no está disponible.
2. **Precisión antes que velocidad, y formato antes del examen.** Las etapas del punto 2.9.9 terminan con el formato vigente del examen objetivo, verificado ese mismo ciclo.
3. **Lenguaje de la escuela.** Los materiales y reportes usan los términos que la familia conoce: *unit test*, *GPA*, *FRQ*, *lab report*, *sig figs*, *honors*.
4. **Formación de maestros en el contexto estadounidense** (tema 5 de la formación del punto 3.11.2): sistema escolar, calificaciones, AP, unidades, cifras significativas y horarios.

### 4.8.4. Glosario docente inicial (inglés – español)

| Término | Significado para el maestro de Forth |
|---|---|
| Freshman / Sophomore / Junior / Senior | Alumno de 9.º / 10.º / 11.º / 12.º |
| GPA (weighted / unweighted) | Promedio en escala de 4.0, con o sin ponderación por Honors y AP |
| Honors | Curso de mayor nivel que el regular |
| AP / AP credit | Curso y examen avanzados; posible crédito universitario |
| Unit test / quiz / midterm / final | Examen de unidad / examen corto / parcial de medio periodo / examen final |
| Lab report | Reporte de laboratorio |
| FRQ (free-response question) | Pregunta de respuesta abierta |
| Scoring guidelines / rubric | Criterios oficiales de calificación |
| Partial credit / retake / extra credit | Crédito parcial / repetir examen / puntos extra |
| Sig figs (significant figures) | Cifras significativas |
| Dimensional analysis | Análisis dimensional (factores de conversión) |
| IEP / 504 plan | Planes formales de apoyo escolar |
| Syllabus | Programa o temario del curso |
| Test-optional / test-required | Admisión sin o con obligación de SAT/ACT |

---

## 4.9. Coherencia con la marca

| Elemento del manual | Aplicación en el contexto estadounidense |
|---|---|
| Transparency | Informar con exactitud lo que es un AP, un SAT o un ACT y lo que Forth hace y no hace en cada uno |
| Progress | Reportar progreso en términos que la familia entiende (unit tests, notas del curso, FRQ practicadas) |
| Lenguaje prohibido (7.4) | Nada de «Guaranteed college admission», «Don’t fall behind» ni «Fix your bad grades», tampoco al hablar de exámenes |
| Público principal: padres | Hablar del sistema que conocen (GPA, honors, AP, portal escolar) |
| Público secundario: alumnos | «Your future. Your pace.»: respetar su curso y su ritmo |
| Future readiness | Preparar para el siguiente curso y para el college, sin prometer resultados |

---

## 4.10. Decisiones abiertas

| Decisión | Quién |
|---|---|
| ¿Se atiende AP Physics C (requiere maestros con cálculo)? | Luis |
| ¿Se atiende IB? | Rafael y Luis |
| ¿Se ofrecerá preparación SAT/ACT o solo apoyo indirecto? | Rafael |
| ¿Se permite apoyo puntual en español a alumnos bilingües? | Luis |
| Estados prioritarios para anuncios y para alinear materiales (por ejemplo, Texas, Florida, Nueva York, California) | Rafael |
| ¿Se piden ejemplos de exámenes calificados a las familias? (privacidad) | Rafael y revisión legal |

Siguiente paso: punto 5, diseño de materiales educativos.

---

## 4.11. Fuentes consultadas el 17 de diciembre de 2026

Oficiales:

- College Board, AP Chemistry Exam: https://apcentral.collegeboard.org/courses/ap-chemistry/exam y https://apstudents.collegeboard.org/courses/ap-chemistry/assessment
- College Board, AP Physics 1 Exam: https://apcentral.collegeboard.org/courses/ap-physics-1/exam
- College Board, AP Physics C: Mechanics Exam: https://apcentral.collegeboard.org/courses/ap-physics-c-mechanics/exam y https://apstudents.collegeboard.org/courses/ap-physics-c-mechanics/assessment
- College Board, AP Exam Dates: https://apstudents.collegeboard.org/exam-dates
- NYSED, High School Sciences y cronograma de estándares: https://www.nysed.gov/state-assessment/high-school-sciences y https://www.nysed.gov/sites/default/files/programs/curriculum-instruction/science-timeline.pdf
- NGSS: https://www.nextgenscience.org/
- National Research Council (2012), *A Framework for K-12 Science Education*: https://doi.org/10.17226/13165

De terceros (usar solo como orientación; verificar en la fuente oficial):

- ACT mejorado: https://magoosh.com/act/enhanced-act/ y https://www.kaptest.com/study/act/test-changes-2025/
- SAT digital: https://www.edisonos.com/digital-sat/structure y https://test-ninjas.com/sat-2026
- AP Physics 1 (cambios 2026–27): https://www.makon.ai/blog/ap-physics-1-exam-format/ y https://itutoronline.com/blog/ap-physics-1-exam-2027
- Adopción de NGSS: https://openscied.org/?p=69 y https://www.edreports.org/resources/article/data-snapshot-k-12-science-materials
- Universidades con exámenes obligatorios: https://www.deweysmart.com/admissions/test-policy-tracker y https://prepmaven.com/blog/applying/colleges-requiring-test-scores/

Pendientes de consultar en fuente oficial: act.org, collegeboard.org (SAT, SSD), página de AP Physics 2 y AP Physics C: E&M, NCES (English learners).

---

## Registro de versiones

- **v0.1 (17 dic 2026):** primera versión completa. Sustituye la nota preliminar del documento maestro. Incorpora la verificación de formatos AP, SAT y ACT y la articulación con el punto 3 y el manual de marca. Tras una revisión crítica se acotaron dos afirmaciones no confirmadas en fuente oficial (formato híbrido de los AP desde 2025 y quién presenta el SAT).
