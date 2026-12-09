# 21st por secciones para el rediseño de Since (home y servicio de redes)

Fecha: 2026-12-09 · Autor: web-jekyll (modo UI, UX y conversión, lector) · Orden: `~/dev/claude-personal/planes/2026-12-09-since-remodelacion-tema-compartido-keywords-de-mexico-y-21st.md`, casilla 5.
Método: bloque «Cómo se usa 21st en un rediseño» de `interactividad-wow-seo`. La lista de secciones sale de `index.html` y `_servicios/administracion-redes-sociales.html` (la web publicada), no de las maquetas del rediseño. Búsqueda con `search` por sección y tipo de negocio, miniaturas y video de los que tienen movimiento, código con `get_component` de los elegidos.

Prototipo: `_plans/material/capturas-diseno/21st/prototipo.html` + `21st.css` + `21st.js` (se sirve con cualquier servidor estático desde `~/dev/sitios`; enlaza `since-tema/assets/tema/tema.css`). Capturas en la misma carpeta: `1440-01..06-*.webp` y `390-01..06-*.webp` (412 KB en total).

Nota: `since-web/_plans/material/capturas-diseno/muestra-paleta.html` no existe en este equipo (la carpeta `capturas-diseno` se creó con este trabajo). No se pudo comparar con la muestra que no convenció; el prototipo parte de la paleta fija de la orden.

## 1. Lo que no se pudo estudiar a fondo

- 28280 (Agency Hero): `get_component` solo trae el contenedor; `HeroSection`, `Header` y `BrandSlider` no vienen incluidos. De ese hero se toma la composición (aura suave, CTA con avatares y estrellas, logos debajo), no la animación.
- 19070 (Advanced Stats): las animaciones están en `TimelineAnimation` y `ClippedAreaChart`, no incluidos. Solo se ve hover.
- 29522 (Marketing Hero, ya referencia del tema): el H1 es estático; solo se mueve `HoverBg` (spotlight con ratón), tampoco incluido. Es el foco de luz del hero del tema, que ya es firma registrada de since-mexico: no se repite.
- 44515 (3D Stacked Cards): secuestra la rueda con `preventDefault` y usa GSAP. Descartado.
- Las fichas de los componentes las estudió un subagente de lectura que devolvió tiempos, curvas y propiedades citados del código; no se verificaron una por una contra el código fuente.

## 2. Tabla por sección

KB = gzip estimado de CSS de movimiento y JS que se añaden sobre lo que ya trae `tema.css` (el CSS del prototipo completo, con las 6 secciones y su maquetación, pesa 3,9 KB gzip y el JS 0,2 KB). «Clases del tema» = lo que se reutiliza; «nuevo» = lo que falta.

### Home (`index.html`)

| Sección actual | Qué falla hoy | Referencia 21st | Qué mejora | Estructura nativa (HTML y clases) | Animación replicada | KB | Veredicto |
|---|---|---|---|---|---|---|---|
| Cabecera (logo, menú, CTA) | La maqueta anterior ya tiene barra con logo y CTA en contorno y menú que se oculta | [Hide On Scroll 23532](https://21st.dev/@ddoemonn/components/hide-on-scroll) | Nada nuevo: ya existe en `tema.js`. Del original sirven los umbrales: oculta tras 14 px hacia abajo, muestra tras 10 px hacia arriba, zona fija de 24 px arriba, fija con foco dentro | `.cabecera`, `.cabecera__barra`, `.menu` (sin cambios) | Resorte (stiffness 150, damping 27) en el original; nativo: `transition: translate .25s var(--curva)` sobre `data-oculto`, JS ya existente | 0 | Sin cambio; comparar umbrales del `tema.js` con los 14/10 px |
| Hero | H1 largo sin jerarquía; foto del equipo sin relación con el texto; hoy hay muchos CTA a la vez | [Product Hero with Demo Panel 26630](https://21st.dev/@felipemenezes098/components/hero-14) y composición de [Agency Hero 28280](https://21st.dev/@shadcnspace/components/hero-01) | H1 con keyword, una frase con el diferencial, un solo CTA sólido, microgarantía, foto debajo del texto y partners en franja plata. Sin píldora antes del H1 | `.hero.hero--centro`, `.hero__texto`, `.cta`, `.cta__garantia`, `.boton`; nuevo: `.hero__foto`, `.logos` | Entrada escalonada: cada bloque `opacity 0→1`, `translate 12px→0`, `blur(6px)→0`, 0,5 s, `cubic-bezier(.22,1,.36,1)`, 0,1 s entre bloques, foto 0,6 s. Técnica: `transition` + `@starting-style`. Es el original (`whileInView`, once) pasado a carga porque el hero se ve de entrada | 0,3 | Adoptar. Apoyo 1 |
| Diferenciales numerados («Qué nos diferencia…», clase `scroll-animations`) | Tres bloques con número gigante de fondo y mascota al lado; se leen planos y la mascota ocupa espacio sin aportar | [Sticky Services Stack 46692](https://21st.dev/@abushaidislam7/components/sticky-services-stack) (pila con `sticky`, número grande, atenuado de profundidad); [Problem Cards 29426](https://21st.dev/@uiable/components/content-16) como alternativa | Cada diferencial es una carta con número, texto y un dato real (+70 empresas, precios publicados, ROAS 4x-30x); al bajar, la siguiente cubre a la anterior, que se achica y se oscurece | `.banda--papel`, `.ancho`, `.pila`, `.cabeza`; nuevo: `.dif__*` (lista `ol` con `li` sticky) | Original: `useScroll` por carta, spring (150/26), overlay `opacity 0→1` en [.08,.88], `scale 1→.968`, `y 0→-14`. Nativo: `position: sticky` + `view-timeline` del `li` siguiente con `timeline-scope` en el `ol`; `scale .965`, `translate 0 -10px`, `::after` con `opacity 0→.55`; rango `cover` calculado con `100vh`, la altura de carta y el hueco (`--alto`, `--hueco`). Solo ≥821 px; en móvil la lista queda normal | 0,9 CSS, 0 JS | Adoptar. **Firma candidata A**. Comprobado en Chrome: carta 1 fija a 109 px, `scale` 0,988 y overlay 0,19 con la 2 a mitad de camino. Falta Safari |
| Bloque «agencia desde 2018» | Un párrafo centrado entre dos bloques; poco peso visual | [Scroll word reveal 24525](https://21st.dev/@motiondotdev/components/motion-scroll-word-reveal) | La frase del bloque se «lee» al bajar: opacidad 0,15→1 por palabra, ligada al scroll | `.cabeza--centro` con cada palabra en `span`; texto completo en el HTML | `animation-timeline: view()` + `animation-range` por palabra con `sibling-index()`, `opacity` lineal (el original: REST 0,15, ventana .2, sin curva). `aria-label` en el título como el original | 0,3 | Opcional, no prototipado; apoyo reserva |
| Casos de éxito (3 tarjetas de testimonio con bandera) | Tres tarjetas iguales, con emoji y sin cifra visible; el caso mejor (Haskell, 3 años) pesa igual que los demás | [Bento Grid casestudy-5 2201](https://21st.dev/@shadcnblockscom/components/casestudy-5) | Una tarjeta grande y dos pequeñas; cada una con la cifra del caso en un bloque negro; tarjeta entera como enlace | nuevo: `.cas__*`; usa `.flecha`, `.banda--plata` | Solo hover: fondo a `--papel` 0,5 s `ease-out`, la cifra `scale 1.05` 0,5 s `ease-out`, flecha `translate 4px` (ya en `.flecha`). El original escala la imagen: aquí no hay foto de caso, se escala la cifra | 0,3 | Adoptar. Apoyo 3 (hover, solo ratón) |
| Servicios individuales (5 secciones con `data-service` y astronautas flotantes) | Cinco bloques altos con mucho aire y astronautas posicionados a mano; texto corto | [Editorial service list 37530](https://21st.dev/@ibrandify/components/editorial-service-list) (acordeón por filas) y [Services 02 19122](https://21st.dev/@shadcnspace/components/services-02) (imagen que cambia con el servicio activo) | Lista de 5 filas con un servicio abierto y, al lado, la placa negra con su astronauta que cruza al cambiar. El quinto (branding) no tiene astronauta: placa con número | `<details name="srv">` (exclusivo), `.flecha`; nuevo: `.srv__*`, `.srv__placas` | Panel: `::details-content` con `block-size 0→auto` (`interpolate-size`) 0,3 s `var(--curva)`; nombre `translate 8px` 0,2 s; placas: `:has(details:nth-of-type(n)[open])` cambia `opacity` y `scale .96→1` 0,35 s (el original cambia el `src` sin cruce y su descripción no se alcanza con teclado ni táctil: aquí sí) | 0,7 | Adoptar. **Firma candidata B** (cruza con la ficha de astronautas del 2026-12-08). En móvil las placas se ocultan: se pierde el astronauta |
| Plataformas y partners | Bloque grande con logo de Since, tres frases y rejilla de tarjetas con halo de color | [Logo Cloud Marquee 26922](https://21st.dev/@scrollxui/components/logo-cloud-marquee) | Fila única de logos en gris sobre franja plata, 5 partners reales (`_data/partners.yml`); sin marquee | nuevo: `.logos`; `.banda--plata` | Ninguna. El original anima el título por palabra (0,4 s, retardo 0,08) y un marquee de 35 s: descartado el marquee (tapa contenido, mueve sin parar) | 0,2 | Adoptar solo la fila estática |
| Empresa de marketing (texto SEO, 3 tarjetas) | Tres tarjetas con botón de contorno cada una; el texto SEO queda escondido en tarjetas | Ninguna mejora que justifique movimiento | Se mantiene como tres columnas de texto con `.flecha`; el contenido SEO íntegro en HTML | `.bento--plano` o columnas con `.cabeza` | Ninguna | 0 | Sin referencia |
| Slider de logos de clientes | Carrusel con movimiento continuo | [Marquee 27531](https://21st.dev/@diceui/components/marquee) | Cambiar por fila estática o carrusel que se desliza con el dedo (precedente: gurcoff) | `.logos` | Ninguna | 0 | Reemplazar por estático |
| Precios por servicio (5 tarjetas) | 5 tarjetas iguales; precios en revisión según `ficha.md` | [Startup Pricing Plans 21479](https://21st.dev/@shadcnspace/components/pricing-01) | Tarjeta ancha por servicio con «Desde `[dato]`» y lista; el botón del original (círculo que cruza 500 ms) es el patrón `.flecha` | `.bento` / `.paquetes` del tema | Original: entrada `y 80→0` + `opacity`, 0,6 s `easeInOut`, retardo `i×0,2`. Nativo: `view()` `entry` (como casos). No prototipado porque los precios son `[dato]` | 0 extra | Aplazado hasta que Since cierre precios |
| Resultados en cifras (+70, ROAS 4x-30x, CTR +7%) | Tres tarjetas con el mismo peso | [Bold Stats 18908](https://21st.dev/@uilayout.contact/components/stats-bold) (sin animación) | Cifra grande a un lado y dos cifras debajo, con línea de corte, sobre franja negra. Sin el rodillo de dígitos (firma de since-mexico) | nuevo: `.cif__*`; `.banda--oscura` | Entrada con `view()`: `translate 24px→0` + `opacity`, rango `entry 0%–40%` | 0,2 | Adoptar. Apoyo 2 |
| Testimonios (video y texto) | Dos bloques seguidos con lo mismo | [Testimonial 6286](https://21st.dev/@uilayout.contact/components/testimonial-1) | Solo la idea de cifra por cliente. Su cifra solo aparece con hover y en táctil no existe | `.cita` del tema | Hover 0,3 s: no replicar | 0 | Descartado; mantener `.cita` y las reseñas de Google de la ficha |
| Cobertura por ciudades (4 tarjetas) | Cuatro tarjetas de texto con enlaces | [Editorial service list 37530](https://21st.dev/@ibrandify/components/editorial-service-list) | Lista de filas con ciudades como enlaces; el mismo `details` del servicio | `.srv__item` reutilizado | La del servicio | 0 | Opcional |
| FAQ | Acordeón del tema ya correcto | [FAQ slit-type 38218](https://21st.dev/@kedhareswer/components/slit-type-faq) | Apertura con relleno de tinta | `.faq`, `.faq__item` (ya en el tema) | Original: `clip-path` 0,4 s `cubic-bezier(.76,0,.24,1)` al abrir y 0,28 s al cerrar; panel `grid-template-rows 0fr→1fr` 0,36 s; «+» gira 135°. Nativo: igual con `::details-content` | 0,4 | Sin cambio ahora; relleno de tinta como apoyo reserva |
| CTA final | Texto largo, flechas de emoji, botón suelto | [CTA Section 47197](https://21st.dev/@my/components/cta-section) | Tarjeta negra con el mismo mensaje, un botón y borde de luz que da una vuelta | nuevo: `.cie__*`; `.boton` | Borde: pseudoelemento con `conic-gradient` que gira con `rotate` (compositor), 8 s `linear` en bucle, pausado fuera de pantalla con `IntersectionObserver`. El original usa `@property` sobre el ángulo; la versión con `rotate` evita repintar | 0,3 CSS, 0,2 JS | Adoptar. **Firma candidata C** (o apoyo). El borde lleva plata y un arco amarillo corto, porque la tarjeta es la zona de conversión |
| Pie | Pie del tema | [Giant Wordmark Footer 35508](https://21st.dev/@kedhareswer/components/kiln-wordmark-footer) | Nada: JS pesado (puntero, `requestAnimationFrame`). Lo reutilizable (letras que suben, 1 s `cubic-bezier(.16,.9,.18,1)`, retardo `140+i×70 ms`) no compensa | `.pie` | Ninguna | 0 | Descartado |

### Servicio de redes sociales (`_servicios/administracion-redes-sociales.html`)

| Sección actual | Qué falla hoy | Referencia 21st | Qué mejora | Estructura nativa | Animación | KB | Veredicto |
|---|---|---|---|---|---|---|---|
| Hero y migas | Igual que la home | 26630 / 28280 | Mismo hero con H1 del servicio, un CTA sólido y microgarantía | `.hero` sin `--centro` | Apoyo 1 de la home (misma clase) | 0 | Reutiliza el de la home |
| Qué hacemos (3 columnas) y qué incluye | Dos secciones de columnas de texto casi iguales | Bento 2201 | Una tarjeta grande y dos pequeñas, como los casos | `.cas__*` | Hover de los casos | 0 | Reutiliza |
| Precios de los planes | Los planes están en revisión (`ficha.md`) | [Executive Pricing Plan 46889](https://21st.dev/@wrapcoders/components/executive-pricing-plan) / 21479 | Tarjetas por plan con «Desde `[dato]`» | `.paquetes`, `.panel__*` del tema | Entrada `view()` como casos | 0 | Aplazado a precios definitivos |
| Proceso en 4 pasos | Lista de 4 títulos | [How It Works 19861](https://21st.dev/@chamaac/components/how-it-works) | Idea de camino punteado entre pasos. El original usa alturas fijas (1130 px), posiciones a mano y Comic Sans: no se copia | `.pasos`, `.paso`, `.paso__num` (ya tienen línea punteada) | Original: `stroke-dashoffset 0→-140`, 3 s `linear`, bucle. No se añade: el tema ya tiene la línea | 0 | Se queda lo del tema |
| CTA, testimonios, guías, ciudades | Igual que la home | 47197 / `.cita` | Reutiliza CTA final y filas de ciudades | `.cie__*` | La del CTA | 0 | Reutiliza |

## 3. Cambios de tokens que pide la paleta

`tema.css` v0.2.0 usa azul `#16262e`, dorado `#ddb308` y blanco `#fbfbfb`. Con la paleta nueva hay que cambiar en la capa `tokens` (el prototipo lo hace en `21st.css`, sin tocar el tema):

- `--azul` y `--negro` a `#14161A`; `--blanco` a `#F8F7F3`; `--papel` a `#EFF0F2`; nuevos `--plata #E7E9EC` y `--plata-2 #C9CCD1`; `--gris-osc` a `#C9CCD1`.
- `--oro` a `#FFC302`. `--oro-2` y `--oro-texto` pasan a tinta: hoy pintan flechas y antetítulos sobre fondo claro, y el amarillo solo va en la conversión.
- Valores fijos del tema que rompen la paleta: `#fff` en `.bento__item` y `.caso__datos div`; `rgb(221 179 8 / …)` y azul `rgb(120 168 190 / …)` en `.hero__fondo`, `.hero__foco`, `.cierre::before`; `.brillo` (texto en degradado amarillo); `#f3e7b6`, `#9cc3d5`, `#24404e` en `.arte--*` y `.cifras__item--grande`. Hay que pasarlos a variables.
- `--esp` baja de `clamp(48px, 7vw, 96px)` a `clamp(40px, 5.5vw, 72px)` en el prototipo, por el reclamo del dueño sobre espacio vacío.

## 4. Candidatas para `jurado-animaciones`

Presupuesto: 1 firma y 2 o 3 apoyos por página, 6 KB de CSS y 15 KB de JS con gzip, todo dentro de `prefers-reduced-motion: no-preference`. Los tres candidatos a firma del prototipo juntos pesan alrededor de 2 KB de CSS de movimiento y 0,2 KB de JS (estimado; no se midió la capa `movimiento` aislada).

**Candidatas a firma de la home** (el jurado elige una; las otras bajan a apoyo o se quitan):

1. A. Diferenciales que se apilan (46692). Mayor presencia, 0 JS, ligada al scroll. Degrada a pila `sticky` sin atenuado donde no hay `animation-timeline`.
2. B. Placa de astronauta que cruza según el servicio abierto (19122 + 37530). Usa las placas negras ya aprobadas. Roza con las opciones de `2026-12-08-animaciones-astronautas.md` (órbitas, radar, etc.): si el jurado elige allí una animación dentro de la placa, B se queda solo en el cruce.
3. C. Borde de luz del CTA final (47197). Bucle de 8 s: es la que más parece decoración.

**Apoyos:** (1) entrada escalonada del hero (26630); (2) aparición ligada al scroll en casos y cifras (translate y opacity, `entry 0%–40%`); (3) hover de los casos y del nombre del servicio (solo ratón). Reserva: lectura por palabras de la frase «desde 2018» (24525) y relleno de tinta del FAQ (38218).

**Descartes por regla:** no se repiten las barras de audio de Magnetic; ni el rodillo de cifras, las rutas desde Bogotá, el selector de paquetes y el foco de luz del hero de since-mexico (`since-mexico/_plans/animaciones.md`); ni el flotante de WhatsApp con onda, calculadoras y comparadores de otros clientes. Marquee y carrusel infinito quedan fuera (ya se retiró el de gurcoff).

## 5. Verificado y sin verificar

Verificado en Chrome (emulación a 1440 y 390 px, servidor estático local):
- 0 atributos `style=` en `prototipo.html` y 0 en el DOM al cargar; sin desbordamiento horizontal a 390 px (`scrollWidth` 390).
- Pila de diferenciales: carta 1 fija a 109 px con la barra de 112 px, `scale` 0,988 y overlay 0,19 al subir la carta 2 (`getComputedStyle`).
- Servicios: el astronauta cambia con el `details` abierto; el panel se abre y la placa cruza.
- CSS del prototipo 13,2 KB crudo, 3,9 KB gzip; JS 249 B, 199 B gzip.

Sin verificar:
- 320 px, Safari y Firefox (en Safari 26 se espera pila y animación; en Firefox, pila sin atenuado y sin `::details-content` animado).
- `prefers-reduced-motion: reduce` (el movimiento está dentro de `no-preference`; no se emuló).
- Altura de carta fija (`--alto: 248px`) en la pila: si el texto real crece más que eso, se recorta. Habría que medir con el copy final o pasar `--alto` a un cálculo.
- Capturas: las de 390 y 1440 son de viewport en posiciones de scroll elegidas; una captura de página completa deja en blanco las secciones con aparición ligada al scroll (la regla `entry` las mantiene en 0 hasta entrar).
- Texto del prototipo: los datos salen de la web actual (+70, ROAS 4x-30x, CTR +7%, los tres casos, teléfono 3160520942 de la ficha). El precio no aparece: sigue en revisión. «Más de 70 empresas» y «precios publicados» vienen de la descripción de la home y de su FAQ; conviene que Since los confirme.
- No se pasó `auditoria.py` ni el build de Jekyll: el prototipo es estático, fuera de `_site`.

## 6. Mejoras propuestas

- Pasar `--alto` de la pila a una medida automática cuando haya copy final, o fijar un mínimo de texto por carta.
- Añadir al tema las clases `.dif`, `.srv`, `.cas`, `.cif` y `.cie` solo después del jurado; hoy viven en `21st.css`.
- Tras elegir firma, registrarla en `since-web/_plans/animaciones.md` (no existe aún en Colombia).
