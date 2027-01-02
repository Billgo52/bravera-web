# Portada comercial V3

Rama de revisión basada en codex/revision-v2, que incorpora la propuesta de Claude. No publicar hasta la aprobación comercial.

La portada abre con Motors. Supply y Technology se seleccionan manualmente para que el visitante controle el tiempo de lectura. Las siete unidades conservan sus rutas en el directorio. Se respeta la opción de reducir movimiento.

## Mantenimiento

- En contenido/empresa.json se editan titular, titularDestacado y bajada de Motors, los textos institucionales y los contactos. Los textos de los otros dos destacados están en src/app/page.tsx.
- Para sustituir la imagen de apertura, guarda una foto horizontal autorizada en contenido/fotos/andes.jpg. Mantén el vehículo a la derecha y actualiza los créditos y el aviso en Marco.tsx.
- Para editar las fichas individuales consulta GUIA.md. Mantén los datos internos fuera del repositorio público.
- Ejecuta BRAVERA_STATIC=1 npm run build y luego npm run verificar. Prueba las tres opciones de la portada y los seis enlaces de consulta en escritorio y móvil.

Antes de publicar revisa el destino de WhatsApp en un teléfono real y la implementación del Libro de Reclamaciones. Finance e Inmobiliaria siguen como páginas informativas.
