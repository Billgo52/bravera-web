# Bravera Capital · Gestión de servicios

Esta versión reemplaza las instrucciones sobre listas de las versiones anteriores. Las listas vigentes están en public/servicios. Los campos puntos de contenido son históricos y no se usan para actualizar servicios.

1. Instala una vez la exportación estática de esta versión en el servidor. Conserva una copia previa. El editor queda fuera del sitio.
2. Abre Servicios.html en Chrome o Edge y selecciona la unidad. Importa desde public_html/servicios el JSON vigente si otra persona hizo cambios o cambiaste de equipo.
3. Edita una línea por servicio. Descarga el archivo y verifica que no tenga sufijos como (1). Conserva la versión anterior.
4. En Hostinger, abre Sitios web, el panel del dominio y Administrador de archivos. Sustituye solo public_html/servicios/<unidad>.json. Verifica la lista y el selector en una ventana privada. Si hay errores, restaura la copia.
5. Guarda también la versión en public/servicios en GitHub para conservarla en futuras compilaciones y para visitantes sin JavaScript. Al recompilar ejecuta BRAVERA_STATIC=1 npm run build y npm run verificar.

No incluyas expedientes ni datos de clientes. Finance es informativa, sin solicitudes. La apertura requiere una decisión separada tras revisar el registro de prestamistas, las obligaciones ante la UIF, los límites de intereses y las garantías. Editor.html permite editar otras descripciones mediante una nueva compilación.

## Campos nuevos de la V7

Con Editor.html puedes cambiar en cada unidad el título del proceso, sus tres pasos y el encuadre de la foto. El encuadre son dos porcentajes, horizontal y vertical, que indican qué punto de la foto se conserva al recortarla. Por ejemplo, 80% 50% conserva la parte derecha. Después de cambiar una foto revisa su encuadre en escritorio y móvil.

La compilación definitiva necesita BRAVERA_DOMICILIO. Sin esa variable, npm run verificar falla.

## Archivo histórico de la V2

# Bravera Capital · Guía de edición y colaboración

La v1 en Hostinger sigue publicada. Estas instrucciones de edición corresponden a la propuesta v2. Editar GitHub no publica automáticamente en Hostinger.

## Cambiar un texto sin IA en Windows

1. Descarga [la rama de prueba](https://github.com/Billgo52/bravera-web/tree/codex/unidades-v2) con **Code → Download ZIP**. Extrae todo y guarda una copia. Cuando se integre la v2, descarga siempre la última versión de main.
2. Abre Editor.html en Edge o Chrome. Pulsa **Seleccionar archivo** y abre, por ejemplo, contenido/motors.json. Cada unidad tiene su archivo. También puedes editar directamente en GitHub con el lápiz, conservando las comillas y comas.
3. Cambia el tema de la tarjeta, la descripción, los ámbitos de trabajo y el párrafo de detalle. La casilla de consultas decide si la unidad muestra el formulario. Con contenido/empresa.json editas la portada, la presentación, el RUC, el WhatsApp y el correo. Un campo de contacto vacío no aparece en la web. No incluyas datos privados. Conserva las advertencias legales. Comprueba autorizaciones antes de anunciar una oferta.
4. Pulsa **Descargar texto actualizado**. Sustituye el archivo dentro de contenido por el recién descargado conservando su nombre exacto, sin espacios ni sufijos como (1). Repite para cada unidad.
5. Para revisar en tu PC instala Node.js 22 LTS desde nodejs.org si te falta. Abre la carpeta que contiene package.json, escribe cmd en la barra de dirección del Explorador y pulsa Intro. Ejecuta, una línea a la vez, en Símbolo del sistema.

       npm ci
       npm run dev

   Abre http://localhost:3000 y revisa inicio, unidad y consulta. Detén el servidor con Ctrl+C. Si el puerto está ocupado usa el enlace local que imprima Next.js.
6. En GitHub selecciona la rama de partida, abre contenido y pulsa **Add file → Upload files**. Arrastra solo los JSON cambiados. En **Commit changes** elige crear una rama nueva como textos/motors-01. Pulsa **Propose changes** y **Create pull request**. En Files changed revisa que solo cambiaron los textos previstos. Espera la revisión antes de integrar.
7. Publicación manual, solo después de aprobar e integrar. Descarga main actualizado, extrae y ejecuta en cmd desde la carpeta de package.json.

       npm ci
       set BRAVERA_STATIC=1
       npm run build
       powershell -NoProfile -Command "Compress-Archive -Path out\* -DestinationPath Bravera.zip -Force"

   Si falla la compilación, detente. En hPanel → Sitios web → braveracapital.com → Administrador de archivos, guarda una copia recuperable de public_html fuera de la carpeta pública. Extrae el ZIP en una carpeta temporal. Copia el contenido de la exportación a public_html, incluyendo _next y unidades. Comprueba que index.html está directamente en public_html. Conserva los archivos ajenos a la web. Usa permisos 644 en archivos públicos y 755 en carpetas. Nunca subas el código fuente, el editor o el ZIP dentro de la web pública. Comprueba las direcciones con y sin www en una ventana privada y restaura el respaldo si falla. Para revertir el código usa Revert en la solicitud integrada.

## Cambiar una fotografía

Guarda tu foto en contenido/fotos con el nombre de la unidad, por ejemplo motors.jpg, y reemplaza la anterior. Conviene que sea horizontal y de 1800 píxeles de ancho o más. La compilación crea sola las versiones ligeras. Usa fotos propias o con licencia comercial, sin placas ni rostros de personas que no lo hayan autorizado, y actualiza contenido/fotos/CREDITOS.md.

## Comprobar antes de publicar

Después de compilar con BRAVERA_STATIC=1 ejecuta `npm run verificar`. Revisa las siete unidades, los enlaces, las URL canónicas y el sitemap. Si muestra un error, no publiques.

## Trabajo con Claude Code

Abre Billgo52/bravera-web en Claude Code. Una conexión de lectura de Claude no garantiza permiso de escritura. Si el proyecto no aparece revisa en GitHub → Settings → Applications → Installed GitHub Apps el acceso de Claude al repositorio. No hace falta darle acceso a otros proyectos.

Mensaje para Claude Code

> Revisa AGENTS.md y CLAUDE.md. Parte de codex/unidades-v2 y crea claude/mejoras-web-v2. Evalúa navegación móvil, accesibilidad, SEO por unidad, rendimiento, manejo del texto editable y dependencias. Documenta los hallazgos por prioridad con evidencia, impacto y solución. Prueba la exportación estática. Propón un fondo con movimiento sutil que respete la reducción de movimiento y no retrase las tarjetas. Mantén la identidad y las siete unidades. No inventes experiencia ni ofrezcas productos no autorizados. Abre una solicitud de cambios hacia codex/unidades-v2 con capturas antes y después. No publiques ni modifiques main.

Bruno aprueba los contenidos y la publicación. Codex verifica el resultado, integra los cambios aprobados y documenta el despliegue. Cada propuesta debe indicar objetivo, responsable, archivos modificados, pruebas, limitaciones y cómo revertirla.

## Antes de imprimir tarjetas

En esta propuesta la solicitud abre WhatsApp con el número de contenido/empresa.json. Probar la recepción desde un móvil y confirmar quién responde. Usar el dominio estable https://www.braveracapital.com/ para el QR general. Probar una muestra impresa en Android y iPhone con datos móviles. Posponer los QR por unidad hasta publicar y comprobar las rutas definitivas.
