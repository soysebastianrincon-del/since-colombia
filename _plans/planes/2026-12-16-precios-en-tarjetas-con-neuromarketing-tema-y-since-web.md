# Precios en tarjetas con neuromarketing (tema y since-web)

> Estado: en curso
> Director: web · Creada: 2026-12-16 · Sitio: since-web
> Tamaño: completo

## Pedido

Julián: «los precios tienen que ir en tarjetas con estrategias de neuromarketing y acorde a los diseños». Contexto: el PDF de Since `_plans/Webs since.pdf` (16-dic) trae los planes nuevos de redes en Colombia (Urano $1.350.000, Saturno $1.850.000, Júpiter $2.800.000 al mes). Las tarjetas son el componente `tema/paquetes.html` de `since-tema`, compartido con México y Ecuador. El servicio SEO no se toca hasta el 2027-01-07. El diff sin commit de testimonios y la v0.9.6 del tema son de otra sesión.

## Terminado significa

- [x] t1 · Ficha al día con los planes de redes de Colombia del PDF de Since · evidencia: ficha.md, filas de Urano, Saturno, Júpiter y «desde» con la fuente PDF del 2026-12-16
- [x] t2 · `tema/paquetes.html` con plan destacado (centro), sello, valor por unidad, microgarantía junto al precio y grupo de radios propio; compatible con las llamadas actuales; tema.css dentro de 6 KB gzip · evidencia: since-tema-precios/_includes/tema/paquetes.html (destacado, sello, por_unidad, garantia, prefijo, grupo, boton por paquete) y _sass/since/precios.css; precios.css 1.209 B gzip
- [x] t3 · Componente de tarifas por servicio en tarjetas para la home (reemplaza la tabla) · evidencia: since-tema-precios/_includes/tema/tarifas.html; index.html front matter tarifas: (7 tarjetas), captura home-1280-0.png
- [x] t4 · Redes, Ads, branding y web con precios en tarjetas; redes con los precios nuevos en tarjetas, tabla, FAQ y home · evidencia: _servicios/administracion-redes-sociales.html, _servicios/campanas-ads-y-embudos-de-venta.html, _servicios/branding.html y _servicios/creacion-paginas-web.html con tema/paquetes.html; capturas en scratchpad/capturas/redes-1280-0.png y web-1280-1.png
- [x] t5 · Build, auditoría, 390 y 320 px, capturas y getComputedStyle · evidencia: build OK con el tema de la rama; Playwright a 1280/390/320: desborde 0 en las 5 páginas, destacado rgb(20,22,26), sello rgb(255,195,2), radios marcados saturno/crecimiento/standar/blog+catalogo; tema.css 6.347 B gzip (antes ~6,6 KB), precios.css 1.209 B; auditoria.py sin hallazgos nuevos
- [x] t7 · Acorde a los diseños: tarjetas con los tokens y componentes de since-tema (vista previa de México del 2026-12-10, bento oscuro con amarillo del PDF de Since), sin estilos nuevos fuera del tema · evidencia: getComputedStyle: destacado rgb(20,22,26) = --negro #14161A, sello rgb(255,195,2) = --amarillo #FFC302, radio 24px = --radio; componente 21st 47823 del tema; capturas scratchpad/capturas/redes-1280-0.png, web-1280-0.png y ec-branding-390-0.png
- [ ] Publicado y comprobado · bloqueado: el sitio solo sube a since-tema v0.9.7 cuando la v0.9.6 (sesión de testimonios) y la v0.9.7 estén en GitHub, y el número 0.9.7 choca con la línea v0.10/v0.11 de México; push sin el sí de Julián · destraba: Julián (sí al push y número de versión) y la sesión de testimonios (v0.9.6)
<!-- Última casilla: quítala si el trabajo no se publica. -->

## Reparto

- [x] 1 · director · escritor · tema (rama `precios-neuro` desde v0.9.6) y páginas de since-web → `since-tema/_includes/tema/`, `_servicios/`, `index.html` · evidencia: director: tema en since-tema-precios (rama precios-neuro) y 7 archivos de since-web
- [x] 2 · eq-revisor · lector · revisión con contexto limpio contra el pedido, la ficha y metodo-web → informe en el chat · evidencia: eq-revisor: 4 fallos corregidos (FAQ de comunidad en administracion-redes-sociales.html:115, «se cotiza» en 4 tarjetas otros + contacto.html:103 + servicios.html:27, base de .paquetes devuelta a tema.css con since-ecuador construido y medido sin css precios, casilla t7); commit del tema 105a717

## Bitácora

- 2026-12-16 11:24 · director · orden creada
