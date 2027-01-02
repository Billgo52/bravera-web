import type { ReactNode } from 'react';
import { areas, conFoto, empresa, type Unidad } from '../unidades';

export function Cabecera({ consulta = '/#consulta' }: { consulta?: string }) {
  return <header className="cabecera">
    <a href="/" aria-label="Bravera Capital, inicio"><img src="/bravera.svg" width="200" height="50" alt="Bravera Capital" /></a>
    <nav aria-label="Principal"><a href="/#unidades">Unidades</a><a href="/#empresa">Nosotros</a><a href={consulta} className="destacado">Contacto <span aria-hidden></span></a></nav>
  </header>;
}

// Sin JavaScript el formulario no funciona: se ofrece el contacto directo.
export function SinScript({ nombre }: { nombre?: string }) {
  const texto = nombre ? `Consulta para Bravera ${nombre}` : 'Consulta para Bravera Capital';
  return <noscript><style>{'.solicitud{display:none}'}</style><div className="directo"><p>Escríbenos directamente para hacer tu consulta.</p>
    {empresa.whatsapp && <a className="boton oscuro" href={`https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(texto)}`}>Abrir WhatsApp</a>}
    {empresa.correo && <a className="boton borde" href={`mailto:${empresa.correo}`}>Enviar un correo</a>}</div></noscript>;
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

// La figura recorta la foto con el tramo de cordillera de su unidad y viaja de la portada a la página.
export function Foto({ unidad: { slug, encuadre }, sizes, recorte, prioridad }: { unidad: Unidad; sizes: string; recorte: 'tira' | 'movil'; prioridad?: boolean }) {
  return <span className="figura" aria-hidden="true" style={{ viewTransitionName: `foto-${slug}` }}>{conFoto(slug)
    ? <picture><source media={recorte === 'tira' ? '(min-width: 62.5em)' : '(max-width: 37.5em)'} srcSet={`/fotos/${slug}-${recorte}.webp`} /><img className="foto" alt="" src={`/fotos/${slug}-640.webp`} srcSet={[400, 640, 1100, 1800].map(w => `/fotos/${slug}-${w}.webp ${w}w`).join(', ')}
        sizes={sizes} fetchPriority={prioridad ? 'high' : 'auto'} decoding="async" style={{ objectPosition: encuadre }} /></picture>
    : <span className="foto sin-foto" />}</span>;
}

export function Pagina({ children }: { children: ReactNode }) {
  return <><a className="saltar" href="#contenido">Ir al contenido</a>{children}<Pie /></>;
}
