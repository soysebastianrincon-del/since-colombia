# 2026-08-07 (sesión 6) — Rediseño de las 9 páginas de sector restantes

## Contexto
El usuario revisó las landing pages y reportó que solo clínicas tenía la maquetación buena; las otras 9 seguían con el template original (sin imágenes de contenido correctas, sin CTAs intermedios). Esto confirmaba el pendiente que quedó abierto en la sesión 3 (rediseño del piloto de clínicas): aplicar el mismo tratamiento al resto.

## Imágenes
Antes de tocar el HTML, se generaron los duplicados de imagen necesarios para las 9 páginas (cada una ya tenía `-hero` y `-equipo`, faltaban 4 más por página):
- `-equipo2.avif`: duplicado de `marketing-digital-con-since.avif` (foto de equipo, ya verificada segura en sesión 3).
- `-equipo3.avif`: duplicado de `equipo-1.avif` (headshot cuadrado, serie ya verificada segura).
- `-roi.avif`: duplicado de `equipo-11.avif` (headshot cuadrado, misma serie segura).
- `-proceso.avif`: duplicado de `team-since-marketin-digital.avif` (foto de equipo, verificada segura).

Además, se verificó por hash MD5 el origen real de las imágenes `-equipo` y `-resultados` que ya existían por página (creadas en sesión 2, antes de la lección de "no confiar en el nombre del archivo"). Resultado:
- Todas las `-equipo.avif` de las 9 páginas resultaron ser headshots reales de la serie `equipo-N.avif` (2 al 10) — seguras, sin cambios.
- 6 de las 9 `-resultados.avif` resultaron ser imágenes de la serie "astronauta"/ilustraciones fuera de tema que Since usa para sus propias páginas de servicio (ej. `mascota-since-marketing-digital.avif`, `agente-ia-ventas-...`, `servicio-branding-...`) — no son screenshots de clientes (no es un problema de privacidad), pero sí están fuera de tema para una landing de sector. Se reemplazaron por `campanas-embudos-since.avif` (gráfico genérico ya verificado seguro) en: abogados-y-contadores, empresas-b2b, ecommerce, colegios-universidades, hoteles-turismo, concesionarios.
- Las otras 3 (`-resultados.avif` de inmobiliarias, restaurantes, constructoras) ya apuntaban a imágenes genéricas seguras (`optimizacion-roi-ads`, `roi-inversion-marketing-digital-colombia`, `campanas-embudos-since`) — se dejaron igual.

## Maquetación
Se aplicó a las 9 páginas la misma estructura que quedó validada en clínicas (sesión 3):
1. Hero: se quitaron las clases `scroll-animations`/`animate-element`/`slide-from-*` (contenido crítico no debe depender de JS para verse), imagen del hero pasa a `loading="eager"`, y se agregó un botón de WhatsApp al final del bloque de texto.
2. Primera `highlight-card`: se agregó imagen `team-img-card` (headshot del equipo) y un botón de WhatsApp secundario dentro de `.card-content` (no dentro de `.logo-rating` — ver bug corregido abajo).
3. Nueva sección `two_columns_left` "Así trabajamos tu estrategia, paso a paso" con imagen de proceso + botón de WhatsApp — esta sección no existía en el template original.
4. Se quitó la imagen incrustada en la primera tarjeta `.hover` (ese componente no tiene soporte CSS para imágenes).
5. Nueva banda de CTA centrada ("¿Listo para...?") después de la sección de servicios.
6. Segunda `highlight-card` ("Resultados típicos"): se agregó imagen `team-img-card`.
7. Nuevo `<figure class="wrapper">` con la imagen de resultados y caption, patrón ya usado en el blog.
8. Se quitó la imagen incrustada en la primera tarjeta de `.three_columns` ("Lo que nos hace diferentes").
9. Nueva `highlight-card` "El equipo que va a atender tu cuenta" con imagen `team-img-card`.
10. Nuevo `<figure class="wrapper">` de proceso antes del formulario final.
11. Se agregó un botón de WhatsApp justo antes de `{% include formulario.html %}`.

Resultado: las 10 páginas de sector (clínicas + las 9) quedan estructuralmente idénticas: 3 `highlight-card`, 3 imágenes `team-img-card`, 5 CTAs de WhatsApp, 2 `figure` con imagen de contenido, 0 imágenes rotas dentro de `.hover`/`.three_columns`.

## Bug propio detectado y corregido en el mismo turno
El script de transformación (basado en `str.replace` sobre un fragmento de texto) insertó por error el botón de la primera `highlight-card` dentro de `.logo-rating` (junto a las estrellas) en vez de al final de `.card-content`, en las 9 páginas por igual. La causa: `"  </div>\n".replace()` sin ancla de línea coincidía por accidente con la cola de la línea de cierre de `.logo-rating` (4 espacios de indentación), que contiene esos mismos caracteres como subcadena. El HTML resultante seguía siendo válido (el anidamiento de divs no se rompía), pero el botón quedaba mal ubicado visualmente dentro de la fila de rating. Se corrigió con una segunda pasada dirigida (regex con contexto completo) y se verificó en las 9 páginas que el botón ahora está en la posición correcta, igual que en clínicas. Lección para futuras ediciones masivas por texto: nunca usar `str.replace` de un fragmento corto sin anclar a inicio/fin de línea cuando hay indentaciones anidadas de distinto nivel que pueden compartir subcadenas.

## Verificación
- Balance de `<section>`/`</section>`, `<div>`/`</div>`, `<article>`/`</article>` y tags Liquid `{% %}` idéntico y correcto en las 10 páginas.
- Lectura completa de 2 páginas (abogados-y-contadores, ecommerce) para confirmar visualmente la estructura antes/después del fix.
- Comparación por `grep -c` de `team-img-card`, `highlight-card`, `include button.html`, `figure class="wrapper` y imágenes sueltas dentro de `.hover` en las 10 páginas: todas devuelven exactamente los mismos números (3, 3, 5, 2, 0).

## Pendiente
- Nada pendiente de este rediseño. El repo sigue sin `git add`/`commit`/`push` — esperando autorización explícita del usuario.
