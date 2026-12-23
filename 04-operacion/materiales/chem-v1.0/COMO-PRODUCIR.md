# Cómo producir los kits de química

**22 de diciembre de 2026 | Guía de trabajo para continuar la v1.0**

Sirve para que cualquier persona o chat de Claude continúe con el mismo formato. Avance y temas pendientes: [CATALOGO.md](CATALOGO.md). Códigos: [CLASIFICACION.md](../CLASIFICACION.md). Diseño y criterios: [punto 5](../../pedagogia/05-diseno-de-materiales.md).

## Orden de trabajo, por unidad

1. Lee la unidad en el [temario](../../pedagogia/temarios/02-chemistry.md): contenidos, objetivos, errores típicos y Science Hooks sugeridos.
2. Usa como modelo `unidades/CHEM-02.js` y `unidades/CHEM-04.js`: ahí están la estructura completa de un kit y las ilustraciones.
3. Escribe `unidades/CHEM-UU.js` y agrega su `<script>` al final de `index.html`, antes de `kit.js`.
4. Ejecuta `bash generar-catalogo.sh`.
5. Revisa (sección «Revisión») y corrige.
6. Actualiza el avance en la sección 5.10 del punto 5 y en `CLAUDE.md`: unidades hechas, hooks nuevos y datos para la revisión científica.
7. Haz un commit por unidad o por tanda, si el usuario lo pide. **Pregunta siempre antes de hacer push.**

## Reglas de contenido

- **Alumno en inglés estadounidense,** claro y corto. **Guía en español.** Clave con respuestas en inglés.
- **Título, objetivo, sesiones y NGSS** salen del temario: no los repitas en el kit.
- **Un hook por tema,** de la vida diaria. Si es del banco 2.8.3, `isNew: false`. La ilustración y la diapositiva no deben delatar la respuesta.
- **Siete pasos** del SCIENCE Method en cada ejemplo, uno por renglón.
- **Practice:** 1 guiado, 2 con pista, 3 solo, y un transfer real (CER o columnas propias con `cols`).
- **Cifras significativas** correctas y datos plausibles. Recalcula cada resultado y cada opción del exit ticket.
- **Seguridad:** nada peligroso en casa. Lo riesgoso, solo en video.
- **Sin promesas ni miedo,** sin marcas comerciales y sin imágenes de terceros. Todas las ilustraciones son propias, en SVG.

## Medidas que caben en una hoja

| Parte | Límite práctico |
|---|---|
| `notes.idea` | 2 frases, unos 150 caracteres |
| `notes.words` | 3 a 5 términos, definiciones de menos de 45 caracteres |
| `notes.example.steps` | Menos de 85 caracteres cada uno |
| `notes.watch` | Unos 200 caracteres |
| Tabla de `notes.law` | 4 filas con encabezado, celdas cortas |
| `practice.p1.fill` | 3 renglones, máximo 3 espacios `___` por renglón |

## Detalles técnicos

- **Superíndices y subíndices:** escríbelos en Unicode (`O²⁻`, `H₂O`, `10⁻⁷`). `kit.js` los convierte en superíndices reales.
- **Notación nuclear:** función `nuc(a, z, s)` en `CHEM-02.js`. **Cajas de orbitales:** función `ob()` en `CHEM-04.js`.
- **Ilustraciones:** van en `window.ART`, con nombres que no se repitan entre unidades. Los textos usan `T(x, y, texto, atributos)`. Sobre la diapositiva el fondo es salvia: no uses `S` como único color de algo importante.
- **`box2`** es opcional. Si no lo pones, usa `say: [frase, frase]`.
- **Tabla para llenar:** en `p3`, deja las celdas vacías y `parts: []`.

## Revisión

1. En PowerShell, dentro de esta carpeta: `.\servir.ps1` y abre `http://127.0.0.1:8765/`.
2. Con la ventana a 1400 px o más, en la consola: `await import('/revisar.js'); await revisar('CHEM-05')`. Debe devolver `fallas: []`.
3. Mira a ojo cada ilustración nueva y al menos una hoja de cada tipo por unidad.
4. Imprime un kit a PDF y revísalo: hay fallas que solo se ven ahí. Con Edge: `msedge --headless=new --virtual-time-budget=6000 --no-pdf-header-footer --print-to-pdf=salida.pdf "http://127.0.0.1:8765/#CHEM-05-01"`.
5. Comprueba que a 390 px de ancho nada se desborde.

Python y Node no están instalados en el equipo donde se produjo: por eso todo funciona con Bash, PowerShell y el navegador.

## Página compartible

La página privada de claude.ai se actualiza con los mismos archivos (`index.html`, `kit.css`, `kit.js`, `catalogo.js` y `unidades/*.js`): https://claude.ai/artifact/HzExsqDhk99wxniNfDAPKh
