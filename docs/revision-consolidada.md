# Revisión previa a publicación

Base de Claude ff0cfde, propuesta 3 sobre codex/unidades-v2. Esta rama incluye la propuesta 3. Comparar la diferencia antes de integrar para evitar duplicar el trabajo.

## Resultados

- La propuesta fotográfica conserva la marca. La primera tarjeta comienza después de la primera pantalla a 390 y 1440 px. Se añaden enlaces a las siete unidades en la portada manteniendo el mosaico y el control de movimiento.
- Compilación estática de ambas versiones y verificación de ocho páginas, rutas locales, URL canónicas, metadatos y sitemap. El control automatizado no equivale a una medición de posicionamiento.
- Chromium a 390 y 1440 px con movimiento reducido. Se verificaron las siete rutas y la portada sin desbordamiento horizontal. En los seis formularios se probó texto vacío y destino de WhatsApp con acentos, signo más y ampersand. Se interceptó la apertura sin enviar datos. No se probaron la app móvil ni la recepción efectiva.
- npm audit --omit=dev informó cero avisos conocidos en dependencias de producción. No constituye certificación de seguridad. El paquete completo ocupa aproximadamente 4,2 MB, no todo se descarga al entrar. Medir tiempos en móvil con red real.
- Se explica la transferencia de texto a WhatsApp y se evita afirmar que se abrió una ventana si el navegador la bloqueó.

## Pendientes de gerencia

Validar habilitación y oferta de cada unidad. Confirmar canal comercial y recepción. Revisar aviso de privacidad, titular, finalidad, conservación, transferencias y ejercicio de derechos conforme a la Ley 29733 y su reglamento. Determinar la aplicación del Libro de Reclamaciones según la modalidad de atención y venta al consumidor bajo la Ley 29571 y el reglamento vigente. Si corresponde, implementar acceso visible, registro, constancia y gestión de respuestas antes de operar. Verificar derechos de imágenes y sustituir las referenciales cuando existan fotos propias. Probar redirección a www y conservar respaldo en Hostinger. No hay despliegue automático.
