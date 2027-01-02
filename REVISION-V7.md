# Portal visual V7

Rama `claude/portal-visual-v7`, desde `codex/portal-lanzamiento` en db30a31. Responsable de aprobar: Bruno Palacios. No integrar ni publicar sin su aprobación.

## Qué cambia

- **Portada.** Las siete fotografías comparten tamaño y siguen un mismo perfil de cordillera, con los cortes rectos del logotipo. En móvil el perfil gira y recorre el borde de las fotos. Las siete se leen en la primera pantalla y ninguna domina.
- **Transiciones.** La foto y el nombre viajan de la portada a la página de la unidad, cuya cabecera termina en el mismo tramo de cordillera. Al elegir un servicio, el formulario lo muestra y recibe el foco.
- **Páginas internas.** Cada actividad tiene un dibujo propio: revisión de un vehículo, estantería y pallet, red de una sede, ruta, plano de obra, lotización y garantía. Sus números coinciden con tres pasos: qué se revisa, cómo se acuerda el plazo y cómo se entrega.
- **Fotografías.** Motors, Technology e Inmobiliaria usan imágenes más cercanas a lo que ofrecen. Se difuminó la placa del vehículo.

Se conservan el logotipo, el azul noche, el dorado, los JSON editables, la selección de servicio, los datos escritos, WhatsApp y la exportación estática. Finance sigue informativa.

## Puntos de la revisión V6

| Punto | Estado |
| --- | --- |
| A1, A2 | Correcciones de Codex comprobadas. |
| M1 | Corregido. Ver contraste. |
| M2 | Los nombres usan `rem` y los cambios de composición usan `em`. |
| M3 | Sin JavaScript aparecen enlaces a WhatsApp y correo. Finance no los muestra. |
| M4 | La unidad sin foto muestra un fondo de líneas. |
| M5 | Controles de Codex mantenidos. |
| B1 | Las fotos del inicio ya no compiten con prioridad alta y tienen recortes propios. |
| B2 | El foco pasa al selector y el servicio elegido se anuncia. |
| B3 | El texto más pequeño mide 13 px. |
| B4 | Se eliminaron `Relieve.tsx` y `andes.jpg`. |
| B5 | Motors: "Autos, SUV y camionetas". Inmobiliaria: "Casas, terrenos y locales". Technology pasa a "Redes, soporte y portales". |

## Pruebas

Chromium, exportación estática, domicilio ficticio y apertura de WhatsApp interceptada. No se envió ningún mensaje.

| Prueba | 320 | 390 | 1024 | 1440 |
| --- | --- | --- | --- | --- |
| Unidades legibles sin desplazarse | 7 de 7 | 7 de 7 | 7 de 7 | 7 de 7 |
| Contraste más bajo, texto normal (mínimo 4,5) | 5,3 | 5,3 | 5,7 | 5,0 |
| Contraste más bajo, texto grande (mínimo 3) | 5,2 | 6,6 | 3,3 | 4,1 |
| Texto del navegador al 200 % | Sin desborde | Sin desborde | Sin desborde | Sin desborde |
| Zoom de página al 200 % | No probado | No probado | Sin desborde | Sin desborde |
| axe, nueve páginas | 0 fallos | 0 fallos | 0 fallos | 0 fallos |

El contraste se midió sobre los píxeles reales de la foto, en el percentil 5, en la portada, las cabeceras de unidad y el menú. Las alturas de pantalla fueron 640, 844, 768 y 900 px.

- Teclado: orden correcto, foco visible y 56 de 56 selecciones de servicio, a 320 y 1440 px, con foco, aviso, texto y enlace correctos.
- Movimiento reducido: ninguna animación activa. Sin reducción, ninguna se repite sola.
- Editor: devuelve idénticos los ocho archivos.

Rendimiento simulado: 1,6 Mbps, procesador 4 veces más lento, archivos comprimidos, mediana de 3. Tiempo hasta ver el contenido principal y datos descargados.

| Ancho | Inicio V6 | Inicio V7 | Supply V6 | Supply V7 |
| --- | --- | --- | --- | --- |
| 320 | 2,4 s · 581 KB | 1,9 s · 439 KB | 2,3 s · 405 KB | 2,4 s · 421 KB |
| 390 | 2,5 s · 880 KB | 1,7 s · 439 KB | 3,0 s · 512 KB | 0,6 s · 421 KB |
| 1024 | 1,8 s · 581 KB | 2,6 s · 525 KB | 0,6 s · 512 KB | 0,7 s · 516 KB |
| 1440 | 1,8 s · 581 KB | 2,3 s · 525 KB | 0,6 s · 737 KB | 0,7 s · 807 KB |

El inicio mejora en móvil y tarda entre 0,5 y 0,8 s más en escritorio con esa red lenta. Entre repeticiones hubo variaciones de unas décimas.

## Capturas

[Recorrido en video](docs/capturas/v7/recorrido.mp4) · [Foco con teclado](docs/capturas/v7/foco.webp) · [Zoom 200 %](docs/capturas/v7/zoom200-1440.webp) · [Texto 200 %](docs/capturas/v7/texto200-390.webp)

| Escritorio | Móvil |
| --- | --- |
| ![Inicio a 1440](docs/capturas/v7/inicio-1440.webp) | ![Inicio a 390](docs/capturas/v7/inicio-390.webp) |
| ![Technology a 1440](docs/capturas/v7/technology-1440.webp) | ![Technology a 390](docs/capturas/v7/technology-390.webp) |

Las siete unidades están en `docs/capturas/v7`.

## Limitaciones y pendientes

- No se probó en Safari, Firefox, un teléfono real, lector de pantalla ni Hostinger. Donde el navegador no admite las animaciones al desplazarse o entre páginas, el contenido aparece sin ellas.
- Los textos de los pasos son una propuesta. Bruno debe confirmar que describen cómo trabaja cada unidad.
- Las fotos son referenciales. Conviene reemplazarlas por propias.
- Siguen pendientes los puntos legales y de publicación de REVISION-V6.md.

## Cómo revertir

Cerrar la propuesta sin integrar, o usar **Revert** si ya se integró.
