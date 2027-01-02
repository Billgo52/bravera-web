import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Dibujo from '../../../componentes/Dibujo';
import Servicios from '../../../componentes/Servicios';
import { Cabecera, Foto, Pagina, SinScript } from '../../../componentes/Marco';
import { areas, empresa, sitio, tramo } from '../../../unidades';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => areas.map(({ slug }) => ({ slug }));
async function lookup({ params }: Props) {
  const { slug } = await params;
  return areas.find(a => a.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const a = await lookup(props), url = `/unidades/${a.slug}/`, title = `Bravera ${a.nombre}: ${a.tema.toLowerCase()}`;
  return { title, description: a.descripcion, alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'es_PE', siteName: 'Bravera Capital', title, description: a.descripcion, url, images: ['/og.png'] } };
}
export default async function Page(props: Props) {
  const a = await lookup(props);
  const catalogo = ['motors','inmobiliaria'].includes(a.slug);

  const accion = catalogo ? 'Consultar disponibilidad' : a.slug === 'technology' ? 'Solicitar cotización' : 'Preparar consulta';
  const i = areas.indexOf(a), anterior = areas.at(i - 1)!, siguiente = areas[(i + 1) % areas.length];
  const migas = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Bravera Capital', item: sitio + '/' },
    { '@type': 'ListItem', position: 2, name: `Bravera ${a.nombre}`, item: `${sitio}/unidades/${a.slug}/` }] };
  return <Pagina>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(migas).replace(/</g, '\\u003c') }} />
    <main>
    <div className="unidad-portada" style={tramo(a.slug)}>
      <Foto unidad={a} sizes="100vw" recorte="movil" prioridad />
      <Cabecera consulta={a.recibeConsultas ? '#consulta' : undefined} />
      <div id="contenido" className="unidad-titulo"><h1>Bravera <span style={{ viewTransitionName: `nombre-${a.slug}` }}>{a.nombre}</span></h1><p>{a.descripcion}</p>{a.recibeConsultas && <a className="boton oro" href="#consulta">{accion}</a>}</div>
    </div>
      <Servicios unidad={a} accion={accion} catalogo={catalogo} whatsapp={empresa.whatsapp} directo={a.recibeConsultas && <SinScript nombre={a.nombre} />}>
        {a.proceso && <section className="proceso"><h2>{a.procesoTitulo}</h2><Dibujo slug={a.slug} />
          <ol>{a.proceso.map((p, n) => <li key={p.titulo} data-paso={n + 1}><b aria-hidden="true">{n + 1}</b><div><h3>{p.titulo}</h3><p>{p.texto}</p></div></li>)}</ol></section>}
      </Servicios>
      <nav className="vecinas" aria-label="Otras unidades">
        <a href={`/unidades/${anterior.slug}/`}><span>Anterior</span>{anterior.nombre}</a>
        <a href={`/unidades/${siguiente.slug}/`}><span>Siguiente</span>{siguiente.nombre}</a>
      </nav>
    </main>
  </Pagina>;
}
