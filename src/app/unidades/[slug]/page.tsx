import { notFound } from 'next/navigation';
import { areas } from '../../../unidades';

type Props = { params: Promise<{slug:string}> };
export const generateStaticParams = () => areas.map(({slug}) => ({slug}));
async function lookup({params}: Props) {
  const {slug} = await params;
  return areas.find(a=>a.slug===slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const a = await lookup(props);
  return { title: 'Bravera '+a.nombre, description:a.descripcion,
    alternates: {canonical:'/unidades/'+a.slug+'/'} };
}
export default async function Page(props: Props) {
  const a = await lookup(props);
  const consulta = areas.slice(0,5).includes(a);
  return <main className="mx-auto max-w-5xl px-7 py-10">
    <header className="flex flex-wrap items-center justify-between gap-6 border-b border-white/20 pb-8">
      <a href="/"><img src="/bravera.svg" alt="Bravera Capital" width="200"/></a>
      <a href="/#unidades">← Todas las unidades</a>
    </header>
    <section className="my-16 max-w-3xl">
      <p className="uppercase tracking-widest text-[#f3ce98]">{a.tema}</p>
      <h1 className="my-6 font-serif text-5xl md:text-7xl">Bravera {a.nombre}</h1>
      <p className="text-xl leading-relaxed">{a.descripcion}</p>
    </section>
    <section className="rounded-xl bg-[#f7f4ec] p-8 text-[#101d2e]">
      <h2 className="font-serif text-3xl">{consulta?'Cómo preparar tu consulta':'Alcance de esta unidad'}</h2>
      <p className="mt-4 max-w-2xl text-lg">{a.detalle}</p>
      {consulta && <><p className="my-5">La disponibilidad se confirma en cada caso.</p>
        <a className="inline-block rounded-full bg-[#101d2e] px-6 py-3 text-white" href={`/?unidad=${a.slug}#consulta`}>Preparar consulta →</a></>}
    </section>
  </main>;
}
