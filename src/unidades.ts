import { existsSync, readFileSync } from 'node:fs';
import empresaJson from '../contenido/empresa.json';
import motors from '../contenido/motors.json';
import supply from '../contenido/supply.json';
import technology from '../contenido/technology.json';
import transportes from '../contenido/transportes.json';
import ingenieria from '../contenido/ingenieria.json';
import inmobiliaria from '../contenido/inmobiliaria.json';
import finance from '../contenido/finance.json';

export type Unidad = { slug: string; nombre: string; tema: string; descripcion: string; detalle: string; puntos: string[]; recibeConsultas: boolean };
if (finance.slug !== 'finance' || finance.recibeConsultas !== false)
  throw Error('Finance debe mantenerse sin consultas hasta su habilitación formal.');
export const areas: Unidad[] = [motors, supply, technology, transportes, ingenieria, inmobiliaria, finance];
export const empresa = empresaJson;
export const sitio = 'https://www.braveracapital.com';
export const conFoto = (slug: string) => existsSync(`public/fotos/${slug}-640.webp`);

// Un texto vacío o un número mal escrito detiene la compilación con un mensaje claro.
for (const a of areas) {
  const lista = JSON.parse(readFileSync('public/servicios/'+a.slug+'.json','utf8'));
  if(lista.slug!==a.slug || !Array.isArray(lista.puntos) || !lista.puntos.every((x:unknown)=>typeof x==='string' && x.trim())) throw Error('Lista incorrecta en '+a.slug);
  a.puntos=lista.puntos;
  for (const campo of ['nombre', 'tema', 'descripcion', 'detalle'] as const)
    if (!a[campo]?.trim()) throw new Error(`contenido/${a.slug}.json: completa "${campo}"`);
  if (!Array.isArray(a.puntos) || !a.puntos.length || typeof a.recibeConsultas !== 'boolean')
    throw new Error(`contenido/${a.slug}.json: revisa "puntos" y "recibeConsultas"`);
}
if (empresa.whatsapp && !/^519\d{8}$/.test(empresa.whatsapp)) throw new Error('contenido/empresa.json: whatsapp lleva 51 y los 9 dígitos, sin espacios');
if (empresa.ruc && !/^\d{11}$/.test(empresa.ruc)) throw new Error('contenido/empresa.json: el RUC tiene 11 dígitos');
