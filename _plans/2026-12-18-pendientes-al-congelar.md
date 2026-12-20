# Pendientes de Since Colombia al congelar (18-dic-2026)

Juli congeló a Since el 18-dic-2026. Esto viene de la tarjeta de Trello «[CODEX] Recuperar la medición de whatsapp_contact en Since Colombia (22 → 4)», archivada ese día.

## Medición de whatsapp_contact
- canales.js 3.2 (publicado el 17-nov, commits 352bf19 y eb4fed3, también en since-ecuador): en PC el evento se cuenta al elegir App o Web, no al abrir el selector; en móvil, en el clic. Anotación en GA4 del 17-nov por el cambio de criterio.
- GTM Since Web versión 18 (14-nov): la etiqueta de whatsapp_contact envía button_location y contact_method. Dimensiones personalizadas registradas en GA4 ese día. Rollback: versión 17.
- Las pruebas del 17-nov dejaron unos 30 whatsapp_contact de prueba en GA4.
- Botones amarillos a WhatsApp pasados a verde con una regla en buttons.css.
- Pendiente: prueba en un celular real (tocar un botón de WhatsApp y ver 1 whatsapp_contact en Tiempo real).

## Hallazgo del 9-dic: Google Ads dejó de traer tráfico el 1-dic
- GA4 properties/497036253, Paid Search: 13 a 23 sesiones diarias del 21 al 30-nov y 0 sesiones todos los días del 1 al 8-dic. La caída de contactos vino de la pauta, no de la medición.
- Semana 21-27 nov: 126 sesiones y 20 eventos clave; semana 28 nov-4 dic: 49 sesiones y 5 eventos clave.
- Falta confirmar con pauta si la parada del 1-dic fue a propósito.
- Las sesiones de Paid Search llegan con campaña «(organic)» o «(not set)»: falta enlazar Google Ads con GA4 o activar el etiquetado automático.
- Antes, la pausa de pauta del 27-oct ya estaba confirmada por Juli.
