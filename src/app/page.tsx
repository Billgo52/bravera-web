import type { Metadata } from 'next';
import Solicitud from '../componentes/Solicitud';
import { Cabecera, Foto, Pagina } from '../componentes/Marco';
import { areas, empresa, sitio } from '../unidades';

export const metadata: Metadata = { alternates: { canonical: '/' } };
const consultables = areas.filter(a => a.recibeConsultas).map(({ slug, nombre }) => ({ slug, nombre }));
const datos = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Bravera Capital S.A.C.', url: sitio + '/', logo: sitio + '/icon.svg',
  address: { '@type': 'PostalAddress', addressLocality: 'Huancayo', addressRegion: 'Junín', addressCountry: 'PE' },
  ...(empresa.ruc && { taxID: empresa.ruc }), ...(empresa.correo && { email: empresa.correo }) };

export default function Home() {
  return <Pagina>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, '\\u003c') }} />
    <main>
    <Cabecera />
    <div id="contenido">
      <section id="unidades" className="portal">
        <div className="presentacion"><small>Huancayo · Perú</small>
          <h1>{empresa.titular} <em>{empresa.titularDestacado}</em></h1>
          <p>{empresa.bajada}</p></div>
        {areas.map(a=><a key={a.slug} href={`/unidades/${a.slug}/`}>
          <Foto slug={a.slug} sizes="(max-width:700px) 50vw, 25vw" prioridad />
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden><path d="M4 20 20 4M5 4h15v15"/></svg>
          <strong>{a.nombre}</strong><span>{a.tema}</span>
        </a>)}
      </section>
    </div>
    <section id="empresa" className="empresa">
        <div className="empresa-lema"><h2>Bravera Capital S.A.C.</h2><p>{empresa.nosotros}</p></div>
        <div className="publicos"><div><h3>Empresas y personas</h3><p>{empresa.privados}</p></div><div><h3>Sector público</h3><p>{empresa.publico}</p></div></div>
      </section>
      <section id="consulta" className="consulta">
        <div><h2>Hablemos de tu proyecto</h2><p>Elige una unidad e indica qué necesitas, dónde y para cuándo.</p>
          <p className="nota">{empresa.whatsapp ? 'Se abrirá WhatsApp con tu mensaje listo para enviar. Esta página no guarda tus datos.' : 'Puedes copiar el mensaje para compartirlo. Esta página no envía ni guarda tus datos.'}</p></div>
        <Solicitud unidades={consultables} whatsapp={empresa.whatsapp} />
      </section>
    </main>
  </Pagina>;
}
