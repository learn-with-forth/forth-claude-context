# Newton & Co. Tutors: handoff para Claude Code

Resumen de la conversación de Claude (nov a dic 2026). Úsalo como contexto inicial o como CLAUDE.md del proyecto. El nombre «Newton & Co. Tutors» es provisional.

## 1. Qué es el negocio
- Asesorías 1:1 en línea de química y física (Chemistry, AP Chemistry, Physics, AP Physics 1, 2 y C) para alumnos de high school en EE. UU.
- Maestros de México con inglés fluido; clientes en EE. UU. que pagan en USD. Compradores: los padres.
- Socio: Luis (maestro). Rafael lleva leads, ventas, métricas y finanzas; Luis, maestros, sesiones y calidad (reparto sugerido).
- Marco de oferta: Alex Hormozi (ecuación de valor, Grand Slam Offer).

## 2. Oferta y precios (a validar con clientes piloto)
- Paquetes: 5 h $300 ($60/h), 10 h $550 ($55/h), 20 h $1,000 ($50/h). Pago por adelantado.
- Incluye: plan escrito, reporte semanal a padres, banco de práctica (FRQ anteriores con criterios), chat de dudas con respuesta en 24 h, sesión de repaso antes del examen.
- Garantía condicionada: si asiste a todo y hace la práctica y no mejora, 4 sesiones extra gratis. Falta revisión legal.
- Economía por paquete de 10 h (estimación propia): maestro ≈ $200 ($18-22/h), cobros y herramientas ≈ $25, operación ≈ $30, aportación ≈ $295 antes de ads.

## 3. Embudo y metas
- Embudo: ads (Meta, Google) y orgánico, imán de leads (diagnóstico gratis de 10 preguntas), clase de diagnóstico de 30 min, llamada de cierre, paquete, reporte semanal, renovación a la hora 7.
- Meta: utilidad neta de $10k al mes. Hitos: $2k, $5k, $7k, $10k, con ≈ 13, 26, 34 y 45 paquetes de 10 h al mes, 4, 7, 9 y 11 maestros.
- Criterios para subir ads: costo por lead ≤ $25, cierre diagnóstico a compra ≥ 30 %, costo por cliente nuevo ≤ $200.
- Calendario de 6 meses (nov 2026 a may 2027) cargado en Airtable. Las fechas pueden estar corridas, hoy es 6 dic 2026.

## 4. Stack y decisiones
- Base de gestión en Airtable. Cobros con Stripe. Agenda con Calendly (gratis, 1 evento). Correo con Mailchimp Standard. Automatización con Zapier. Landing en Webflow.
- Correcciones que hice durante la conversación: Airtable Free tiene tope de 1,000 registros por base; Mailchimp Free no incluye automatizaciones; SendFox (AppSumo) tiene quejas recientes de clientes de por vida, no recomendado como correo principal.
- Los lifetime deals de AppSumo ahorran poco (≈ $20/mes en el piloto) y sus herramientas no tienen conector con Claude.
- Reporte comparativo completo: https://claude.ai/artifact/BLgEiMDx2r5SXy2ogF7w8h
- Guía del maestro: https://claude.ai/artifact/VA9LfZqq4uerrNBXg6Lz9d

## 5. Lo construido (IDs para el conector de Claude Code)
### Airtable
- Base «Newton & Co. Tutors: Gestión»: appMavrUBNPawKt4T
- Tablas: Lanzamiento tbl0CiGT2Dq0ZZk7l, Maestros tblmoB2iAR26B9ZOY, Leads tblfIg29GZSO2wChn, Alumnos tblIw3x8kufKr3TDt, Políticas pendientes tblBr1upmublKsJkV, Métricas semanales tblokDffsTe8eCtN7, Hitos de utilidad tblsgA7A1MGdptOhT, Paquetes tblUjdkT29aTlRop3, Sesiones tblKcCcN2KpthGxkW
- Interfaz «Lanzamiento Newton & Co.»: pbdtdtdiQSQUVe3p7 (panel de lanzamiento, embudo de leads, diagnósticos, renovaciones, incorporación de maestros). Publicada.
- Fórmulas: horas restantes, % usado y alerta «Renovar» al 70 % en Paquetes; costo por lead, cierre (%), costo por cliente, utilidad neta y luz verde en Métricas.
- Pendiente: 3 filas vacías al inicio de Lanzamiento (de la tabla original). Faltaba el visto bueno de Rafael para borrarlas.
- Los estados de Lanzamiento siguen en inglés (Todo, In progress, Done); la API no permite editar opciones.

### Webflow
- Sitio «Landing Page»: 6af7b803c2731c0f0718251c; página Home: 6af7b804c2731c0f07182525.
- Landing en inglés con estilo de doodles, SIN publicar. Formulario «Free diagnostic request». Fuentes (Caveat, Patrick Hand, Nunito) cargadas con un embed en el body.
- Por revisar en el Designer: que los desplegables (grado, curso, zona horaria) conserven sus opciones; vista previa visual; responsive.

## 6. Pendientes
1. Automatizaciones (no construidas a propósito): formulario de Webflow a Leads en Airtable con aviso a Rafael y Luis; recordatorio al padre 24 h antes del diagnóstico; alerta de renovación; borrador del reporte semanal desde Sesiones.
2. Revisión legal: grabación de sesiones, verificación de antecedentes, protocolo de seguridad con menores, términos con padres y garantía, aviso de privacidad, contrato de maestros (no solicitación), pago al maestro, cancelaciones, estructura fiscal y registro del nombre. Todo está en la tabla Políticas pendientes.
3. Contratar 3 maestros piloto y 5-10 alumnos piloto con descuento a cambio de testimonio. No hay testimonios en la landing, solo reales cuando existan.
4. Confirmar antes de publicar la landing: precios, garantía («Terms apply»), proceso de selección de tutores (descrito como planeado) y chat de 24 h.
5. Invitar a Luis a la base de Airtable. Plan gratis: hasta 5 editores y 1,000 registros por base.
6. Conectar Meta Ads y Google Ads (conector Adspirer o Supermetrics) cuando se lancen los anuncios.

## 7. Para Claude Code
- Conecta los servidores MCP de Airtable y Webflow para seguir donde quedamos.
- Primer paso sugerido: construir la automatización formulario a Leads (Webflow a Airtable) y preguntar a Rafael si borra las 3 filas vacías.
- No publiques la landing ni envíes mensajes a terceros sin confirmación de Rafael.
