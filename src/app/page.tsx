import type React from 'react';
import type { Metadata } from 'next';
import Solicitud from '../componentes/Solicitud';
import { Cabecera, Foto, Pagina, SinScript } from '../componentes/Marco';
import { areas, cordillera, empresa, sitio, tramo } from '../unidades';

export const metadata: Metadata = { alternates: { canonical: '/' } };
const consultables = areas.filter(a => a.recibeConsultas).map(({ slug, nombre }) => ({ slug, nombre }));
const datos = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Bravera Capital S.A.C.', url: sitio + '/', logo: sitio + '/icon.svg',
  address: { '@type': 'PostalAddress', addressLocality: 'Huancayo', addressRegion: 'Junín', addressCountry: 'PE' },
  ...(empresa.ruc && { taxID: empresa.ruc }), ...(empresa.correo && { email: empresa.correo }) };

// Curvas de nivel paralelas al perfil de las fotografías.
function Curvas() {
  return <svg className="curvas" viewBox="0 0 700 100" preserveAspectRatio="none" aria-hidden="true">
    <linearGradient id="linea" gradientUnits="userSpaceOnUse" x1="0" x2="700"><stop offset=".2" stopColor="#f3ce98" stopOpacity=".1" /><stop offset=".62" stopColor="#f3ce98" /></linearGradient>
    {Array.from({ length: 6 }, (_, j) =>
    <polyline key={j} pathLength={1} points={cordillera.map((y, i) => `${i * 100},${y * 100}`).join(' ')} style={{ '--j': j + 1 } as React.CSSProperties} />)}</svg>;
}

export default function Home() {
  return <Pagina>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, '\\u003c') }} />
    <main>
    <Cabecera />
    <section id="unidades" className="portal">
      <div id="contenido" className="presentacion">
        <h1>{empresa.titular} <em>{empresa.titularDestacado}</em></h1>
        <p>{empresa.bajada}</p></div>
      <div className="cordillera">
        <Curvas />
        <ul>{areas.map(a => <li key={a.slug}><a href={`/unidades/${a.slug}/`} style={tramo(a.slug)}>
          <Foto unidad={a} sizes="48vw" recorte="tira" />
          <span className="texto"><strong style={{ viewTransitionName: `nombre-${a.slug}` }}>{a.nombre}</strong><span>{a.tema}</span></span>
        </a></li>)}</ul>
      </div>
    </section>
    <section className="ruta">
      <div><h2>Del pedido a la entrega</h2></div>
      <ol>{[['Revisión técnica','Precisamos cantidades, especificaciones y destino contigo.'],['Cotización','Detallamos el alcance, los costos y la fecha prevista de entrega.'],['Seguimiento','Coordinamos los avances y verificamos la entrega contra lo acordado.']].map(([titulo,texto],i)=><li key={titulo}><small>0{i+1}</small><h3>{titulo}</h3><p>{texto}</p></li>)}</ol>
    </section>
    <section id="empresa" className="empresa">
        <div className="empresa-lema"><h2>Bravera Capital S.A.C.</h2><p>{empresa.nosotros}</p></div>
        <div className="publicos"><div><h3>Empresas y personas</h3><p>{empresa.privados}</p></div><div><h3>Sector público</h3><p>{empresa.publico}</p></div></div>
      </section>
      <section id="consulta" className="consulta">
        <div><h2>Hablemos de tu proyecto</h2><p>Elige una unidad e indica qué necesitas, dónde y para cuándo.</p>
          <p className="nota">{empresa.whatsapp ? 'Se abrirá WhatsApp con tu mensaje listo para enviar. Esta página no guarda tus datos.' : 'Puedes copiar el mensaje para compartirlo. Esta página no envía ni guarda tus datos.'}</p></div>
        <div><SinScript /><Solicitud unidades={consultables} whatsapp={empresa.whatsapp} /></div>
      </section>
    </main>
  </Pagina>;
}
