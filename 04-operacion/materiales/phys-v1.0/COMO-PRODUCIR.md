# Cómo producir los kits de física

**23 de diciembre de 2026 | Guía de trabajo para continuar la v1.0**

El formato, las reglas de contenido y los límites de texto son los mismos que en química: léelos en [chem-v1.0/COMO-PRODUCIR.md](../chem-v1.0/COMO-PRODUCIR.md). Aquí solo está lo que cambia. Avance: [CATALOGO.md](CATALOGO.md). Temario: [04-physics.md](../../pedagogia/temarios/04-physics.md). Hooks y datos por revisar: sección 5.11 del [punto 5](../../pedagogia/05-diseno-de-materiales.md).

## Qué cambia en física

- **Dibujo:** las ayudas están en `dibujo.js` (`window.DIB`): flechas de vectores (`arr`), cotas (`dim`), ejes (`axes`), curvas (`plot`, `wave`), resortes (`spring`), personas (`fig`), autos (`car`), piso (`ground`) y texto (`tt`, y `sb` para subíndices). Cada unidad toma las que necesita en su primera línea.
- **Fórmulas:** `LAW('…')` para la ecuación principal, `fr(a, b)` para fracciones, `sm('…')` para notas y `tab(encabezado, renglones)` para tablas.
- **Modelos para copiar:** `unidades/PHYS-01.js` (gráficas y ecuaciones) y `unidades/PHYS-00.js`.
- **Signos y ángulos:** di siempre qué sentido es positivo. En SVG, la *y* crece hacia abajo.
- **g = 9.8 m/s²** en todo el curso.
- **Columnas para llenar:** `hw(texto, ancho)` ya limita el ancho a `min(Npx, 16vw − 24px)`.
- **Seguridad:** electricidad de la red, láseres, alturas, proyectiles y mirar al Sol, solo en video, dibujo o simulación.

## Orden de trabajo

1. Escribe `unidades/PHYS-UU.js` y agrega su `<script>` en `index.html`, antes de `kit.js`.
2. Ejecuta `bash generar-catalogo.sh`.
3. En PowerShell: `.\servir.ps1`, y abre `http://127.0.0.1:8765/`.
4. En la consola del navegador, después de `await import('/revisar.js')`:

| Orden | Para qué | Ventana |
|---|---|---|
| `await revisar('PHYS-05')` | Hojas que se pasan de la página y textos cortados o encimados. Debe dar `fallas: []` | 1400 px o más |
| `claves('PHYS-05')` | Cada clave junto a su opción, y cuántas veces sale A, B, C y D | Cualquiera |
| `ilustraciones('PHYS-05')` | Todos los dibujos de la unidad en una pantalla | 1400 px o más |
| `await hojas('PHYS-05', ['CN', 'PR'])` | Las hojas lado a lado, para leerlas | 1400 px o más |
| `await movil('PHYS-05')` | Lo que se desborda en celular | 390 px |

5. Recalcula aparte cada resultado, coteja los datos reales en la web e imprime un kit a PDF.
6. Actualiza la sección 5.11 del punto 5, el índice de temarios y `CLAUDE.md`.

## Página compartible

La página privada de física en claude.ai usa `index.html`, `kit.css`, `dibujo.js`, `kit.js`, `catalogo.js` y `unidades/*.js`: PAGINA_PENDIENTE
