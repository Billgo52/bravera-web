// Para alojamiento estático, generar out/ con BRAVERA_STATIC=1 npm run build.
export default process.env.BRAVERA_STATIC === '1' ? {output: 'export', trailingSlash: true} : {};
