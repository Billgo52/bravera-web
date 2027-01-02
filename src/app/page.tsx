import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Relieve from '../componentes/Relieve';
import Solicitud from '../componentes/Solicitud';
import { Cabecera, Foto, Pagina } from '../componentes/Marco';
import { areas, empresa, sitio } from '../unidades';

// Solo la portada usa la cursiva; aquí no retrasa las páginas de unidad.
const cursiva = localFont({ weight: '200 900', style: 'italic', src: '../../node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-opsz-italic.woff2' });
export const metadata: Metadata = { alternates: { canonical: '/' } };
const consultables = areas.filter(a => a.recibeConsultas).map(({ slug, nombre }) => ({ slug, nombre }));
const datos = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Bravera Capital S.A.C.', url: sitio + '/', logo: sitio + '/icon.svg',
  address: { '@type': 'PostalAddress', addressLocality: 'Huancayo', addressRegion: 'Junín', addressCountry: 'PE' },
  ...(empresa.ruc && { taxID: empresa.ruc }), ...(empresa.correo && { email: empresa.correo }) };

export default function Home() {
  return <Pagina>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, '\\u003c') }} />
    <main>
    <div className="portada">
      <Relieve />
      <Cabecera />
      <div id="contenido" className="portada-texto">
        <h1>{empresa.titular} <em className={cursiva.className}>{empresa.titularDestacado}</em></h1>
        <p>{empresa.bajada}</p>
        <nav className="directos" aria-label="Acceso directo a las siete unidades">
          {areas.map(a => <a key={a.slug} href={`/unidades/${a.slug}/`}>{a.nombre} <span aria-hidden="true">↗</span></a>)}
        </nav>
      </div>
    </div>
      <section id="unidades" className="unidades">
        <div className="encabezado"><h2>Siete unidades de negocio</h2><p>Elige una unidad para conocer su actividad y disponibilidad.</p></div>
        <ul className="mosaico">{areas.map(a => <li key={a.slug}><a href={`/unidades/${a.slug}/`}>
          <Foto slug={a.slug} sizes="(min-width: 1100px) 33vw, (min-width: 640px) 50vw, 100vw" />
          <span className="rotulo"><strong>{a.nombre}</strong><span>{a.tema}</span></span>
        </a></li>)}</ul>
      </section>
      <section id="empresa" className="empresa">
        <div className="empresa-lema"><h2>Una empresa peruana, desde Huancayo</h2><p>{empresa.nosotros}</p></div>
        <div className="publicos"><div><h3>Empresas y personas</h3><p>{empresa.privados}</p></div><div><h3>Sector público</h3><p>{empresa.publico}</p></div></div>
      </section>
      <section id="consulta" className="consulta">
        <div><h2>Prepara tu solicitud</h2><p>Describe lo que necesitas cotizar o la alianza que propones.</p>
          <p className="nota">{empresa.whatsapp ? 'Se abrirá WhatsApp con tu mensaje listo para enviar. Esta página no guarda tus datos.' : 'Puedes copiar el mensaje para compartirlo. Esta página no envía ni guarda tus datos.'}</p></div>
        <Solicitud unidades={consultables} whatsapp={empresa.whatsapp} />
      </section>
    </main>
  </Pagina>;
}
