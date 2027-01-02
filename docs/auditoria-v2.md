# Auditoría independiente y propuesta visual V2

Fecha: 2 de enero de 2027. Autor: Claude Code. Responsable de aprobar: Bruno Palacios.

Se revisaron la web publicada (igual en contenido a `main`, f5a6a50) y la propuesta número 2 (`codex/unidades-v2`, e95390f). Las pruebas se hicieron con Chromium a 320, 390 y 1440 px sobre la exportación estática. No se tocó `main` ni producción.

## Conclusión

La V2 tiene una base técnica sana y mejora la V1: una página por unidad, textos en archivos propios y URL canónicas correctas. No conviene publicarla tal como está, porque ninguna consulta llega a la empresa y la portada pierde el mensaje de marca. Esta rama corrige ambos problemas. Bruno aprobó el 2 de enero de 2027 mostrar WhatsApp, correo y RUC.

## Hallazgos por prioridad

| Prioridad | Hallazgo y evidencia | Impacto | Estado en esta rama |
| --- | --- | --- | --- |
| Alta | El formulario solo copia texto. No hay teléfono, correo ni WhatsApp en ninguna página, ni en la publicada ni en la V2. | Un interesado no tiene cómo contactar. | Corregido: la consulta se abre en WhatsApp lista para enviar y el correo figura en el pie. Se cambian en `contenido/empresa.json`. Falta una prueba de recepción desde un móvil. |
| Alta | La V2 cambia el titular "De Huancayo a nuevos mercados" por "Unidades de negocio" y quita la presentación inicial. | La primera pantalla no dice quién es Bravera. | Corregido: titular recuperado y unidades justo debajo. |
| Alta | La página no muestra RUC ni Libro de Reclamaciones. | Resta confianza. El Libro debe revisarse antes de vender a consumidores por la web. | RUC añadido al pie. Libro pendiente. |
| Media | "Preparar consulta" saca al visitante de la unidad y lo lleva al final del inicio. | Un paso extra, sobre todo en móvil. | Corregido: formulario dentro de cada unidad. |
| Media | El permiso para recibir consultas depende de la posición en una lista (`areas.slice(0,5)`). | Reordenar unidades abriría consultas en Finance o Inmobiliaria. | Corregido: campo `recibeConsultas` en cada archivo. |
| Media | Un texto vacío en un JSON se publicaría sin aviso. | Tarjetas en blanco. | Corregido: la compilación se detiene e indica archivo y campo. |
| Media | Sin imagen para compartir, `sitemap.xml`, `robots.txt` ni datos estructurados. En producción los dos archivos devuelven 404. | Enlaces sin vista previa y menos señales para buscadores. | Corregido. |
| Media | Título, presentación y textos de la portada no se podían editar sin código. | Dependencia de un programador. | Corregido: `empresa.json` y editor ampliado. |
| Media | `braveracapital.com` y `www.braveracapital.com` responden lo mismo sin redirigir. | Dos direcciones para el mismo contenido. La URL canónica lo mitiga. | Pendiente en Hostinger: redirección 301 hacia www. |
| Baja | Las páginas de unidad no tienen pie ni enlaces a otras unidades. | Recorrido sin salida. | Corregido. |
| Baja | El botón se desactiva sin explicar el motivo y los enlaces del menú miden 20 px de alto. | Uso incómodo en móvil. | Corregido: aviso claro y zonas de 44 px. |
| Baja | La página de error publicada es la genérica de Hostinger, en inglés. | Mala imagen. | Corregido en la exportación. Comprobar en Hostinger que use `404.html`. |
| Baja | El repositorio es público. | Cualquiera puede leer código, guías y solicitudes de cambios. | Decisión de Bruno. No se incluyeron datos privados. |

Lo que ya estaba bien en la V2: compila sin errores, no tiene vulnerabilidades conocidas en dependencias, no desborda en móvil, axe no detecta fallos en inicio, Motors ni Finance, y las siete rutas tienen URL canónica.

## Propuesta visual

- **Identidad:** mismo logotipo, azul noche, dorado, crema, sol y montañas. Se añaden las tipografías Source Serif 4 y Archivo, servidas desde la propia web.
- **Fondo dinámico:** las curvas de nivel de la marca se mueven despacio. Se detienen con el botón "Pausar fondo", al salir de pantalla y cuando el equipo pide movimiento reducido.
- **Fotografías:** una por unidad, en la tarjeta y en la cabecera de su página. Al abrir una unidad, la foto se transforma de una a otra en los navegadores compatibles.
- **Honestidad:** las fotos son de archivo y el pie lo indica. No se añadieron cifras, clientes ni experiencia. Los ámbitos de trabajo salen de los textos que ya existían.

| | Antes (V2) | Propuesta |
| --- | --- | --- |
| Inicio, escritorio | ![Antes](capturas/antes-inicio-1440.webp) | ![Después](capturas/despues-inicio-1440.webp) |
| Inicio, móvil | ![Antes](capturas/antes-inicio-390.webp) | ![Después](capturas/despues-inicio-390.webp) |
| Motors | ![Antes](capturas/antes-motors-1440.webp) | ![Después](capturas/despues-motors-1440.webp) |

## Pruebas

- Compilación estática, tipos y `npm run verificar`: 8 páginas sin enlaces rotos.
- `npm audit`: 0 vulnerabilidades conocidas.
- axe en inicio, Motors, Finance y 404 a 390 px: 0 fallos. Es una revisión automática, no sustituye una prueba con lector de pantalla.
- Consulta preseleccionada por URL, copia con acentos, aviso de texto vacío, enlace de WhatsApp con el número correcto, sin enviar mensajes, pausa del fondo, movimiento reducido, 320 px y portada sin JavaScript: correctas.
- Editor: abre y devuelve idénticos `motors.json` y `empresa.json`, y rechaza un WhatsApp mal escrito.

Carga en móvil simulado (1,6 Mbps, procesador 4 veces más lento, mediana de 3, servidor local sin compresión):

| Página | V2 | Propuesta |
| --- | --- | --- |
| Inicio, contenido principal visible | 0,8 s | 0,9 s |
| Inicio, datos descargados | 512 KB | 1026 KB |
| Motors, contenido principal visible | 0,8 s | 0,9 s |
| Motors, datos descargados | 484 KB | 675 KB |

El aumento viene de las fotografías y tipografías. Las cifras no son comparables con las de Hostinger, que comprime los archivos.

## Limitaciones

- No se probó en un iPhone ni en Safari. Las animaciones al desplazar y la transición entre páginas dependen del navegador. Donde no existen, el contenido se ve igual sin ellas.
- Las fotos deben reemplazarse por imágenes propias cuando existan. Origen en `contenido/fotos/CREDITOS.md`.
- Antes de publicar conviene confirmar qué unidades están habilitadas para ofrecer servicios.

## Cómo revertir

Cerrar la solicitud de cambios sin integrar. Si ya se integró, usar **Revert** en GitHub. Nada de esto publica en Hostinger.
