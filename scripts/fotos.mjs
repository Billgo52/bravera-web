// Genera versiones ligeras de contenido/fotos/*.jpg para la web.
import { mkdir, readdir, readFile, rm } from 'node:fs/promises';
import sharp from 'sharp';
const origen = 'contenido/fotos', destino = 'public/fotos';
await rm(destino, { recursive: true, force: true });
await mkdir(destino, { recursive: true });
const fotos = (await readdir(origen)).filter(f => /^[a-z]+\.jpe?g$/.test(f));
await Promise.all(fotos.map(async f => {
  const slug = f.split('.')[0], { data, info } = await sharp(`${origen}/${f}`).rotate().toBuffer({ resolveWithObject: true });
  const { encuadre } = JSON.parse(await readFile(`contenido/${slug}.json`, 'utf8'));
  const [x, y] = encuadre.split(' ').map(v => Math.min(100, parseFloat(v)) / 100);
  const guardar = (img, ancho, nombre, quality) => img.resize({ width: ancho, withoutEnlargement: true }).webp({ quality }).toFile(`${destino}/${slug}-${nombre}.webp`);
  // Recorte vertical alrededor del encuadre: tira para la portada, móvil para la página de unidad.
  const vertical = proporcion => {
    const width = Math.min(info.width, Math.round(info.height * proporcion)), height = Math.min(info.height, Math.round(width / proporcion));
    return sharp(data).extract({ left: Math.round((info.width - width) * x), top: Math.round((info.height - height) * y), width, height });
  };
  await Promise.all([
    ...[400, 640, 1100, 1800].map(w => guardar(sharp(data), w, w, w > 1000 ? 64 : 70)),
    guardar(vertical(.44), 400, 'tira', 54), guardar(vertical(.66), 700, 'movil', 60),
  ]);
}));
console.log(`${fotos.length} fotografías preparadas.`);
