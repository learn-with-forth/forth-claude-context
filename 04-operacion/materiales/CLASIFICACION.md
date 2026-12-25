# Forth: clasificación y códigos de los materiales

**Versión 1.1 | 24 de diciembre de 2026 | Documento interno de trabajo**

Cada hoja tiene un código único, impreso en su pie. Con ese código cualquiera la encuentra en el buscador, en GitHub o en Airtable.

## 1. Cómo leer un código

`CHEM-02.03-K1-PR`

| Parte | Significa | En el ejemplo |
|---|---|---|
| `CHEM` | Curso | Química |
| `02` | Unidad del temario | Atomic Structure |
| `03` | Tema dentro de la unidad | Isotopes and ions |
| `K1` | Kit: conjunto de piezas de ese tema | Primer kit |
| `PR` | Pieza | Practice |

El código puede acortarse: `CHEM-02.03` es el tema y `CHEM-02.03-K1` es el kit completo.

**Cursos**, con las mismas claves que los [temarios](../pedagogia/temarios/00-indice-y-convenciones.md): `MATH`, `CHEM`, `APCHEM`, `PHYS`, `AP1`, `AP2`, `APCM` y `APCE`. En los AP, el tema conserva la numeración del College Board (`APCHEM-3.4-K1-PR`).

## 2. Claves de pieza

| Clave | Pieza | Para | Fase | Idioma |
|---|---|---|---|---|
| `SL` | Diapositiva del hook (*slide*) | Maestro, en pantalla | Engage, Predict | Inglés |
| `HC` | Science Hook card | Alumno | Engage, Predict, Assess | Inglés |
| `AN` | Animación por pasos (v2.0), dentro de las Concept notes | Maestro, en pantalla | Explain | Inglés, con notas en español en la guía del maestro |
| `CN` | Concept notes | Alumno | Explain | Inglés |
| `VG` | Guía visual (v2.0) | Alumno | Explain, Apply | Inglés |
| `PR` | Practice | Alumno | Apply, Transfer | Inglés |
| `XT` | Exit ticket | Alumno | Assess | Inglés |
| `TG` | Guía del maestro (*teacher guide*) | Maestro | Todas | Español |
| `AK` | Clave de respuestas (*answer key*) | Maestro | Todas | Español e inglés |

`AN` y `VG` existen por ahora en las unidades 00 y 01 de `CHEM` y `PHYS`: ver [v2.0/LEEME.md](v2.0/LEEME.md). Todavía no aparecen en `CATALOGO.md` ni en `catalogo.csv`; sí en el buscador de `chem-v2.0.html` y `phys-v2.0.html`.

**Hojas compartidas,** que no pertenecen a un solo tema:

| Código | Hoja |
|---|---|
| `CHEM-EL` | Student Error Log del curso |
| `CHEM-02-HB` | Fichas de Science Hooks de la unidad 02 (*hook bank*) |

## 3. Reglas

1. **Un código no se reutiliza ni cambia.** Si un material se retira, su código se retira con él.
2. **La versión no va en el código.** Corregir una hoja sube su versión (`v1.0` → `v1.1`), y el código sigue igual. Los enlaces no se rompen.
3. **`K2` es otro kit del mismo tema,** no una corrección: por ejemplo, con otro hook para un alumno con otros intereses.
4. **Al enviar un archivo suelto,** nómbralo con el código y la versión: `CHEM-02.03-K1-PR_v1.0.pdf`.
5. **Las piezas `TG` y `AK` son internas.** No se envían al alumno ni a la familia.

El kit de la v0.1, `CHEM-GS-01`, ya se pasó al formato v1.0 como `CHEM-11.03-K1`. El prototipo se conserva como referencia de diseño.

## 4. Con qué se clasifica cada material

| Dato | Valores | De dónde sale |
|---|---|---|
| Curso, unidad y tema | Código | Temario |
| Pieza y audiencia | Tabla de la sección 2 | Clave de pieza |
| Nivel | Regular u Honors | Marca (H) del temario |
| Errores que trabaja | `E01`–`E10` | Guía del maestro del kit |
| Contexto del hook | Food & drinks, Space, Sports… | Kit |
| Sesiones estimadas | 0.5, 1, 1.5 | Temario |
| Estándar | NGSS | Temario |
| Estado | Planeado, Borrador, Revisado, Aprobado, Retirado | Ver abajo |

**Estados.** *Planeado*: tiene código, pero aún no tiene kit. *Borrador*: hecho, sin revisión científica. *Revisado*: lo aprobó un maestro de la materia. *Aprobado*: listo para usar con alumnos. *Retirado*: ya no se usa. Hoy el catálogo solo usa *Planeado* y *Borrador*.

## 5. Dónde buscar

| Lugar | Para qué |
|---|---|
| [`chem-v1.0/index.html`](chem-v1.0/index.html) | Buscar, filtrar, ver e imprimir. Se abre con doble clic |
| [`chem-v1.0/CATALOGO.md`](chem-v1.0/CATALOGO.md) | Ver la lista completa desde GitHub, sin descargar nada |
| [`chem-v1.0/catalogo.csv`](chem-v1.0/catalogo.csv) | Una fila por pieza, lista para importar en Airtable o Excel |

**El buscador** acepta código, tema, palabra clave o código de error, en inglés o en español y con o sin acentos: `densidad`, `isotopes`, `E04`, `CHEM-02.03-K1-PR`. Los filtros son unidad, pieza, error y estado.

**Enlace directo.** Cada hoja tiene el suyo. Cambia el punto por un guion: `index.html#CHEM-02-03-K1-PR`.

## 6. Cómo agregar un kit

1. Escribe el kit en `chem-v1.0/unidades/CHEM-UU.js`. Si la unidad es nueva, agrega su archivo a la lista del final de `index.html`.
2. Ejecuta `bash generar-catalogo.sh` en Git Bash, dentro de `chem-v1.0/`.
3. Revisa las hojas con `revisar.js`. Guía completa: [COMO-PRODUCIR.md](chem-v1.0/COMO-PRODUCIR.md).

El título, el objetivo y las sesiones salen del temario, así que no hay que escribirlos en el kit. No edites `catalogo.js`, `CATALOGO.md` ni `catalogo.csv` a mano: se sobrescriben.

## 7. Decisiones abiertas

| Decisión | Quién |
|---|---|
| Agregar la equivalencia con **TEKS**, el estándar de Texas. El piloto es en Dallas y Texas no usa NGSS | Luis |
| Crear en Airtable la tabla «Materiales» a partir de `catalogo.csv` | Rafael |
| Quién cambia el estado de un kit a *Revisado* y a *Aprobado* | Rafael y Luis |

## Registro de versiones

- **v1.0 (22 dic 2026):** códigos de curso a pieza, hojas compartidas, reglas, datos de clasificación y catálogo de química.
- **v1.1 (24 dic 2026):** dos claves de pieza nuevas, `AN` (animación) y `VG` (guía visual), de la v2.0 de los materiales.
