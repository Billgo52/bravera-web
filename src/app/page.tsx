import type { Metadata } from 'next';
import localFont from 'next/font/local';
import Portada from '../componentes/Portada';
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
    <div className="principal">
      <Cabecera />
      <Portada italic={cursiva.className} slides={areas.slice(0,3).map((a,i)=>({
        slug:a.slug, nombre:a.nombre, foto:i===0?'andes':a.slug,
        titulo:[empresa.titular,'Equipamiento','Tecnología'][i],
        acento:[empresa.titularDestacado,'para tu empresa.','para tu equipo.'][i],
        texto:[empresa.bajada,'Envíanos tu lista de materiales o equipos. Revisamos cantidades, especificaciones y entrega en destino.','Cuéntanos qué tareas repite tu equipo. Evaluamos cómo automatizarlas y conectar tus sistemas.'][i]
      }))}/>
    </div>
    <section id="unidades" className="directorio">
      <div className="intro"><span className="firma">Huancayo · Perú</span><h2>Unidades de negocio</h2></div>
      <ul className="mosaico">{areas.map((a,i)=><li key={a.slug}><a href={`/unidades/${a.slug}/`}>
        <small>0{i+1}</small><Foto slug={a.slug} sizes="150px"/>
        <strong>{a.nombre}</strong><span>{a.tema}</span><b aria-hidden></b>
      </a></li>)}</ul>
    </section>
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
