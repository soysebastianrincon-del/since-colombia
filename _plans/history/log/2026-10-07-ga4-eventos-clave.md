# 2026-10-07 — GA4: eventos clave (punto 4)

## Qué se pidió
- Propiedad del .com (497036253): quitar `page_view` como evento clave.
- Propiedad de Ecuador (525233801): marcar `whatsapp_contact` como evento clave.

## Por qué no se pudo hacer desde aquí
Los eventos clave solo se cambian en la administración de GA4 (no hay forma de hacerlo desde el código ni desde GTM). La cuenta de trabajo de Sofi solo tiene Search Console, no acceso a esas dos propiedades de Analytics. **No se tocó ninguna propiedad de GA4.**

## Verificado en el código (build `_site/` del 2026-10-07)
- GTM `GTM-M8WXMRJW` cargado desde `_includes/head.html` y `_layouts/default.html`.
- `<body data-wa-event="whatsapp_contact">` en `_layouts/default.html`; `js/lead-whatsapp.js` (v2.1) empuja el evento al `dataLayer`.
- Prueba en Chromium sobre la home construida: 8 de 8 enlaces a WhatsApp empujan **exactamente un** `whatsapp_contact` cada uno (sin doble conteo), con `button_location`, `page_path`, `page_context`, `device_type` y `language`.
- `js/code.js` ya no empuja su propio evento (evita el doble conteo).
- No se cambió ningún archivo del sitio: no hacía falta.

## Pendiente (manual, quien tenga acceso a GA4 — Julián)
Ruta: analytics.google.com → Administrar → Visualización de datos → Eventos clave.
1. Propiedad 497036253 (.com): en la fila `page_view`, menú ⋮ → "Dejar de marcar como evento clave". Hoy infla las conversiones: cada página vista cuenta como conversión.
2. Propiedad 525233801 (Ecuador): marcar la estrella de `whatsapp_contact`. Si no aparece en la lista (aún no ha llegado ningún evento), botón "Nuevo evento clave" → escribir `whatsapp_contact` exacto.
3. Comprobar en Informes → Tiempo real haciendo un clic de prueba en un botón de WhatsApp del sitio de Ecuador.

Nota: el sitio de Ecuador no está en este repo; no se pudo verificar que su GTM envíe `whatsapp_contact` a la propiedad 525233801. Conviene confirmarlo en Tiempo real al hacer el paso 3.
