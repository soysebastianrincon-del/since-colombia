# 2026-08-07 (sesión 4) — Auditoría de meta tags y keywords en las 10 páginas de sector

## Contexto
El usuario pidió verificar SEO en las 10 landing pages de sector: (1) meta tags con codificación correcta, (2) keywords bien ubicadas y que resuelvan la intención de búsqueda real. Pidió usar Ranki/Ubersuggest desde su navegador (Chrome, ya autenticado) o Composio/Search Console.

## 1. Codificación de caracteres
Revisado `_includes/head.html`: `<meta charset="utf-8" />` está declarado correctamente como primer elemento del `<head>`, `<html lang="es-CO">`. Se escaneó el contenido de los 10 archivos buscando mojibake (`Ã©`, `Ã±`, etc.) — **ninguno encontrado**, todos los tildes/ñ se guardaron en UTF-8 real. Sin problemas de codificación.

## 2. Bug real encontrado: título duplicado por `head.html`
`_includes/head.html` arma el `<title>` así: si `page.title` NO contiene la palabra "Since", le agrega automáticamente " | Since Marketing" al final. Los 10 títulos originales (ej. "Agencia de Marketing Digital para Clínicas que Atrae Pacientes", 62 caracteres) no incluían "Since", así que el `<title>` real que ve Google terminaba en **~81 caracteres** (62 + 19 del sufijo automático) — muy por encima del límite práctico de ~60 caracteres antes de que Google trunque el título en el SERP. Esto afectaba a las 10 páginas por igual (bug sistemático, no de una sola página).

**Corregido:** los 10 títulos se reescribieron más cortos e incluyendo "| Since" explícitamente (para que `head.html` no vuelva a duplicar el sufijo), manteniendo el patrón "Agencia [de] Marketing Digital para [sector]" que coincide con cómo posicionan los competidores reales (ver sección 4). Resultado: todos entre 40 y 52 caracteres, dentro del límite seguro.

## 3. Bug real encontrado: meta description truncada a la mitad de una palabra
`_includes/head.html` aplica `page.description | truncate: 155` sobre la meta description. 5 de las 10 páginas (clínicas, abogados-y-contadores, constructoras, colegios, hoteles) tenían descripciones de 158–168 caracteres en el front matter — el filtro de Liquid las cortaba literalmente a la mitad de una palabra y les pegaba "..." (ej. "...gestión de reseñas. C..." en vez de terminar en "Cotiza ya."). **Corregido:** las 5 descripciones se acortaron a ≤155 caracteres manteniendo el CTA completo al final. Las otras 5 ya estaban dentro del límite.

## 4. Keywords: ¿están en el lugar correcto y resuelven la intención real?
Verificado con datos reales (no solo criterio editorial):

**Volumen de búsqueda (Ranki, Bulk Search Volume, Colombia):** las keywords exactas tipo "agencia de marketing digital para clínicas" tienen volumen muy bajo (~10-20 búsquedas/mes), tanto con "agencia de" como sin él. Es normal para nichos B2B de agencia tan específicos — el volumen real vendrá de la cola larga (variaciones, preguntas de FAQ), no de la frase exacta semilla.

**Intención de búsqueda (SERP real de Google, "agencia de marketing digital para clínicas colombia"):** los 9 primeros resultados orgánicos son TODOS páginas comerciales de agencia (landing pages de venta), no artículos de blog — confirma que el tipo de página que armamos (landing BOFU, no post) es el correcto para esta búsqueda. Dato interesante: varios competidores usan el término "marketing médico" en vez de "marketing digital para clínicas" — vale la pena considerar agregarlo como sinónimo en el cuerpo de esa página en una futura iteración, sin cambiar el H1/title (para no perder la keyword principal ya trabajada).

**Ubicación de la keyword:** en las 10 páginas, la keyword de sector aparece en: URL/slug, `title`, `h1`, primera línea de `description`, y en el `alt` de la imagen del hero — correcto según buenas prácticas on-page.

## Resumen de cambios en esta sesión
- 10 títulos acortados (40-52 caracteres) para evitar duplicación del sufijo de marca y truncamiento en Google.
- 5 meta descriptions acortadas a ≤155 caracteres para que no se corten a mitad de palabra.
- Nada que cambiar en codificación de caracteres (ya estaba correcta).
- Nada que cambiar en ubicación de keywords (ya estaba correcta), pero se documenta como oportunidad futura agregar "marketing médico" como sinónimo en la página de clínicas.

## Pendiente
- El rediseño de imágenes/CTAs (como el hecho en clínicas) sigue pendiente para las otras 9 páginas.
- No se verificó Google Search Console / Analytics reales (no se usó Composio en esta sesión, se usó Ranki vía navegador según lo pedido). Si se quiere cruzar con datos de posicionamiento real una vez el sitio esté indexado, hacerlo en una sesión futura.
