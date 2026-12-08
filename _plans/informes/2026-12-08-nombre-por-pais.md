# Nombre de Since por país: «Since Marketing» + país (2026-12-08)

Escrito por `seo-marca`. Orden: `claude-personal/planes/2026-12-08-since-por-pais-fichas-y-estudio-de-keywords-de-colombia-ecua.md`, casilla 11. Solo lectura de los sitios; nada se tocó.

## Resumen para decidir

- **Regla común: el núcleo del nombre es «Since Marketing» y el país va detrás** («Since Marketing Colombia», «Since Marketing Ecuador», «Since Marketing México»). Nunca «Since» a secas: la consulta «since» tiene 775 impresiones en Colombia, 2 clics y posición 11,8 (palabra inglesa corriente); «since marketing» tiene 17 impresiones, 8 clics y posición 1.
- **Nadie busca la marca con el país.** En 91 días, las consultas que contienen «since» en los dos sitios con datos suman una sola con país («since colombia», 1 impresión en cada propiedad). El país en el nombre no sirve para captar búsquedas; sirve para que cada sitio se presente como agencia de su país y para que Google no confunda los tres sitios.
- **Relación en schema: ninguna jerárquica.** Tres `Organization` con `@id` propios, el mismo `Brand` repetido por valor y `sameAs` solo con perfiles propios de cada país. Sin `parentOrganization`, sin `subOrganization`, sin los sitios hermanos en `sameAs`. Detalle y fuentes en la sección 5.
- **Cuatro hallazgos que contradicen decisiones fijas** (sección 7): el pie de México dice «Equipo en Bogotá»; el schema de México dice «sede en Bogotá que atiende en remoto»; el schema de Ecuador publica la dirección de Bogotá; el pie de Colombia dice «También estamos en Ecuador».

## Tabla resumen: país × pieza → recomendación

| Pieza | Colombia | Ecuador | México |
|---|---|---|---|
| Nombre junto al logo (texto alternativo y descriptor) | alt «Since Marketing Colombia»; descriptor «Agencia de marketing digital en Colombia» solo si el logo no dice «Marketing» | alt «Since Marketing Ecuador»; descriptor igual con Ecuador | alt «Since Marketing México»; descriptor igual con México |
| Sufijo del `<title>` | `\| Since Marketing` | `\| Since Marketing` | `\| Since Marketing` (hoy `\| Since`) |
| `name` de `Organization` | «Since Marketing Colombia» | «Since Marketing Ecuador» | «Since Marketing México» |
| `alternateName` de `Organization` | «Since Marketing» y «agenciasincemarketing.com» | «Since Marketing» y «agenciamarketingecuador.com» | «Since Marketing» y «sincemarketing.mx» |
| `name` y `alternateName` de `WebSite` (nombre del sitio en Google) | igual que `Organization` | igual que `Organization` | igual que `Organization` |
| `og:site_name` | «Since Marketing Colombia» (hoy «Since Marketing») | «Since Marketing Ecuador» (ya está) | «Since Marketing México» (hoy «Since México») |
| Firma del pie | «© 2026 Since Marketing Colombia. Todos los derechos reservados.» | «© 2026 Since Marketing Ecuador. Todos los derechos reservados.» | «© 2026 Since Marketing México. Todos los derechos reservados.» |
| Cómo nombra las otras dos sedes | «Since Marketing Ecuador» y «Since Marketing México» | «Since Marketing Colombia» y «Since Marketing México» | «Since Marketing Colombia» y «Since Marketing Ecuador» |
| Relación en schema | `brand` compartido por valor; `sameAs` propio; sin parent ni sub | igual | igual |

Cifras de Search Console que sostienen la tabla (cuenta `seo`, ventana 2026-09-06 a 2026-12-05, 91 días, búsqueda web, consultas que contienen «since», dimensión consulta; los cortes por país se sacaron con país filtrado o con la dimensión país sola):

| Propiedad y país del buscador | Impresiones | Clics | Consultas relevantes |
|---|---|---|---|
| agenciasincemarketing.com, Colombia | 807 | 10 | «since» 775 impr / 2 clics / pos 11,8; «since marketing» 17 / 8 / pos 1; «since colombia» 1 impr, pos 12 |
| agenciasincemarketing.com, Ecuador | 12 | 3 | «since marketing» 8 / 3 / pos 2; «since empresa» 2 / 0 / pos 2,5; «since colombia» 1 |
| agenciasincemarketing.com, Venezuela | 5 | 3 | «since marketing» 4 / 3 / pos 1; «since.com» 1 |
| agenciasincemarketing.com, México | 12 | 0 | «since web» 8 / 0 / pos 8,9; «since empresa» 3; «since marketing» 1 / pos 1 |
| agenciasincemarketing.com, Panamá | 1 | 0 | «customer since» (sin relación con la marca) |
| agenciamarketingecuador.com, Ecuador | 26 | 5 | «since marketing» 8 / 4 / pos 1; «sistema since» 8 / 0 / pos 4,5; «since» 4 / 0 / pos 4,8; «since empresa» 2 / 1; «since 2018», «marca since», «web since», «company since» 1 cada una |
| agenciamarketingecuador.com, otros países | 17 | 0 | Colombia 6, Venezuela 4, EE. UU. 3, México 2, España 1, Perú 1 |

Límites de estas cifras: son 3 a 10 clics por país, así que indican el hábito (se busca «since marketing» sin país), no una proporción. La consulta «since» de Colombia trae resultados no relacionados («que significa since en un logo», «customer since», «since 2021», «diseño de paginas web en sincelejo»). México no tiene propiedad en Search Console porque el sitio no está publicado: las 12 impresiones de México salen de la propiedad de Colombia.

## 1. Lo que usan hoy los tres sitios

| Pieza | Colombia | Ecuador | México |
|---|---|---|---|
| `title` en `_config.yml` | «Since Marketing» | «Since Marketing Ecuador» | «Since México» |
| Logo (`alt` y `title`) | «Since Logo» | «Since Logo» | sin revisar (el tema compartido) |
| Sufijo del `<title>` | `head.html` agrega « \| {{ site.title }}» si el título mide 41 caracteres o menos y no contiene «Since» | `head.html` usa solo `seo_title` o `title`: sin sufijo de marca. Ejemplo: «Agencia de Marketing Digital en Ecuador \| Planes desde $180/mes» | «Agencia de marketing digital en México con precios \| Since» |
| `og:site_name` | `site.title` = «Since Marketing» | `site.title` = «Since Marketing Ecuador» | no revisado (viene del tema) |
| `Organization.name` y `alternateName` | «Since Marketing» (`site.title`); sin `alternateName` | `site.title`; sin `alternateName` | «Since Marketing» con `alternateName` «Since México» |
| Pie | «©Agencia Since Marketing {año} Todos los derechos reservados»; «También estamos en Ecuador: agenciamarketingecuador.com» | «©Agencia Since Marketing {año} Todos los derechos reservados»; en `/contacto/`: «Since en Colombia: Since Marketing Colombia» | `pie_texto`: «Agencia de marketing digital para empresas de México. Equipo en Bogotá, Colombia.» |
| H1 de la home | «Agencia de marketing digital en Colombia / Since Marketing» | por revisar | por revisar |
| `sameAs` | redes de Colombia | redes de Ecuador en `_config.yml`; el schema usa las de Colombia según el estudio de mercados | los sitios de otros países ya lanzados |
| Ficha de Google de Bogotá (en el mapa incrustado) | «Since \| Agencia de marketing digital» | la misma | no existe |

Sobre el mapa: el nombre de la ficha de Google no es «Since Marketing». Es asunto de `seo-local` (nombre, dirección y teléfono coherentes), pero afecta a esta propuesta: conviene que la ficha, el nombre del schema y el pie digan lo mismo en Colombia.

## 2. Nombre junto al logo

El logo es una imagen (amarillo y blanco sobre negro) y el mismo diseño va en los tres países. No pude abrir la imagen para ver si dice «Since» o «Since Marketing».

| Opción | Colombia | Ecuador | México | Motivo |
|---|---|---|---|---|
| A (recomendada) | `alt` «Since Marketing Colombia»; descriptor «Agencia de marketing digital en Colombia» bajo el logo en una línea, igual en los tres | ídem con Ecuador | ídem con México | Cada sitio se lee como agencia de su país sin cambiar el diseño: solo cambia una variable (`pais`). El país y el servicio quedan en el HTML servido. |
| B | `alt` «Since Marketing Colombia», sin descriptor | ídem | ídem | Si el diseño aprobado no admite una línea más. Pierde la señal visible de país. |
| C | `alt` «Since» | ídem | ídem | No recomendada: «since» solo mide 775 impresiones y 2 clics en Colombia y es palabra inglesa; hoy es el `alt` («Since Logo») y no dice marca ni país. |

Condición de A: si el logo ya dice «Marketing», el descriptor debe ser solo «Agencia de marketing digital · País» sin repetir la marca. Lo decide `web-ui` al ver el archivo. El texto de México no debe nombrar a Bogotá.

## 3. Sufijo del `<title>`

| Opción | Efecto | Motivo |
|---|---|---|
| A (recomendada, los tres países) | `\| Since Marketing` | 17 caracteres. El país ya va en la keyword del título («…en Colombia», «…en Ecuador», «…en México»), así que no se repite. La búsqueda real es «since marketing» (pos 1 en los dos sitios con datos). |
| B | `\| Since Marketing {País}` solo cuando el título no contiene el país y cabe | Suma 8 a 10 caracteres; útil en títulos de blog sin país. Con el tope de 60 caracteres se usará poco. |
| C | `\| Since` (México hoy) | Descartada: «since» sola es ambigua. |

Colombia: la regla actual del `head.html` ya hace A salvo que `title` pase a ser «Since Marketing Colombia» (ver sección 6). Ecuador: añadir el sufijo A donde el título mida 43 caracteres o menos; hoy ninguno lo lleva. México: cambiar «Since» por «Since Marketing».

## 4. `name`, `alternateName`, WebSite y `og:site_name`

Fuente de Google sobre nombre del sitio: https://developers.google.com/search/docs/appearance/site-names. Dice que la generación es automática y que el dato más importante es `WebSite` en la home; que también considera `og:site_name`, `<title>` y los encabezados; que se use el nombre de forma consistente en la home; y que el sistema «generally won't use the same site name for two different sites that are global in nature», por eso recomienda `alternateName`, y como respaldo el dominio en minúsculas (ejemplo de Google: `"alternateName": ["BT", "B-T", "Burnt Toast Shop", "example.com"]`).

| Opción | `name` | `alternateName` | Motivo |
|---|---|---|---|
| A (recomendada) | «Since Marketing {País}» | «Since Marketing» y el dominio en minúsculas | Tres nombres distintos para tres sitios de la misma marca: evita que Google deba elegir entre tres sitios con nombre idéntico; el núcleo «Since Marketing» queda como alternativa y es lo que escribe la gente. |
| B | «Since Marketing» en los tres | «Since Marketing {País}» | Máxima coherencia de marca, pero el riesgo que cita Google (mismo nombre en varios sitios) cae sobre los tres, y la entidad de Ecuador y la de México se leerían como el mismo negocio con otra dirección. |
| C | «Since {País}» | «Since Marketing» | Descartada: «since» sola pierde la keyword de marca; es la grafía actual de México («Since México») y la que menos se busca. |

`og:site_name` toma el mismo valor que `name` (A). Colombia pasa de «Since Marketing» a «Since Marketing Colombia»; México de «Since México» a «Since Marketing México»; Ecuador ya lo tiene. El `Organization` y el `WebSite` de cada sitio usan el mismo nombre, como pide Google para consistencia con la home.

## 5. Relación entre las tres entidades en schema

Fuentes consultadas hoy:

- `subOrganization`: https://schema.org/subOrganization. Definición: «A relationship between two organizations where the first includes the second, e.g., as a subsidiary.»
- `parentOrganization`: https://schema.org/parentOrganization. «The larger organization that this organization is a subOrganization of, if any.»
- `brand`: https://schema.org/brand. «The brand(s) associated with a product or service, or the brand(s) maintained by an organization or business person.» Admite `Brand` u `Organization`; se usa en `Organization`.
- `sameAs`: https://schema.org/sameAs. «URL of a reference Web page that unambiguously indicates the item's identity.»
- Google, datos estructurados de `Organization`: https://developers.google.com/search/docs/appearance/structured-data/organization. Lista `sameAs` como «The URL of a page on another website with additional information about your organization», con el ejemplo de un perfil en red social o sitio de reseñas; `url` ayuda a identificar de forma única a la organización; recomienda `name` o `alternateName`, `address` o `telephone`, `url` o `logo`. La página no menciona `parentOrganization` ni `subOrganization`: Google no los usa para esta función.

| Opción | Qué dice al lector de máquina | Veredicto |
|---|---|---|
| A. `parentOrganization` de Ecuador y México hacia Colombia | Ecuador y México son parte de la organización de Colombia | Descartada: es la relación de filial que Julián pidió no presentar. Además Google no la documenta. |
| B. `subOrganization` en Colombia | Colombia incluye a Ecuador y México | Descartada: mismo mensaje, en sentido inverso. |
| C. Los sitios hermanos en `sameAs` | Las tres URL son la misma entidad | Descartada: `sameAs` dice que dos URL describen el mismo ítem. Tres organizaciones por país con teléfono, moneda y mercado propios no son un solo ítem; mezclarlas funde las tres en una y contradice el texto de cada sitio. México lo hace hoy (`sameAs` = sitios de otros países lanzados) y el estudio de mercados ya pedía quitarlo. |
| D (recomendada). Ninguna relación entre entidades y `brand` repetido por valor | Cada sitio tiene su `Organization`; las tres declaran el mismo `brand` («Since Marketing»), el mismo `alternateName` y el mismo `foundingDate` | Reconoce la misma marca por coincidencia de nombre, logo y fundación, sin enlazar entidades ni afirmar propiedad. El vínculo entre sitios queda en enlaces HTML visibles. |
| E. Ninguna relación ni `brand` | Entidades sin vínculo | Válida si `seo-schema` prefiere no repetir `brand`; deja solo la señal del nombre. |

Forma de D (para `seo-schema`):

```json
{
  "@type": ["Organization", "ProfessionalService"],
  "@id": "https://agenciamarketingecuador.com/#organization",
  "name": "Since Marketing Ecuador",
  "alternateName": ["Since Marketing", "agenciamarketingecuador.com"],
  "brand": { "@type": "Brand", "name": "Since Marketing" },
  "url": "https://agenciamarketingecuador.com/",
  "sameAs": ["<perfiles propios de Ecuador>"]
}
```

Reglas de D:

- `sameAs` solo con perfiles de ese país que existan y abran: hoy Ecuador tiene Instagram, Facebook, LinkedIn y TikTok propios en `_config.yml` y Colombia tiene los suyos; México: `[dato]`. Nunca la URL de un sitio hermano ni un perfil de otro país.
- Si Since confirma una estructura legal con la misma persona jurídica en varios países, se puede revisar; la decisión sobre filiales es de Julián, no de este informe.
- `legalName` y `taxID` (NIT, RUC, RFC) por país cuando existan; nunca el de otro país.
- `address` solo donde haya oficina. Ecuador y México: sin `address`. Colombia: Bogotá.
- `areaServed`: Colombia, Venezuela y Panamá en el sitio de Colombia; Ecuador y México, su país.
- `brand` repetido no necesita `@id`: es un objeto por valor idéntico en los tres, sin referencias cruzadas.

Lo que esto no garantiza: Google no documenta que dos `Organization` con el mismo `brand` se agrupen, ni que un panel de conocimiento los una. Es una señal, no una instrucción.

## 6. Firma del pie y enlaces entre sitios

**Firma.** Hoy: «©Agencia Since Marketing {año} Todos los derechos reservados» en Colombia y Ecuador, idéntica y sin país.

| Opción | Texto | Motivo |
|---|---|---|
| A (recomendada) | «© {año} Since Marketing {País}. Todos los derechos reservados.» | Un solo texto con una variable; el país aparece en el HTML de cada sitio. Quita «Agencia» pegado a la marca. |
| B | «© {año} Since Marketing {País}, agencia de marketing digital» | Suma el descriptor, pero alarga el pie en móvil (390 y 320 px). |
| C | Dejarla como está | Colombia y Ecuador firman idéntico: no distingue la entidad. |

La línea de créditos de `/contacto/` (juli.com.co y sebastianrincon.co) no cambia con esta propuesta.

**Enlaces entre sitios.**

| Opción | Etiqueta del bloque | Texto del enlace |
|---|---|---|
| A (recomendada) | «Since Marketing en otros países» | «Since Marketing Ecuador» · «Since Marketing México» (para Colombia), con `title` «Sitio de Since Marketing en Ecuador» |
| B | «Nuestras sedes» | los mismos |
| C | «También estamos en Ecuador» (hoy) | Descartada: «estamos» afirma presencia en Ecuador desde el sitio de Colombia, que es lo que Julián pidió no decir. |

Julián llamó a estos sitios «sedes aparte». En español «sede» sugiere una oficina, y en Ecuador y México no hay oficina; por eso recomiendo A. Si quiere conservar «sedes», B es compatible con sus palabras y queda bajo su decisión. Ningún enlace dice dónde está el equipo ni quién atiende a quién. México nunca menciona Bogotá; Colombia no dice que atiende a Ecuador o México.

México, antes de publicar: el dominio `sincemarketing.mx` aún no está comprado. Hasta entonces, el sitio de México no debe aparecer en los enlaces de Colombia y Ecuador, ni en `sameAs` ni en `alternateName`. Y si el dominio comprado fuera otro, `alternateName` usa el real.

## 7. Texto actual que contradice las decisiones fijas

Para `seo-redactor`, `seo-schema` y `web-jekyll`, sin tocar desde aquí:

| Archivo | Texto actual | Decisión que contradice | Qué hacer |
|---|---|---|---|
| `since-mexico/_config.yml`, `pie_texto` | «Agencia de marketing digital para empresas de México. Equipo en Bogotá, Colombia.» | México debe presentarse como agencia de México; ningún sitio dice que se atiende desde Colombia | Quitar «Equipo en Bogotá, Colombia» |
| `since-mexico/_includes/schema.html`, `Organization.description` | «Agencia de marketing digital con sede en Bogotá que atiende en remoto a empresas de México, Colombia y Ecuador.» | Idem; además lista tres países | Reescribir con México solamente |
| `since-ecuador` `schema.html` (según el estudio de mercados, sección 10) | `ProfessionalService` con dirección de Bogotá | Sin oficina en Ecuador; no se inventa dirección | Quitar `address` de Ecuador |
| `since-web/_includes/footer.html` | «También estamos en Ecuador» | Sede aparte, nunca filial; sin afirmar presencia | Ver sección 6 |
| `since-mexico/_includes/schema.html`, `sameAs` | URL de los otros países | `sameAs` no relaciona hermanos | Perfiles propios de México |
| `since-ecuador/_config.yml`, `mapa` | Embed del mapa de Bogotá | Ecuador sin oficina | Si el mapa se pinta en Ecuador (`_includes/mapa.html`), no mostrarlo allí |

## 8. Cómo nombran su sede de cada país otras agencias

Lo que comprobé:

- **agenciadigitalamd.com** (el caso ya revisado). Solo revisé la home hoy. `<title>`: «Agencia de Marketing Digital en Bogotá | AMD Agencia Digital». `og:site_name`: «AMD Agencia de Marketing Digital». Schema `Organization` con `name` «AMD Agencia de Marketing Digital» y `alternateName` «AMD Agencia Digital». Sin `hreflang` y sin enlaces visibles a dominios de otros países en la home. El país va en el título y en el H1 («en Bogotá»), nunca en el nombre del sitio. Cuenta «+13 países con casos de éxito». No pude ver los dominios por país que mencionó el encargo: no hay evidencia en esta página, así que no apoyo ninguna opción de Since en ese ejemplo salvo el patrón descriptor en el título, nombre corto como alternativa.
- No busqué otras agencias en la web abierta: el buscador de esta herramienta está limitado a EE. UU. y el encargo no pedía más. Queda como mejora (sección 11).

Lectura prudente de AMD: el nombre corto («AMD Agencia Digital») va como `alternateName` y el sufijo del título, y el país va en la keyword del título. La recomendación A de Since hace lo mismo.

## 9. Verificado y sin verificar

| Dato | Estado |
|---|---|
| Cifras de Search Console por país y consulta | Verificado el 2026-12-08 con Composio, cuenta `seo`, propiedades `https://agenciasincemarketing.com/` y `https://agenciamarketingecuador.com/`, 2026-09-06 a 2026-12-05, búsqueda web, `data_state` final. Dimensión consulta sola para Colombia y Ecuador; los cortes de México, Venezuela y Panamá usan país × consulta porque el filtro por país con consulta sola no separa países en la propiedad de Colombia. Las cifras de impresiones de esos tres son pocas y no se suman con las de Colombia. |
| Total de la propiedad de Colombia para «since» en otros países (Argentina 6, Chile 9, Alemania 4, España 14 y más) | Solo vi una parte de la lista; no entra en la tabla. Los que vi tienen 0 clics. |
| Textos de `_config.yml`, `head.html`, `footer.html`, `schema.html` | Leídos hoy en los tres repos. El `head.html` y el pie de México vienen del tema compartido y no los abrí. |
| URL citadas de schema.org y Google | Abiertas hoy: las cuatro de la sección 5 y la de nombres de sitio. |
| `agenciadigitalamd.com` | Solo la home. |
| Imagen del logo (¿dice «Marketing»?) | Sin revisar. |
| Perfiles `sameAs` de Colombia y Ecuador | Sin abrir uno por uno: es la auditoría de perfiles que sigue (sección 10). |
| Nombre exacto de la ficha de Google | Visto solo en el embed del mapa («Since \| Agencia de marketing digital»). |
| Grafía oficial del nombre | `[dato]`: la ficha lo deja abierto. Esta propuesta usa «Since Marketing» como Julián la fijó el 2026-12-08. |

## 10. Pendiente o bloqueado

- Decisión de Julián: «sedes» o «otros países» para el bloque de enlaces (sección 6).
- Decisión de Julián: `name` con país (A, recomendada) o sin país (B), sección 4.
- `web-ui`: abrir el logo y decidir el descriptor (sección 2).
- `seo-local`: nombre de la ficha de Google de Bogotá frente a «Since Marketing Colombia». Cambiarlo es acción sobre una cuenta externa.
- `seo-marca` (siguiente ronda, cuando se publiquen los cambios): auditar que cada URL de `sameAs` abre y es del negocio; hoy no lo hice.
- México: dominio `sincemarketing.mx` sin comprar; sin Search Console, perfiles de redes ni WhatsApp (`[dato]`). Línea base de marca de México: sin datos hasta publicar.
- Una vez cambiados los nombres, volver a medir la línea base de marca con el filtro de consultas de marca de Search Console (https://developers.google.com/search/blog/2025/11/search-console-branded-filter), revisando que la clasificación automática incluya «since marketing», «since empresa», «sistema since» y los errores de escritura.

## 11. Mejoras propuestas

- Guardar en `_config.yml` de cada sitio dos variables, `marca` («Since Marketing») y `pais_nombre`, y que `title`, `og:site_name`, `Organization`, `WebSite` y pie las usen: hoy `site.title` hace de nombre, de sufijo y de `og:site_name`, y cambiarlo en Colombia a «Since Marketing Colombia» alargaría el sufijo del título.
- Con el tema compartido `since-tema`, un solo include de nombre con la variable `pais` evita que Colombia, Ecuador y México diverjan otra vez.
- Una ronda de `seo-serp` o `ia-fuentes` sobre cómo nombran su sede de cada país 3 o 4 agencias de la región con dominio por país: hoy el único caso revisado es AMD y no tiene sedes en otros países visibles.
- Perfiles de Since en cada país (Instagram, LinkedIn, Facebook, TikTok) con el mismo nombre «Since Marketing {País}» y enlace al sitio del país: ya existen para Colombia y Ecuador con nombres de usuario distintos (`sinceagenciamarketingdigital` y `sincemarketingecuador`); México por crear (lo toma `cli-redes`).
- La consulta «since» sola en Colombia (775 impresiones, 2 clics) no es una búsqueda de marca comprobada: no se persigue como keyword de marca.
