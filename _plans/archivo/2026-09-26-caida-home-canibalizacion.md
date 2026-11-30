# 2026-09-26 — Caída orgánica de la home: canibalización, precios, FAQ y enlaces internos

## Diagnóstico (Search Console vía Composio, cuenta "seo")

- Home `/`: impresiones 15.356 (jun) → 13.664 (jul) → 11.375 (ago) → 5.872 (sep, hasta el 24). Posición media semanal 27 → 35-38.
- Consultas perdidas (jun–15 jul vs 24 ago–23 sep): "agencia de marketing" 17,1 → 31,9; "agencia de marketing digital" 18,3 → 22,5; "agencia de marketing digital en colombia" 16,4 → 23,5; "agencia de publicidad digital" 28,0 → 46,9.
- Causa principal: canibalización. En sep, "agencia de marketing" reparte impresiones entre 8 URLs propias (home, /publicidad-digital-bogota/, /publicidad-digital-cali/, /servicios/, /marketing-digital-barranquilla/, posts de Caracas, Guayaquil y Perú). En jun–jul la home la concentraba.
- Ningún texto del sitio enlazaba a la home con anchor de keyword (solo el logo del nav).
- Migración de ciudades del 2026-08-08: URLs nuevas con muy poca visibilidad (Medellín vieja 1.420–2.709 impr/mes → nueva 80 en sep; Cali vieja sigue con 2.122 en sep, nueva 29). Producción es GitHub Pages: `redirect_from` genera meta refresh con 200, no 301. `_redirects` solo aplica en Netlify.
- Competencia (SERP "agencia de marketing digital colombia"): paquete local arriba (DesignPlus, Paxzu, Roco); orgánicos con DA 17–31 (Since DA 11). AMD, Paxzu y Marketeros tienen FAQ; madagencia muestra casos con nombre y precios.

## Cambios en el repo

- `index.html`: H2 sin relleno de marca/keyword; sección de precios con cifras de las páginas de servicio; enlaces a casos completos (Haskell CO, Haskell VE, Holographic EC, /casos-exito-latinoamerica/); FAQ visible + `faqs` en front matter (schema FAQPage lo emite `_includes/schema.html`); `last_modified_at: 2026-09-26`.
- Enlaces contextuales a `/` en 8 posts (Caracas, Guayaquil, Panamá, Perú, empresas-marketing-digital-colombia, como-elegir-agencia, cuanto-cobra-una-agencia, mejor-agencia-publicidad), en `servicios.html` y en 10 páginas de ciudad (bloque "También hacemos… en ciudades cercanas"). Pereira no tiene ese bloque. No se tocó `last_modified_at` de esas páginas (solo se agregó un enlace).
- `servicios.html`: title "Servicios de Marketing Digital en Bogotá" → "Servicios de Marketing Digital en Colombia | Since" (dejaba de competir con Bogotá).
- `_includes/schema.html`: Organization `LocalBusiness` → `ProfessionalService` (subtipo más específico).
- `netlify.toml` nuevo (command + publish + JEKYLL_ENV) y excluido del build en `_config.yml`.

## Pendiente fuera del repo

### Netlify
El sitio de Since no está en la cuenta de Netlify conectada (solo almoclinic) y no hay Netlify CLI; no se vio el log del fallo. El build local (Ruby 3.3, Bundler 2.7.1) pasa. Falta el log del deploy fallido para diagnosticar. Mientras producción siga en GitHub Pages, los 301 de `_redirects` no aplican.

### Google Business Profile
Los dos SERP principales abren con el paquete local y Since no aparece. Crear o reclamar el perfil con categoría principal "Agencia de marketing", secundarias "Agencia de publicidad", "Servicio de diseño de sitios web" y "Consultor de marketing"; teléfono 3160520942; web https://agenciasincemarketing.com/; área de servicio Colombia; servicios con los mismos precios de la home; pedir reseñas a clientes con testimonio publicado (Haskell, Dra. Flor Arias, academia de ballet).

### Enlaces externos (Ubersuggest backlink_opportunity vs AMD, madagencia, Paxzu, Marketeros)
Legítimos y replicables:
- Directorio de partners de Kommo (kommo.com/es/socios/…) — Since es partner Kommo y ese directorio rankea #8 para "agencia de marketing digital colombia".
- HubSpot Solutions Directory (ecosystem.hubspot.com/marketplace/solutions) — lo usan AMD y Paxzu.
- Crunchbase (organización) — AMD, Marketeros, Paxzu.
- Behance (perfil de agencia con portafolio) — AMD, Marketeros.
- Trustburn categoría Colombia; Sortlist (rankea #6 para "agencia de marketing").
- Listados "mejores agencias de marketing digital en Colombia": tuatara.co, agenciamarketingdigital360.com, agenciademarketingdigital.com.co — outreach para ser incluidos.
- Notas de prensa tipo que.es / elconfidencialdigital / lafm.com.co (las usan Paxzu, Marketeros, AMD).
Descartados por spam: *.pages.dev, play-store-indir.vercel.app, dbblog.net, best-backlink-provider, diowebhost.

## Segunda ronda (misma fecha): revisión con 4 agentes y correcciones

Hallazgos nuevos de la revisión:
- Las URLs viejas de ciudad dieron 404 del 2026-08-08 al 2026-09-17 (redirecciones solo en `_redirects`, ignorado por GitHub Pages; `redirect_from` llegó el 17-09).
- GA4 subreporta desde el 2026-05-29 (commit 63a9c4e): Consent Mode con todo denegado por defecto y la elección guardada se restauraba en `window.onload`, tarde para GTM. Sin conversiones marcadas (`whatsapp_contact` 796 eventos, `form_submit`).
- Los clics de Search Console no caen (216→254 may–ago); se pierden impresiones en posición 21+.
- Post de Guayaquil 96 % idéntico al de since-ecuador (agenciamarketingecuador.com).

Cambios:
- `_includes/head.html`: el `consent default` lee la cookie `cookie-consent` antes de GTM.
- `index.html`: 4 FAQ (sin las de presupuesto y plazos, que responden los posts; enlace a esos posts); sin "pauta mínima $1.000.000"; H2 "Precios publicados por servicio"; H2 de partners sin "oficiales"; cobertura con Pereira y Villavicencio; sin "creación audiovisual"; enlace a hubs; Holographic → `/casos-exito-latinoamerica/#holographic-ecuador`.
- Anchors a la home variados (exactos "agencia de marketing digital en Colombia": de 13 a 3).
- H1 sin "Agencia de Marketing Digital" en Bogotá, Guayaquil y Caracas (titles sin cambio).
- `servicios.html`: sin la construcción "no… sino".
- Nuevas `/ciudades/` y `/sectores/` (listado automático por `ciudad`/`sector`), enlazadas desde nav, home y `/servicios/`. Pereira en el nav.
- Post de Guayaquil: canonical a agenciamarketingecuador.com y `sitemap: false`; `sitemap.xml` respeta `sitemap: false` en posts.

No hecho y por qué:
- 301 reales: el DNS está en mi.com.co, fuera de la cuenta de Cloudflare conectada.
- Conversiones GA4: el proxy de Composio no tiene acceso a la propiedad 497036253; marcar a mano.
- Fusiones de posts (empresas-marketing → como-elegir; 4 posts de precio → 2): esperar a tener 301 reales.
- Cifra de clientes: home dice 70, nosotros/contacto 57. Falta el dato real.
- Dirección física en schema: no hay calle en el repo.
- Falsos positivos de la revisión: CSS "duplicado" (es preload + noscript) y `poster` en videos (ya usan portada con carga diferida).

## Tercera ronda (misma fecha)

- Redirecciones para Netlify: `_redirects` vuelve a `include` de `_config.yml` (se había quitado el 17-09) y todas las reglas pasan a `301!` para ganarle a las páginas HTML de jekyll-redirect-from. Se mantienen los `redirect_from` porque el DNS sigue apuntando a GitHub Pages (A 185.199.108-111.153).
- Fusiones (con 301! + redirect_from):
  - /blog/empresas-marketing-digital-colombia/ → /blog/como-elegir-agencia-marketing-digital-colombia/
  - /blog/cuanto-cobra-agencia-publicidad-colombia/ → /blog/cuanto-cobra-una-agencia-de-marketing-digital-en-colombia/
  - /blog/cuanto-cuesta-y-rinde-marketing-digital/ → /blog/cuanto-cuesta-marketing-digital-colombia/
  - Precios de los posts alineados con `_servicios/*.html`; eliminados descuentos y cifras sin fuente.
- Creación audiovisual eliminada del sitio (páginas de sector, humans.txt, logos.yml, post por sector). Se mantiene solo la redirección a /servicios/branding/.
- Cifra de clientes unificada en "más de 70".
- Videos de testimonios: solo HTML + CSS (`<video controls preload="none" poster>`), sin JS ni facade. Se pierde el evento `video_testimonio_play` de dataLayer.
- Google Business Profile: "Since | Agencia de marketing digital", Cra. 59 #152-52 piso 4, Bogotá (4.738245, -74.0654466), 5,0 con 2 reseñas, tel. 301 329 1994. Dirección, geo y hasMap en el schema; dirección visible en footer y /contacto/.
- Pendiente: el teléfono del perfil (301 329 1994) no coincide con el del sitio (316 052 0942); el log del build fallido de Netlify.
