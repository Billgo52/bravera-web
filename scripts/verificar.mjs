// Comprueba la exportación estática (out/) antes de publicar.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
const fallos = [], ok = (c, m) => c || fallos.push(m);
const slugs = readdirSync('contenido').filter(f => f.endsWith('.json') && f !== 'empresa.json').map(f => f.slice(0, -5));
ok(slugs.length === 7, `Se esperaban 7 unidades y hay ${slugs.length}`);
const paginas = [['/', 'out/index.html'], ['/legal/', 'out/legal/index.html'], ...slugs.map(s => [`/unidades/${s}/`, `out/unidades/${s}/index.html`])];
const mapa = existsSync('out/sitemap.xml') ? readFileSync('out/sitemap.xml', 'utf8') : '';
for (const [ruta, archivo] of paginas) {
  if (!existsSync(archivo)) { fallos.push(`Falta ${archivo}`); continue; }
  const html = readFileSync(archivo, 'utf8');
  ok((html.match(/<h1[\s>]/g) ?? []).length === 1, `${ruta}: debe tener un solo h1`);
  ok(html.includes(`rel="canonical" href="https://www.braveracapital.com${ruta}"`), `${ruta}: URL canónica incorrecta`);
  ok(html.includes('property="og:image"'), `${ruta}: falta la imagen para compartir`);
  ok(mapa.includes(`<loc>https://www.braveracapital.com${ruta}</loc>`), `${ruta}: no está en sitemap.xml`);
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const limpia = decodeURI(url.split(/[?#]/)[0]);
    ok(existsSync('out' + (limpia.endsWith('/') ? limpia + 'index.html' : limpia)), `${ruta}: enlace roto ${url}`);
  }
}
const fin = JSON.parse(readFileSync('contenido/finance.json','utf8'));
ok(fin.slug === 'finance' && fin.recibeConsultas === false, 'Finance debe mantenerse sin consultas');
ok(!/<option[^>]*value="finance"/.test(readFileSync('out/index.html','utf8')), 'Finance en selector');
ok(!/<form|href="#consulta"|wa\.me/.test(readFileSync('out/unidades/finance/index.html','utf8')), 'Finance abierta');
for (const slug of slugs) {
  const lista = JSON.parse(readFileSync('out/servicios/'+slug+'.json','utf8'));
  ok(lista.slug === slug && Array.isArray(lista.puntos) && lista.puntos.length && lista.puntos.every(x => typeof x === 'string' && x.trim()), 'Servicios inválidos en '+slug);
}
ok(!readFileSync('out/legal/index.html','utf8').includes('Domicilio fiscal en Huancayo, Junín'), 'Falta BRAVERA_DOMICILIO');
ok(existsSync('out/404.html') && existsSync('out/robots.txt'), 'Faltan 404.html o robots.txt');
if (fallos.length) { console.error(fallos.join('\n')); process.exit(1); }
console.log(`Exportación correcta: ${paginas.length} páginas sin enlaces rotos.`);
