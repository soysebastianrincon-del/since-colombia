# Tarjetas de precios con animaciones de 21st (Pricing Plan Tilt)

> Estado: en curso
> Director: web · Creada: 2026-12-16 · Sitio: since-web
> Tamaño: pequeno

## Pedido

«Usa un modelo con sus animaciones en css y js de las tarjetas de precios, tomado desde 21st». Sigue a la orden del mismo día de precios en tarjetas (tema v0.11.4).
Modelo elegido: [Pricing Plan Tilt](https://21st.dev/@vovalopuh13/components/pricing-plan-tilt) (21st 46292): tres planes, el del medio destacado. Se descartan su selector mensual/anual y los dígitos que ruedan (Since no tiene precio anual) y la selección con atenuado (el botón va directo a WhatsApp).

## Terminado significa

- [x] Modelo de 21st traducido a CSS por capas y JS nativo, sin React, Motion ni `style=` en el HTML: luz en el borde del destacado, inclinación 3D, elevación y brillo (since-tema `main` f8b8cbe, v0.11.8)
- [x] Medido sobre el build con v0.11.8 (incluye la v0.11.7 de la otra sesión): inclinación y vuelta a reposo a 1280 sin `style` sobrante, luz pausada fuera de pantalla y en marcha al verse, 0 animaciones con movimiento reducido, sin inclinación ni desborde a 390 y 320, sin errores de JS, `precios.js` una vez por página y no en contacto (CSS 1,3 KB y JS 0,9 KB con gzip)
- [x] Revisión final de eq-revisor sin fallos abiertos · evidencia: los 5 fallos corregidos: rebase sobre v0.11.6 y versión 0.11.7, luz pausada fuera de pantalla (medido paused/running), cascada fuera, reposo 0,25 s, script solo con css: [precios]; re-medido sin errores
- [x] Animación registrada en `_plans/animaciones.md` con su ficha (objetivo, métrica, presupuesto, plan B)
- [x] Publicado y comprobado · evidencia: since-tema f8b8cbe y etiqueta v0.11.8 en GitHub; since-web 8691f6e en main (sin el commit ajeno fdd7362); Cloudflare Pages correcto; en vivo precios.js con en-vista, 7 tarifas en la home, redes inclinado y luz running a 1280, 0 desborde a 320, sin errores de JS
<!-- Última casilla: quítala si el trabajo no se publica. -->

## Reparto

- [x] 1 · director · escritor · tema: `precios.css` (capa movimiento), `assets/tema/precios.js`, script en `paquetes.html` y `tarifas.html` → `since-tema` `main` f8b8cbe, etiqueta v0.11.8 (otra sesión tomó la v0.11.7 entre tanto)
- [x] 2 · eq-revisor · lector · revisión web del diff del tema y del build → informe en el chat · evidencia: informe: reprobado por la versión (0.11.5 ya existía), luz sin pausa, presupuesto, 0,5 s y script sin css precios; todo corregido en 396042e

## Bitácora

- 2026-12-16 12:16 · director · orden creada
