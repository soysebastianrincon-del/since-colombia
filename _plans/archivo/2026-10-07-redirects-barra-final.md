# 2026-10-07 — Redirecciones en un solo salto (Cloudflare)

## Problema
- `/landing-leadsy` respondía 200: la regla existía solo como `/landing-leadsy/` y `/landing-leadsy.html`. Pages servía `_site/landing-leadsy.html`, que es el **stub de `redirect_from`** de `index.html` (meta refresh), no la landing original (`landing-leadsy.html` tiene `published: false` y no se genera).
- `/privacidad/` hacía 308 → `/privacidad` → 301: la regla existía solo sin barra; Pages normaliza la barra (por el stub `_site/privacidad.html`) antes de aplicar el 301.
- Causa común: Pages y Bulk Redirects comparan la ruta **exacta**. Afectaba a los 40 orígenes que tenían una sola variante (p. ej. `/publicidad-digital-medellin` sin barra también daba 308 + 301).

## Cambios
- `_redirects`: 40 variantes añadidas (43 → 83 reglas) + nota de la regla de barra final en la cabecera.
- `/QUICK_START(/)` → `/` (antes `/404.html`, que en Pages hace 308 a `/404` y responde 200: soft 404 en dos saltos).
- `_plans/cloudflare-bulk-redirects.csv` creado (no existía): 83 filas, sin cabecera, columnas `source_url,target_url,status_code,preserve_query_string,include_subdomains,subpath_matching,preserve_path_suffix` = `dominio/ruta,https://dominio/destino,301,TRUE,TRUE,FALSE,FALSE`.
- Verificado: todos los destinos existen en `_site`, ninguno es a su vez origen (sin cadenas), todos 301 con `/` final.

## Pendiente (manual en Cloudflare)
1. Deploy a Pages (con eso `_redirects` ya deja todo en un salto).
2. Bulk Redirects: importar el CSV en una lista y crear la regla que la use (capa en el edge, antes de Pages).
3. Verificar con `curl -sI` las dos variantes de `/landing-leadsy` y `/privacidad`.

## Verificación en producción (18:20)
Tras el deploy del commit `5148408`: las 83 direcciones probadas desde Chrome dan 1 solo salto, llegan al destino esperado y responden 200. Bulk Redirects no se configuró (sin acceso al panel); no hace falta.
