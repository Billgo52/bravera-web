// Genera versiones ligeras de contenido/fotos/*.jpg para la web.
import { mkdir, readdir, rm } from 'node:fs/promises';
import sharp from 'sharp';
const origen = 'contenido/fotos', destino = 'public/fotos';
await rm(destino, { recursive: true, force: true });
await mkdir(destino, { recursive: true });
const fotos = (await readdir(origen)).filter(f => /^[a-z]+\.jpe?g$/.test(f));
await Promise.all(fotos.flatMap(f => [640, 1100, 1800].map(ancho =>
  sharp(`${origen}/${f}`).rotate().resize({ width: ancho, withoutEnlargement: true })
    .webp({ quality: ancho > 1000 ? 68 : 72 }).toFile(`${destino}/${f.split('.')[0]}-${ancho}.webp`))));
console.log(`${fotos.length} fotografías preparadas.`);
