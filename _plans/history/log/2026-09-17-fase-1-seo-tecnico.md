# 2026-09-17 — Fase 1 SEO técnico: rastreo, redirecciones y enlaces

Plan: `_plans/sofi/fase-1-rastreo-redirecciones-enlaces.md` (eliminado al completarse; ver `_plans/history/informe-plan-seo-tecnico-since-2026-09-17.md`) · Fuente: `auditorias-since-colombia/lighthouse-report-agenciasincemarketing.com.csv`

## 1.1 Hosting y 301 en producción — CONFIRMADO ROTO
- curl bloqueado por allowlist de red en ambos entornos; verificación hecha con WebFetch + Chrome.
- Resultado real (2026-09-17): **404** en `/servicios/creacion-audiovisual/`, `/publicidad-digital-medellin/`, `/casos-exito/`, `/blog/marketing-b2b-empresas/`. Control: `/marketing-digital-medellin/` y `/robots.txt` responden 200.
- Hosting: GitHub Pages (`CNAME`, gem `github-pages`, remoto `github.com/Klerpson/since-web`). **`_redirects` nunca funcionó** en este hosting.
- 1.1b ejecutada (aprobada por Sofi): `jekyll-redirect-from` (whitelist GH Pages, 0.16.0 ya en Gemfile.lock).
  - `_config.yml`: `plugins: [jekyll-redirect-from]`; `_redirects` quitado de `include:` (ya no se publica).
  - `redirect_from:` agregado en 21 páginas destino = 39 orígenes (todas las reglas salvo `/QUICK_START/` → `/404.html`, que se deja como 404 real).
  - `_redirects` se conserva como inventario de referencia (cabecera reescrita).
  - Las páginas redirect del plugin llevan `sitemap: false` → el `sitemap.xml` custom las excluye.

### Verificación local (tras reiniciar `jekyll serve`)
- `_site/` contiene las páginas de redirección (meta refresh + canonical + `noindex`): 0 errores al comparar cada origen de `_redirects` con su destino. `_site/_redirects` ya no se publica.
- Chrome (127.0.0.1:4000): `/publicidad-digital-medellin/`→`/marketing-digital-medellin/`, `/servicios/creacion-audiovisual/`→`/servicios/branding/`, `/privacidad`→`/politica-privacidad/`, `/casos-exito/`→`/casos-exito-latinoamerica/`, `/blog/manejo-profesional-redes-sociales/`→destino final en 1 salto, `/QUICK_START/`→404.
- Ninguna página de redirección entra en `sitemap.xml` (77 URLs). En local el destino sale con `localhost` (jekyll serve); en producción usa `url: https://agenciasincemarketing.com`.
- Pendiente tras deploy (lo hace Sofi al final de las 4 fases): re-verificar en producción.

## 1.2 Enlace roto `/servicios/creacion-audiovisual/`
- Decisión Sofi: quitar el enlace y dejar texto plano (ningún servicio actual ofrece audiovisual).
- Editados: `marketing-digital-para-constructoras.html:107`, `-hoteles-y-turismo.html:107`, `-restaurantes.html:103`.
- `.claude/CLAUDE.md`: eliminada la línea de "Creación Audiovisual" como servicio activo.

## 1.3 Cadena de redirección
- `/blog/manejo-profesional-redes-sociales/` ahora va directo a `/blog/como-funciona-manejo-redes-sociales-empresas-colombia/`.
- ⚠️ Pendiente fuera de alcance: ese destino tiene `noindex: true` (decisión de meta robots/contenido).

## 1.4 Enlaces internos a URLs redirigidas
- Script sobre fuentes y sobre `_site/` (HTML + XML): las únicas coincidencias eran los 3 enlaces de 1.2. Tras el fix: **0**.

## 1.5 Auditoría SEO que falla (92/100)
- PageSpeed Insights (móvil, 2026-09-17) en `/` y en Guayaquil: ambas 92, única auditoría fallando: **`link-text`** → enlace "Más información" hacia `/politica-privacidad/` en `_includes/cookie-banner.html` (presente en todas las páginas).
- Fix: texto cambiado a "Consulta nuestra política de privacidad". Barrido de `_site/` con lista de textos genéricos (es/en): 0 coincidencias.
- Guayaquil ya no reproduce el 85 del CSV (hoy 92 con la misma auditoría); no hay 2.ª auditoría que corregir.
- El botón flotante `href="#"` NO es la causa (lo reescribe `lead-whatsapp.js`).
- Dato para Fase 2: CrUX (usuarios reales, 28 días) de la home da **CLS 0, LCP 1,8 s** — el CLS ≈1 del CSV es de laboratorio; medir antes de tocar plantilla.

## 1.6 `<body>` inválido
- Confirmado roto en build y en producción: `data-wa-message="…"Hablemos de tu proyecto" | strip -%} ()"` (restos del commit 657c177 "Whatsapp fixed").
- Fix en `_layouts/default.html:17`: solo quedan `data-wa-phone`, `data-wa-message`, `data-wa-context`. Verificado en `_site/` y en Chrome local: atributos limpios y `LeadWhatsApp` cargado.

## 1.7 Sitemap duplicado de `/autor/julian-franco/`
- Producción: `/sitemap.xml` es `urlset` único (≈77-80 URLs), julian-franco aparece 1 vez; `/sitemap_index.xml` → 404. `robots.txt` solo declara `sitemap.xml`. Feeds/llms.txt no lo incluyen.
- No hay duplicado hoy. El bloque `sitemap:` de `_config.yml` es config muerta (jekyll-sitemap no está en `plugins`), se deja; opcional borrarlo.
- Pendiente fuera del repo: revisar en Search Console qué sitemaps están enviados.

## Notas
- `_site/` está versionado en git aunque está en `.gitignore` (59 archivos trackeados). Conviene `git rm -r --cached _site` (decisión del equipo).
- Edición con python `newline=''`, sin CRLF/NUL.
