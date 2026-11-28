# 2026-10-07 — Cierre de los pendientes del informe SEO multipaís

Informe actualizado en Claude Docs: https://claude.ai/code/artifact/09dceeba-65aa-4542-adc5-de201f28ea96

## Resultados

| # | Punto | Resultado | Fuente | Acción recomendada |
|---|---|---|---|---|
| 1 | 301 vía Cloudflare | 0 de 81 reglas dan 301. Con barra: 200 + meta-refresh + noindex. Sin barra: 308 de Pages a la versión con barra. | curl contra 104.21.25.207 (cf-ray presente) | Activar la Bulk Redirect Rule con la lista. `_redirects` ya pasó a `301`. |
| 2 | Ajustes de Cloudflare | NS en Cloudflare desde 19:11 UTC; propagación parcial. Sin bucle SSL; Rocket Loader no toca nada; GTM intacto. Email Obfuscation activo en /contacto/. www responde 200 sin redirigir. Ecuador fuera de Cloudflare. Dominio vence 2026-11-18. | DNS Google/Cloudflare, RDAP Verisign, cabeceras y HTML | Apagar Email Obfuscation; 301 www → apex; renovar dominio. |
| 3 | Velocidad interna | Servicios LCP 0,82–1,11 s (H1); Bogotá 1,99 s y post de precios 1,92 s (imagen del hero); TBT 235–362 ms en todas; CLS Ecuador 0,256, SEO 0,105. Home: LCP local = H1 a 0,84 s; los 8,1 s de PSI no se reproducen. | Chrome DevTools (412 px, Slow 4G, CPU 4x, sin caché); PSI sin cuota | Repetir PSI cuando haya cuota; reducir scripts de terceros; corregir CLS del hero de Ecuador. |
| 4 | Ficha de Google | Existe en Bogotá: Cra. 59 #152-52 piso 4, 5,0 con 2 reseñas, tel. 301 329 1994 (el sitio usa 316 052 0942). Sin fichas en EC, VE, PA, MX. | Places Autocomplete + Place Details (Text Search sin cuota) | Unificar teléfono; conseguir reseñas. Nada cambiado. |
| 5 | Inspección | Villavicencio indexada (rastreo 27-sep). /ciudades/ y el post de precio de páginas web: descubiertas sin rastrear. | GSC URL Inspection | Enlazar el post desde /servicios/creacion-paginas-web/ y diferenciar intención; dar contenido propio a /ciudades/. |
| 6 | GA4 | Causa: commit 63a9c4e (29-may) con consentimiento denied por defecto; caída en todos los canales. Corregido por 0e750ab (26-sep); desde el 28-sep GA4 orgánico supera a GSC (119 vs 77). Eventos clave .com: whatsapp_contact y page_view (7-oct 19:24 UTC). Ecuador sin eventos propios. | git log -p; GA4 Data API; GA4 Admin API | Desmarcar page_view; marcar whatsapp_contact en Ecuador. Nada cambiado. |
| 7 | SERP VE y EC | VE: DA 3–16 + Instagram 94 y Sortlist 48, mapa local; Since 9.º orgánico con el post de Caracas. EC: DA 6–26, mapa local. | Ubersuggest SERP (13-ago y 3-sep-2026) | Ninguna inmediata. |
| 8 | EE. UU. en Ecuador | Automatizado: 35.947 impresiones del 18 al 20-sep; 40.767 de escritorio con 0 clics. Real: móvil 456 impresiones, 12 clics. | GSC Search Analytics | Ignorar en los análisis; no es oportunidad. |
| 9 | Destinos noindex | Cambiados (aprobado por el usuario): redes → /servicios/administracion-redes-sociales/; categoría optimización → /blog/. | Repo + build local | Volver a subir el CSV a Cloudflare. |
| 10 | Hosting | Conviven GitHub Pages, Cloudflare Pages y Netlify (este no sirve). Obsoletos: netlify.toml, comentarios de _redirects y _config.yml, filas de ESTADO_ACTUAL. .claude/CLAUDE.md no menciona Netlify, pero apunta a plans/ en vez de _plans/. | Repo, cabeceras, DNS | Hecho a pedido del usuario: Netlify eliminado del repo (netlify.toml borrado, comentarios reescritos). Falta desconectar GitHub Pages tras la propagación. |

## Cambios en el repo

- `_redirects`: 3 destinos cambiados; cabecera reescrita para Cloudflare y `301!` → `301` en todas las reglas.
- `netlify.toml` eliminado; `_config.yml` sin referencias a Netlify.
- `.claude/CLAUDE.md`: nota de hosting (Cloudflare para hosting y redirecciones).
- `_plans/cloudflare-bulk-redirects.csv`: 6 filas con los destinos nuevos (archivo ignorado por git).
- `redirect_from` movidos: del post `2025-09-26-como-funciona-manejo-redes-sociales-empresas-colombia.md` a `_servicios/administracion-redes-sociales.html`, y de `blog/optimizacion-resultados/index.html` a `blog/index.html`.
- Sin cambios de `last_modified_at`. Build local de Jekyll correcto.

## Pendiente fuera del repo

- Panel de Cloudflare: Bulk Redirect Rule activa con la lista, volver a subir el CSV, apagar Email Obfuscation, 301 de www.
- GA4: desmarcar page_view (.com); marcar whatsapp_contact (Ecuador).
- Renovar agenciasincemarketing.com antes del 2026-11-18.

## Lote internacional 1 (EE. UU. y Venezuela)

Investigación (Ubersuggest, GSC):
- EE. UU., en español: "agencia de marketing digital houston" 210/mes (SD 5; primer orgánico DA 11, gomuchisimo.com) y variantes de Houston ~110 más. Miami suma ~180 con sus variantes; SERP con directorios y DA 21–36. La keyword nacional ronda 10/mes.
- Venezuela: "agencia de publicidad caracas" 110, "agencia de publicidad venezuela" 50; el resto ~10. El post de Caracas ya está ~10.º para "agencia de marketing digital en caracas" y "empresas de marketing digital en venezuela".

Decisiones (aprobadas por el usuario):
- Venezuela: sin URL nueva. Se refuerza `/blog/agencia-de-marketing-digital-caracas/` para no canibalizarla. Pendiente.
- EE. UU.: `/agencia-marketing-digital-houston/` creada como página modelo. Miami en espera hasta tener contenido propio y real; dos páginas casi iguales serían páginas puerta.
- Precios EE. UU.: los mismos de Caracas (desde USD 800/mes + pauta USD 500–1.500/mes), confirmados por el usuario.

| URL | Keyword | Estado |
|---|---|---|
| /agencia-marketing-digital-houston/ | agencia de marketing digital en Houston | ✅ Creada |

Cambios de plantilla: `button.html` acepta `wa_text` (arma `?text=` con `site.telefono`) y `location` (`data-location`); el hero de `layout: general` con `button: true` usa `hero_cta_*`; `head.html` acepta `geo_region`; `schema.html` admite el país de la ciudad (Houston → Estados Unidos) y suma Estados Unidos a `areaServed`.

QA: build correcto; sin desborde a 390 ni a 320 px; Service + FAQPage válidos; auditoria.py solo marca la keyword en el alt (descartado: la imagen es una ilustración y decir "en Houston" ahí sería falso).

