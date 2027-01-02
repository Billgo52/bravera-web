import type { ReactNode } from 'react';
import { areas, conFoto, empresa } from '../unidades';

export function Cabecera({ consulta = '/#consulta' }: { consulta?: string }) {
  return <header className="cabecera">
    <a href="/" aria-label="Bravera Capital, inicio"><img src="/bravera.svg" width="200" height="50" alt="Bravera Capital" /></a>
    <nav aria-label="Principal"><a href="/#unidades">Unidades</a><a href="/#empresa">Nosotros</a><a href={consulta} className="destacado">Contacto <span aria-hidden></span></a></nav>
  </header>;
}

export function Pie() {
  return <footer className="pie">
    <div><img src="/bravera.svg" width="180" height="45" alt="" />
      <p>Bravera Capital S.A.C.{empresa.ruc && <><br />RUC {empresa.ruc}</>}<br />Huancayo, Junín, Perú</p>
      <p><small>Imágenes referenciales.</small></p>
      {empresa.correo && <p><a href={`mailto:${empresa.correo}`}>{empresa.correo}</a></p>}<p><a href="/legal/">Privacidad y condiciones</a></p></div>
    <nav aria-label="Unidades de negocio"><ul>{areas.map(a => <li key={a.slug}><a href={`/unidades/${a.slug}/`}>Bravera {a.nombre}</a></li>)}</ul></nav>
  </footer>;
}

export function Foto({ slug, sizes, prioridad }: { slug: string; sizes: string; prioridad?: boolean }) {
  if (!conFoto(slug)) return <span className="sin-foto" aria-hidden="true" />;
  return <img className="foto" alt="" src={`/fotos/${slug}-640.webp`} srcSet={`/fotos/${slug}-640.webp 640w, /fotos/${slug}-1100.webp 1100w, /fotos/${slug}-1800.webp 1800w`}
    sizes={sizes} loading={prioridad ? 'eager' : 'lazy'} fetchPriority={prioridad ? 'high' : 'auto'} decoding="async" style={{ viewTransitionName: `foto-${slug}` }} />;
}

export function Pagina({ children }: { children: ReactNode }) {
  return <><a className="saltar" href="#contenido">Ir al contenido</a>{children}<Pie /></>;
}
