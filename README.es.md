Languages: [English](README.md) | [Български](README.bg.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Русский](README.ru.md)

# LeadPredictor

Una calculadora del embudo de ventas. Introduce el objetivo de ingresos, el valor medio del pedido y las tasas de respuesta para calcular cuántos **prospectos**, **clientes potenciales** y **clientes** necesitas. El resultado también se muestra en un gráfico mensual.

**Demo en vivo:** [lead-predictor-didi.netlify.app](https://lead-predictor-didi.netlify.app)

Está creada con HTML, CSS y JavaScript sin frameworks ni instalaciones.

## Archivos

| Archivo | Contenido |
|---|---|
| `index.html` | Estructura de la página |
| `styles.css` | Estilos y diseño adaptable |
| `script.js` | Cálculos, gráfico y eventos |

## Cómo ejecutarla

Abre `index.html` en un navegador. Los tres archivos deben estar en la misma carpeta. La fuente Montserrat del logotipo se carga desde Google Fonts; sin conexión a internet se usa una fuente alternativa.

## Cómo se calcula

1. **Clientes** = Ingresos ÷ Valor medio del pedido
2. **Clientes potenciales** = Clientes × 100 ÷ Tasa de respuesta de clientes potenciales (%)
3. **Prospectos** = Clientes potenciales × 100 ÷ Tasa de respuesta de prospectos (%)

Todos los resultados se redondean hacia arriba a personas enteras.

Ejemplo: 10.000 ÷ 1.000 = **10** clientes; 10 × 100 ÷ 40 = **25** clientes potenciales; 25 × 100 ÷ 20 = **125** prospectos.

Los porcentajes de las tarjetas se calculan respecto al total de prospectos (125 → 100%, 25 → 20%, 10 → 8%).

## Gráfico

- La duración de la campaña se convierte a meses dividiendo los días transcurridos entre 30.4375 y redondeando al mes entero más cercano, con un mínimo de 1.
- El gráfico muestra hasta 12 periodos acumulativos. Los valores aumentan uniformemente hasta alcanzar los totales: para el periodo *m* de *n*, el valor es el total × *m* ÷ *n*, redondeado a una persona entera.
- Colores de las barras: los clientes usan el tono más claro, los clientes potenciales uno más oscuro y los prospectos el más oscuro.
- Al pasar el cursor o tocar el gráfico aparece una descripción emergente.

## Controles

| Campo | Cuándo se recalcula |
|---|---|
| Ingresos totales, Valor medio del pedido | Al salir del campo: hacer clic fuera, Tab o Enter |
| Inicio de campaña, Fin de campaña | Inmediatamente |
| Tasa de respuesta de clientes potenciales, Tasa de respuesta de prospectos (1–100%) | Inmediatamente al arrastrar |
| Idioma (inglés, búlgaro, alemán, español, ruso) | Cambia las etiquetas mediante un selector visual con banderas SVG |
| Moneda (USD, EUR, BGN, GBP, RUB) | Cambia el símbolo de los campos |

La moneda solo se usa como símbolo en los campos; los importes no se convierten.

El selector de idioma muestra banderas SVG de Estados Unidos (inglés), Bulgaria (búlgaro), Alemania (alemán), España (español) y Rusia (ruso).

## Diseño adaptable

| Ancho | Diseño |
|---|---|
| más de 860 px | Panel lateral, gráfico y tres tarjetas en paralelo |
| hasta 860 px | Panel de entrada en dos columnas sobre el gráfico y tarjetas en una fila debajo |
| hasta 600 px | Menos espacio, texto del gráfico más grande y tarjetas apiladas |
| hasta 420 px | Campos de entrada en una sola columna |

## Estructura de `script.js`

- `calc()` — fórmulas y número de meses
- `render()` — actualiza cifras, porcentajes, controles deslizantes y gráfico
- `niceStep()` — intervalo del eje del gráfico
- `tip()` — descripción emergente al pasar el cursor
- `lang()` / `updateLanguagePicker()` / `flagSvg()` — traducciones de la interfaz y selector de banderas SVG
- `cs()` — símbolo de moneda

## Limitaciones conocidas

- Probado solo en Chromium. No se ha comprobado en Firefox ni Safari.
- Los campos de fecha usan el formato del navegador, no `08-May-2026`.
- Los espacios y colores se ajustaron visualmente a partir de una captura, no midiendo cada píxel.
