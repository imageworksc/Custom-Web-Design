# Custom Web Design — ImageWorks Creative

Landing page de servicios de diseño web, construida sobre el sistema visual del
home: <https://imageworksc.github.io/imageworks-home/>

Página estática sin dependencias ni framework. El marcado, los estilos y el
comportamiento van en tres archivos separados, con la tipografía junto a ellos.

La página principal no trae nav ni footer: es sólo el contenido, pensada para montarse
dentro del chrome del sitio.

Autor: **Sam Aponte**

El proyecto tiene dos páginas:

| Página | Dirección |
|---|---|
| Custom Web Design | <https://imageworksc.github.io/Custom-Web-Design/> |
| Try Before You Buy | <https://imageworksc.github.io/Custom-Web-Design/try-before-you-buy/> |

La primera tiene ocho secciones: hero, el porqué, cómo construimos (siete
pasos), Try Before You Buy, las tres formas de hacer una web, dirección, cierre
y preguntas. Las
secciones de lectura van en una columna de 720px; las que llevan un gráfico
ocupan todo el ancho.

## Uso

Abre [`index.html`](index.html) en el navegador. No hay servidor ni dependencias.

## Estructura

```
.
├── index.html           # Marcado — enlaza styles.css y app.js
├── styles.css           # Todos los estilos, en orden de cascada
├── app.js               # Todo el comportamiento
├── build.ps1            # Ensambla los tres archivos desde src/
├── fonts/               # Plus Jakarta Sans (subconjunto latin, variable)
├── images/              # La captura del hero y la homepage que se arma
├── embeds/              # La web del cliente que se reproduce en el hero
├── src/
│   ├── head.html        # <head>: meta, Open Graph, JSON-LD
│   ├── body.html        # Marcado de la página
│   ├── app.js           # El titular que se escribe, reveals, acordeones, la web del hero y las pausas de los dibujos
│   └── css/
│       ├── 01-tokens.css   # Paleta y escalas, tomadas del home
│       ├── 02-base.css     # Reset, tipografía, bandas, botones, utilidades
│       ├── 03-hero.css     # El hero y sus gradientes
│       └── 04-sections.css # Las demás secciones, responsive e impresión
└── try-before-you-buy/  # Segunda página, se edita directamente
    ├── index.html
    ├── styles.css
    ├── app.js
    └── img/
```

Los tres archivos de la raíz se generan: edita `src/`, no ellos.

Ninguna regla vive en el marcado — no hay atributos `style=` ni `<script>`
en línea. Lo que en el HTML era un `style` puntual está ahora en las utilidades
de espaciado de [`src/css/02-base.css`](src/css/02-base.css).

El JavaScript es ES2020: `const`/`let`, funciones flecha, `for…of`, spread y
`??`. No queda ningún `var`.

## Compilar

```powershell
pwsh -File build.ps1
```

Genera:

| Archivo | Para qué |
|---|---|
| `index.html` · `styles.css` · `app.js` | El entregable |
| `preview.artifact.html` | La misma página en un solo archivo, con el CSS, el JS y la tipografía incrustados, para el preview del artifact (no se versiona) |

## Sistema visual

Los valores salen del `styles.css` del home, no de una aproximación:

| Token | Valor |
|---|---|
| Navy / Azul / Verde | `#143c66` · `#1266b5` · `#80c34a` |
| Verde de texto | `#5c9a2e` |
| Texto / Apagado | `#1f2b3e` · `#5a6b82` · `#7d8ea1` |
| Bandas | `#ffffff` · `#f2f5f9` |
| Banda CTA | `linear-gradient(135deg, #1266b5, #0a2c4d)` + trama de puntos |
| Radio | `2px` — la esquina cuadrada de la marca |
| Sombra de tarjeta | `0 1px 3px / 0 14px 34px rgba(20,40,80,…)` |
| Easing | `cubic-bezier(.16, .84, .44, 1)` |

Tema claro único: no hay modo oscuro.

## Montarla en el sitio

Si el sitio pone una cabecera fija encima, sube a la vez `--anchor-offset` en
[`src/css/01-tokens.css`](src/css/01-tokens.css) y `ANCHOR_OFFSET` en
[`src/app.js`](src/app.js): son la misma medida — dónde se detiene un título al
saltar a su ancla — una para el navegador y otra para el scroll suave.

## Pendiente

- Confirmar la URL canónica en [`src/head.html`](src/head.html) — el deck la trae
  como marcador de posición y aquí está puesta a `/custom-web-design/`
- Completar la respuesta de precio en las preguntas: el texto recibido venía
  cortado después del primer párrafo
- Añadir `og:image` cuando exista la imagen
- Conectar el formulario de Try Before You Buy: hoy valida y muestra el
  agradecimiento, pero no envía los datos a ningún sitio

## Licencia

MIT. Ver [LICENSE](LICENSE).
