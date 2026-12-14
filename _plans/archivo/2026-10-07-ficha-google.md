# 2026-10-07 — Ficha de Google (Perfil de Empresa) — punto 5

Ficha: https://maps.google.com/?cid=432875832094201644 · Place ID `ChIJS88dszCFP44RLJfTm0biAQY`

## Lo encontrado en la ficha (revisado 2026-10-07)
| Dato | Ficha de Google | Sitio web | ¿Coincide? |
|---|---|---|---|
| Teléfono | 301 329 1994 | 316 052 0942 (`site.telefono`, schema, 40 usos) | ❌ |
| Enlace de cita/reservas | `wa.me/573214173420` (otro número más) | WhatsApp 573160520942 | ❌ |
| Imagen de portada | muestra +57 301 329 1994 | — | ❌ |
| Dirección | Cra. 59 #152-52 4 piso, Bogotá | Cra. 59 #152-52, piso 4 | ✅ |
| Web | agenciasincemarketing.com | — | ✅ |
| Horario | L, X, J, V 8:30–18:00 · M 8:30–18:30 · S 8:30–12:00 | Schema y `/gracias/`: L–V 9:00–18:00, sin sábado | ❌ (sin confirmar cuál es el real) |
| Reseñas | 2 (5,0) | — | — |

La cuenta de trabajo de Sofi no administra la ficha (solo aparece "Sugerir un cambio"), así que no se cambió nada en Google. No se usó "Sugerir un cambio": esas sugerencias públicas las revisa Google y pueden rechazarse o quedar en conflicto con el dueño.

## Cambio en el sitio
- `_includes/footer.html`: enlace "¿Ya trabajas con nosotros? Déjanos tu reseña en Google" al enlace directo de reseña (`https://search.google.com/local/writereview?placeid=ChIJS88dszCFP44RLJfTm0biAQY`). Verificado que abre la ventana de reseña de la ficha correcta. Aparece en todas las páginas que usan el footer.
- No se agregó `AggregateRating` al schema: Google no permite marcar con schema las reseñas propias de una empresa en su propia web (reseñas "self-serving").

## Pendiente (manual, quien administre la ficha)
1. business.google.com → perfil Since → Editar perfil → Contacto → Teléfono: `316 052 0942`.
2. Cambiar el enlace de citas/reservas (`wa.me/573214173420`) a `https://wa.me/573160520942`.
3. Cambiar la imagen de portada que muestra 301 329 1994 (o quitarle el número).
4. Confirmar el horario real y dejar ficha y sitio iguales (si cambia el del sitio: `_includes/schema.html` `openingHoursSpecification` y `gracias.html`).
5. Pedir reseñas a clientes actuales con el enlace directo (sin incentivos y a todos por igual, no solo a los satisfechos: lo exige la política de Google).
