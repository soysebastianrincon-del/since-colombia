# Animaciones de scroll movidas por JavaScript en Safari (since-tema)

> Plan aprobado el 2026-12-16. Al ejecutarlo, since-web ya usaba la línea 0.11: el cambio salió como since-tema v0.11.9 (sobre v0.11.8) y no hubo v0.9.8. Orden: `2026-12-16-safari-animaciones-de-scroll-movidas-por-javascript.md`.

## Safari congela a medias las animaciones de scroll
En Safari del Mac mini las animaciones atadas al scroll de agenciasincemarketing.com se quedan a medias:
- en la home, arriba del todo, sale el final de la portada encima del H1;
- en las preguntas frecuentes, preguntas que ya están en pantalla siguen en gris.

El CSS está bien: en WebKit 27.2 (Playwright) llegan a las mismas posiciones que en Chrome, sin errores. Falla el motor de Safari estable al mover `animation-timeline` en estas combinaciones:
- `view-timeline` con nombre;
- contenedor `sticky`;
- página que cambia de altura mientras carga.

Apple lo arregla en Safari 27.3, todavía en beta.

Decisión de Julián (16-dic): en Safari las animaciones las mueve JavaScript, así se conserva el movimiento en Mac y iPhone. Chrome y Edge siguen con el CSS nativo.

## Script `assets/tema/scroll-safari.js`: los mismos @keyframes, movidos con requestAnimationFrame
No se duplica CSS: el script toma las animaciones que el navegador ya creó desde el CSS del tema.

1. **Cuándo corre:** sale de inmediato salvo que se cumplan las dos condiciones `CSS.supports('hanging-punctuation: first')` (solo WebKit; comprobado: verdadero en WebKit, falso en Chromium) y `CSS.supports('animation-timeline: view()')`. Con «reducir movimiento» el CSS ya no crea animaciones y no hay nada que tomar.
2. **Toma de control** (en `DOMContentLoaded`, otra vez en `load` y al cambiar el ancho, con debounce):
   - leer `document.getAnimations()` y quedarse con las que tienen `timeline.subject` (ViewTimeline);
   - por cada una: `pause()`, `timeline = document.timeline` y duración 1000 ms en el efecto;
   - leer el rango desde `getComputedStyle(el).animationRangeStart/End`, con el índice de `animationName` en la lista de nombres, y el `view-timeline-inset` del sujeto (la portada usa `var(--barra)`).
   - Según la especificación, una animación CSS con timeline puesto por API deja de seguir a `animation-timeline`. Se comprueba en la prueba.
3. **Posición del sujeto:** se guarda su top y su alto absolutos con la cadena `offsetTop`, que ignora las transformaciones de la propia animación (los retratos se trasladan). Se recalcula en `load`, al cambiar el ancho y con un `ResizeObserver` sobre `body`. Un sujeto dentro de un ancestro `sticky` (`.columnas__fija`, `.muro__campo`, `.escena__tel`) se mide con `getBoundingClientRect()` en cada cuadro.
4. **Cada cuadro de scroll** (un solo `requestAnimationFrame` por evento):
   - calcular el progreso con la fórmula de rangos de la especificación: `cover`, `contain`, `entry`, `exit`, `entry-crossing`, `exit-crossing` y `normal`, con los insets restados del viewport;
   - asignar `currentTime = progreso × 1000`, solo si el valor cambió.
5. **Tamaño:** menos de 2,5 KB sin gzip, sin dependencias.
6. **Carga:** `<script … defer>` en `_layouts/tema-base.html`, junto a `menu.js`, con el mismo `?v=`.

No cambia ningún archivo de `_sass`. El método de edición es `python3` con `newline="\n"`. Comprobación: CRLF y NUL en 0.

## Versiones, en worktrees propios (hay otras sesiones activas en el tema y en since-web)
- **Línea 0.9 (la que está en vivo):** worktree `C:/tmp/since-safari-09` desde la v0.9.7 de la sesión de precios (105a717) cuando tenga etiqueta. Sale como **v0.9.8**. Si la v0.9.7 sigue sin etiqueta al ejecutar, aviso antes de elegir la base.
- **Línea 0.11:** worktree `C:/tmp/since-safari-11` desde la última etiqueta 0.11 (hoy v0.11.1). Sale como **v0.11.2** o el siguiente número libre. Antes se revisa que `tema-base.html` y los `@supports` sigan igual en esa línea.
- **since-web:** el Gemfile sube a `v0.9.8` cuando la sesión de precios termine su rebase de `main`. Commit local, entrada en `HISTORIAL.md` y pendiente en `ESTADO-DEL-PROYECTO.md`: «quitar scroll-safari.js cuando Safari 27.3 sea estable».
- **Push:** solo con el sí de Julián. Primero las etiquetas del tema, porque Cloudflare baja la gema por etiqueta. Propuesta: subir antes una rama de since-web para tener vista previa en Pages y que Julián la pruebe en el Mac mini sin publicar en `main`.
- since-ecuador (v0.9.5) y México (v0.10.0) quedan propuestos para después, sin tocarlos.

## Prueba en WebKit y Chromium antes del commit
1. Worktree temporal de since-web desde `origin/main`, con el Gemfile apuntando por `path:` al worktree del tema. Ese cambio no se commitea. Build con `C:\Users\usuario\Ruby33-x64\bin\ruby.exe -S bundle exec jekyll build` y `_site` servido en local.
2. **Equivalencia:** con un script de Playwright (scratchpad, basado en `probar.js` y `rueda.js`), en las mismas posiciones de scroll de la home, servicios y nosotros, a 1440 y 390 px. Se comparan `opacity`, `translate`, `scale` y `transform` computados de cada elemento animado en tres casos:
   - Chromium con CSS nativo;
   - Chromium con el script forzado (`CSS.supports` parcheado con `addInitScript` solo en la prueba);
   - WebKit con el script.

   Diferencia aceptada: menos de 0,02 de opacidad y menos de 2 px.
3. **Animaciones sueltas:** en WebKit, ninguna animación con `ViewTimeline` debe quedar sin tomar (`getAnimations()` filtrado da 0).
4. **Scroll real:** rueda abajo y arriba en WebKit. Al volver arriba, el H1 queda con opacidad 1 y sin la frase final. Las preguntas frecuentes quedan opacas.
5. **Coste:** tiempo del manejador de scroll con `performance.now()` en WebKit, menos de 2 ms por cuadro en la home. Consola sin errores.
6. **Prueba real:** Julián abre la vista previa (o el sitio publicado) en Safari del Mac mini: home de arriba abajo y de vuelta, y preguntas frecuentes.
