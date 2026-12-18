# Forth — Temarios de clase: índice y convenciones

**Planeación académica y pedagógica | Versión 1.0 (borrador para revisión) | 17 de diciembre de 2026 | Documento interno de trabajo**

Temarios desglosados por curso, preparados para la versión 1.0 de los materiales (punto 5). Desarrollan el catálogo de contenidos del pilar 1 (punto 2.3 del [documento maestro](../../../00-contexto/documento-maestro-2026-12-07.md)) para cada curso que atiende Forth según el [punto 4.8.1](../04-contexto-educativo-eeuu.md).

---

## 1. Para qué sirven

Forth enseña **el curso real del alumno** (principio 9 del [punto 3](../03-enfoque-pedagogico.md)). Por eso estos temarios **no son un programa obligatorio** que se imparte de principio a fin. Son el mapa común de Forth para:

1. **Mapear el *syllabus* de la escuela:** cada tema del curso del alumno se traduce a un código de Forth.
2. **Diagnosticar por tema:** el diagnóstico (puntos 1.9 y 3.3) marca cada tema como dominado, en proceso o no visto.
3. **Producir materiales:** cada kit del punto 5 se ancla a un tema de estos temarios.
4. **Seguir el dominio:** el criterio de dominio (punto 3.10.2) se registra por código de tema (tabla Sesiones de Airtable, punto 3.10.4).
5. **Planear el paquete:** estimar cuántas sesiones necesita un alumno según los temas pendientes.

---

## 2. Archivos

| Archivo | Curso | Código | Unidades | Temas | Sesiones est. (curso completo) |
|---|---|---|---:|---:|---:|
| [01-math-toolkit.md](01-math-toolkit.md) | Herramientas matemáticas para química y física (apoyo transversal, subperfil A2) | `MATH` | 10 | 28 | según necesidad |
| [02-chemistry.md](02-chemistry.md) | Chemistry (regular y honors) | `CHEM` | 19 | 100 | 95–126 |
| [03-ap-chemistry.md](03-ap-chemistry.md) | AP Chemistry | `APCHEM` | 9 | 91 | 84–106 + examen |
| [04-physics.md](04-physics.md) | Physics (regular y honors) | `PHYS` | 17 | 94 | 81–112 |
| [05-ap-physics-1.md](05-ap-physics-1.md) | AP Physics 1: Algebra-Based | `AP1` | 8 | 43 | 44–61 + examen |
| [06-ap-physics-2.md](06-ap-physics-2.md) | AP Physics 2: Algebra-Based | `AP2` | 7 | 47 | 43–57 + examen |
| [07-ap-physics-c.md](07-ap-physics-c.md) | AP Physics C: Mechanics y C: Electricity and Magnetism (atenderlos depende de la decisión 4.10) | `APCM` · `APCE` | 7 + 6 | 40 + 29 | 39–54 y 32–44 + examen |
| **Total** | | | **83** | **472** | |

Todos los archivos están en **v1.0 borrador**: completos, pero pendientes de revisión científica (sección 7).

**Cómo leer las sesiones.** Un paquete de 10 horas no cubre un curso: cubre los temas que el diagnóstico marca como pendientes. Por ejemplo, un alumno de Chemistry que necesita estequiometría (`CHEM-09.03`, `CHEM-12.01`–`12.04`) suma unas 6–7 sesiones según este temario.

IB, dual enrollment y SAT/ACT quedan fuera, como decidió provisionalmente el punto 4.8.1.

---

## 3. Estructura común

Cada temario se organiza en **curso → unidad → tema (clase) → contenidos**.

### 3.1. Encabezado de cada unidad

- **Alineación:** expectativas de desempeño NGSS (HS-PS1 a HS-PS4) en los cursos regulares y honors; unidades y temas de la *Course and Exam Description* (CED) del College Board en los AP.
- **Peso en el examen** (solo AP), según la CED.
- **Prerrequisitos:** códigos de otras unidades o del `MATH` toolkit.
- **Sesiones estimadas:** horas de 60 minutos para cubrir la unidad completa con un alumno que parte de cero en ella. Son **propuesta**: sirven para planear paquetes, no para cobrar ni prometer.

### 3.2. Tabla de temas

| Columna | Contenido |
|---|---|
| Código | `CURSO-UU.TT` (por ejemplo `CHEM-11.03`). En los AP se conserva la numeración de la CED (por ejemplo `APCHEM-7.9`) para que el maestro de la escuela y el de Forth hablen del mismo tema |
| Tema (clase) | Nombre en inglés, como aparece en los *syllabus* estadounidenses |
| Contenidos desglosados | En español, con los términos clave en inglés entre paréntesis o en cursiva. **(H)** marca contenidos solo de honors |
| Objetivos para el alumno | Frases *I can…* en inglés, listas para copiarse en los materiales |
| Ses. | Sesiones estimadas del tema |

Un **tema** equivale, en promedio, a una o dos sesiones. Un tema puede trabajarse en una sesión parcial junto con otro.

### 3.3. Cierre de cada unidad

- **Ecuaciones clave** de la unidad.
- **Diferenciación A/B:** qué priorizar en el Programa A (regularización) y qué ampliar en el Programa B (fortalecimiento) y honors.
- **Errores típicos** con su código del Student Error Log (E01–E10, punto 2.9.8). Las ideas erróneas conceptuales van como E02.
- **Science Hooks:** del banco del punto 2.8.3 cuando existen; los marcados *nuevo* son propuestas para ampliar el banco hacia los 100 ganchos.
- **Kits:** kits existentes (punto 5) o prioritarios.

---

## 4. Códigos y relación con los kits

- **Código de tema:** `CURSO-UU.TT`. Unidad y tema con dos dígitos en los cursos regulares (`CHEM-02.04`); numeración CED en los AP (`APCHEM-3.4`, `AP1-2.5`).
- **Código de kit (punto 5.4):** `MATERIA-TEMA-NN`, por ejemplo `CHEM-GS-01`. Se mantiene. Cada kit declara además el código de tema al que pertenece, en su pie y en la guía del maestro.
- **Propuesta para la v1.0 de materiales:** que los kits nuevos usen directamente el código de tema más un número de kit (`CHEM-11.03-K1`). Así el kit, el temario y el registro de dominio comparten clave. Decisión abierta (sección 7).

**Kits existentes y su tema:**

| Kit | Tema | Observación |
|---|---|---|
| CHEM-GS-01 (soda, solubilidad de gases) | `CHEM-11.03` Factors affecting solubility | Conexión AP: `APCHEM-7.1`, `APCHEM-7.9` (equilibrio y Le Châtelier) |
| PHYS-PM-01 (baloncesto, previsto) | `PHYS-02.03` Projectile motion | Conexión AP: `AP1-1.5` |
| `CHEM-00.01-K1` a `CHEM-01.05-K1` (v1.0, 17 dic 2026) | `CHEM-00.01`–`CHEM-00.05` y `CHEM-01.01`–`CHEM-01.05` | Primeros 10 temas de química, en [`materiales/chem-v1.0/`](../../materiales/chem-v1.0/index.html); usan provisionalmente el código `CURSO-UU.TT-K1` |

---

## 5. Cómo se usa un temario con un alumno (propuesta)

1. **Antes de la hora 1:** con el *syllabus* de la escuela, el maestro marca los códigos de Forth que cubre el curso y su orden. Si no hay syllabus, usa el temario como referencia y lo ajusta a lo que el alumno ha visto.
2. **Diagnóstico:** marca cada tema relevante como *Not yet seen* · *Developing* · *Secure* (dominado según 3.10.2).
3. **Plan escrito (3.3.1):** prioriza los temas *Developing* que bloquean a los siguientes (prerrequisitos) y los del próximo examen.
4. **Sesiones:** cada sesión registra el código o los códigos trabajados.
5. **Revisión de la hora 7 y cierre:** el avance se reporta como temas que pasaron a *Secure*, en lenguaje de la escuela (punto 3.8.3).

---

## 6. Fuentes y nivel de certeza

- **Cursos regulares y honors:** secuencia y contenidos habituales en EE. UU., alineados con las NGSS (https://www.nextgenscience.org/) y con libros abiertos de referencia (OpenStax *Chemistry 2e* y *Physics*, https://openstax.org/). No existe un temario nacional: cada distrito decide orden y profundidad.
- **Cursos AP:** organización de unidades y temas de las CED del College Board (https://apcentral.collegeboard.org/). La numeración de temas de AP Chemistry sigue la CED publicada para el examen desde 2020; el College Board ha publicado revisiones y aclaraciones posteriores. Las CED de AP Physics 1, 2 y C se rediseñaron para el curso 2024–25. **Por verificar** cada tema contra la CED vigente antes de producir un kit AP; los pesos por unidad son los de la CED consultable y pueden cambiar.
- Ninguna estimación de sesiones ha sido validada con alumnos.

---

## 7. Decisiones abiertas

| Decisión | Quién |
|---|---|
| Aprobar la convención de códigos de tema y la propuesta de código de kit `CURSO-UU.TT-Kn` | Rafael y Luis |
| Revisión científica de cada temario por un maestro de la materia | Luis |
| Verificación de los temarios AP contra las CED vigentes (y fecha de verificación en cada archivo) | Luis |
| Orden de producción de kits (la sección «Kits prioritarios» de cada temario es una propuesta) | Luis |
| Crear en Airtable una tabla «Temas» con estos códigos para el registro de dominio | Rafael |
| Atender AP Physics C (decisión 4.10) | Luis |

---

## Registro de versiones

- **v1.0 borrador (17 dic 2026):** índice, convenciones y siete temarios (MATH, CHEM, APCHEM, PHYS, AP1, AP2, APCM/APCE).
