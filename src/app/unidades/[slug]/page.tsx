import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Solicitud from '../../../componentes/Solicitud';
import { Cabecera, Foto, Pagina } from '../../../componentes/Marco';
import { areas, conFoto, empresa, sitio } from '../../../unidades';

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
  const especial = catalogo || a.slug === 'technology';
  const accion = catalogo ? 'Consultar disponibilidad' : a.slug === 'technology' ? 'Solicitar cotización' : 'Preparar consulta';
  const i = areas.indexOf(a), anterior = areas.at(i - 1)!, siguiente = areas[(i + 1) % areas.length];
  const migas = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Bravera Capital', item: sitio + '/' },
    { '@type': 'ListItem', position: 2, name: `Bravera ${a.nombre}`, item: `${sitio}/unidades/${a.slug}/` }] };
  return <Pagina>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(migas).replace(/</g, '\\u003c') }} />
    <main>
    <div className={conFoto(a.slug) ? 'unidad-portada' : 'unidad-portada lisa'}>
      <Foto slug={a.slug} sizes="100vw" prioridad />
      <Cabecera consulta={a.recibeConsultas ? '#consulta' : undefined} />
      <div id="contenido" className="unidad-titulo"><h1>Bravera {a.nombre}</h1><p>{a.descripcion}</p>{a.recibeConsultas && <a className="boton oro" href="#consulta">{accion}</a>}</div>
    </div>
      {!especial && <section className="alcance"><h2>{a.slug === "finance" ? "Líneas previstas" : "Ámbitos de trabajo"}</h2><ul>{a.puntos.map(p => <li key={p}>{p}</li>)}</ul></section>}
      {a.recibeConsultas
        ? <section id="consulta" className="consulta"><div><h2>{accion}</h2><p>{a.detalle}</p>{catalogo && <p className="nota">Aún no hay anuncios publicados. Puedes consultar por categoría o proponer una venta.</p>}<p className="nota">La disponibilidad se confirma en cada caso. Esta página no guarda tus datos.</p></div>
            <Solicitud opciones={especial ? a.puntos : undefined} unidades={[{ slug: a.slug, nombre: a.nombre }]} fija={a.slug} whatsapp={empresa.whatsapp} /></section>
        : <section className="consulta"><h2>Estado de esta unidad</h2><p>{a.detalle}</p></section>}
      <nav className="vecinas" aria-label="Otras unidades">
        <a href={`/unidades/${anterior.slug}/`}><span>Anterior</span>{anterior.nombre}</a>
        <a href={`/unidades/${siguiente.slug}/`}><span>Siguiente</span>{siguiente.nombre}</a>
      </nav>
    </main>
  </Pagina>;
}
