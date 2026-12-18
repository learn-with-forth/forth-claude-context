# Forth

Proyecto de tutorías 1:1 en línea de química y física (incluidas las AP) para alumnos de high school en EE. UU., con maestros de México. Antes se llamaba «Newton & Co. Tutors». Ese nombre sigue en el nombre de la base y de la interfaz de Airtable (hay que cambiarlos a mano), en la landing de Webflow (pendiente) y en el handoff original, que se conserva como histórico.

- Contexto completo: `00-contexto/handoff-original.md`
- Documento maestro (v0.2, 7 dic 2026): `00-contexto/documento-maestro-2026-12-07.md`. Reúne la planeación académica (perfil del estudiante, programas A/B, siete pilares; los puntos 3, 4 y 5 están en archivos aparte y el punto 6 sigue pendiente), el manual de marca conceptual V1.0 (*Go further, together.*) y los criterios para retomar el trabajo. Son propuestas por aprobar: no presentes como evidencia real los datos ilustrativos que incluye.
- Documento maestro de marketing (V1, 7 dic 2026): `02-marketing/estrategia/documento-maestro-marketing-v1-2026-12-07.md`. Cubre diagnóstico, competencia, público objetivo, naming, contenido, la campaña piloto de USD 100 y la landing; su Anexo A es el mismo manual de marca V1.0 del documento maestro (solo cambian las referencias visuales, que apuntan a PNG de `visuales/` no incluidos en el repo: usa las páginas del PDF original). También son propuestas por aprobar.
- Puntos 3 y 4 de la planeación, en `04-operacion/pedagogia/` (17 dic 2026), propuestas por aprobar:
  - `03-enfoque-pedagogico.md` (v0.2): metodologías, ciclo de acompañamiento, plantilla de sesión, sesión con examen próximo, clase de diagnóstico, diferenciación A/B, motivación, retroalimentación, accesibilidad, evaluación y coherencia con la marca.
  - `04-contexto-educativo-eeuu.md` (v0.1): sistema escolar, cursos, NGSS, formatos AP/SAT/ACT verificados el 17 dic 2026 (revisar cada ciclo), admisión, IEP/504, zonas horarias, calendario anual y glosario docente.
  - Cada archivo lleva un registro de versiones al final.
- Punto 5 (versión preliminar, 17 dic 2026), propuesta por aprobar: `04-operacion/pedagogia/05-diseno-de-materiales.md` (v0.1: principios, sistema visual de materiales, catálogo, ficha del banco de Science Hooks y decisiones abiertas) y su prototipo `04-operacion/materiales/forth-materiales-v0.1.html` (kit CHEM-GS-01 sobre el hook de la soda: diapositiva, Hook card, Concept notes, Practice, exit ticket, Error Log, guía del maestro en español y fichas del banco). El punto 6 sigue pendiente.
- Temarios de clase (v1.0 borrador, 17 dic 2026), propuesta por aprobar: `04-operacion/pedagogia/temarios/`. Índice y convenciones de códigos (`CURSO-UU.TT`; numeración CED en los AP) en `00-indice-y-convenciones.md`; siete temarios: MATH (herramientas matemáticas), CHEM, APCHEM, PHYS, AP1, AP2 y APCM/APCE, con 472 temas en total, objetivos *I can…*, sesiones estimadas, diferenciación A/B, errores con código E01–E10, Science Hooks y kits prioritarios. Los temarios AP deben verificarse contra la CED vigente antes de producir un kit.
- Tokens CSS de la marca (colores, tipografía, espaciado, radios): `02-marketing/marca/design-tokens.css`.
- Idioma de trabajo con Rafael: español. La landing y los materiales para clientes van en inglés.

## Reglas
- Instala las skills SOLO en este proyecto (`.claude/skills/`), nunca a nivel global (`~/.claude`).
- No publiques la landing ni envíes mensajes a terceros sin confirmación de Rafael.
- No borres registros de Airtable sin el visto bueno de Rafael.

## Carpetas
- `00-contexto/`: handoff, resúmenes y decisiones
- `01-estrategia/`: oferta, precios, garantía y metas
- `02-marketing/`: landing, anuncios, contenido y correos; `estrategia/` para planes de marketing y `marca/` para identidad y recursos de marca
- `03-ventas/`: guiones de llamada y clase de diagnóstico
- `04-operacion/`: maestros, alumnos, sesiones y reportes a padres
- `05-automatizaciones/`: flujos de Zapier, Webflow y Airtable
- `06-legal/`: términos, privacidad, contratos y políticas
- `07-finanzas/`: cobros, pagos a maestros y costos
- `08-metricas/`: KPIs semanales e hitos de utilidad
- `99-archivo/`: lo que ya no está vigente
- `.claude/skills/`: skills del proyecto

## IDs
- Airtable, base «Newton & Co. Tutors: Gestión»: appMavrUBNPawKt4T
- Webflow, sitio «Landing Page»: 6af7b803c2731c0f0718251c; página Home: 6af7b804c2731c0f07182525
