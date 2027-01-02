"use client";
import { useState } from "react";
function Landscape() {
  return (
    <svg aria-hidden="true" viewBox="0 0 900 800" className="absolute bottom-0 right-0 w-full md:w-[65%] md:mask-l-from-65% md:mask-l-to-100%">
      <defs>
        <linearGradient id="sun" x2="0" y2="1">
          <stop stopColor="#ffdf9f" />
          <stop offset="1" stopColor="#bb7444" />
        </linearGradient>
      </defs>
      <circle cx="565" cy="350" r="176" fill="url(#sun)" />
      <circle cx="565" cy="350" r="204" fill="none" stroke="#f9cb88" opacity=".35" />
      {[
        'M0 610 C420 720 530 230 930 325',
        'M0 530 C420 410 460 710 930 430',
        'M0 770 C360 740 570 430 930 580',
      ].map((curve, i) => (
        <g key={curve}>
          <path d={curve + ' V820 H0 Z'} fill={['#193449','#102839','#0a1a28'][i]} />
          {Array.from({length: 46}, (_, j) => (
            <path key={j} d={curve} transform={`translate(0 ${j * 6})`}
              stroke={i === 1 ? '#95c7c9' : '#edc78d'} fill="none" opacity={0.78 - j / 60} />
          ))}
        </g>
      ))}
    </svg>
  );
}

import { areas } from '../unidades';
import { useEffect } from 'react';
const units = areas.map(a=>[a.nombre,a.descripcion]);
export default function Home() {
  const [unit,setUnit] = useState('Motors');
  useEffect(()=>{
    const slug = new URLSearchParams(location.search).get('unidad');
    const area = areas.slice(0,5).find(a=>a.slug===slug);
    if(area) setUnit(area.nombre);
  },[]);
  const [message,setMessage] = useState('');
  const [copied,setCopied] = useState(false);
  const request = 'Consulta para Bravera ' + unit + '\n' + message.trim();
  return <main>
    <div className="relative isolate overflow-hidden bg-[#0a1a28] px-[7vw]">
      <Landscape/>
      <header className="relative flex flex-wrap items-center justify-between gap-6 border-b border-white/20 py-7">
        <a href="#" aria-label="Bravera Capital, inicio"><img src="/bravera.svg" width="210" height="52" alt="Bravera Capital" /></a>
        <nav className="flex flex-wrap gap-5 text-sm"><a href="#empresa">Nosotros</a><a href="#unidades">Unidades</a><a href="#consulta">Consultas</a></nav>
      </header>
      <section id="unidades" className="relative py-10 md:py-16">
        <p className="text-xs tracking-[.2em] uppercase text-[#f3ce98]">Huancayo · Junín · Perú</p>
        <h1 className="my-5 font-serif text-5xl md:text-6xl">Unidades de negocio</h1>
        <p className="mb-7 text-slate-200">Elige una unidad para conocer su actividad y disponibilidad.</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:w-[72%] lg:grid-cols-3">
          {areas.map(a=><a key={a.slug} href={`/unidades/${a.slug}/`} className="group rounded-lg border border-white/25 bg-[#101d2e]/95 p-5 transition-colors hover:border-[#f3ce98] focus-visible:outline-2">
            <span aria-hidden className="float-right text-[#f3ce98] motion-safe:transition-transform motion-safe:group-hover:translate-x-1">↗</span>
            <span className="block font-serif text-2xl">{a.slug==='ingenieria'?'Ingeniería':a.nombre}</span>
            <span className="text-sm text-[#f3ce98]">{a.tema}</span>
          </a>)}
        </div>
      </section>
    </div>
    <section id="empresa" className="grid gap-8 bg-[#f7f4ec] px-[7vw] py-20 text-[#101d2e] md:grid-cols-2">
      <h2 className="font-serif text-5xl">Bravera Capital S.A.C.</h2>
      <div className="space-y-5 text-lg"><p>Somos una empresa peruana con sede en Huancayo. Evaluamos inversiones y desarrollamos proyectos de comercio y servicios. El negocio vehicular es una de nuestras líneas más avanzadas.</p>
      <h3 className="font-bold">Empresas y personas</h3><p>Para evaluar una compra, alquiler o proyecto, necesitamos conocer el uso previsto, las cantidades y la fecha de entrega.</p>
      <h3 className="font-bold">Sector público</h3><p>Analizamos requerimientos de bienes, servicios y obras. La participación en cada proceso depende de los registros y habilitaciones exigidos.</p></div>
    </section>
    <section id="consulta" className="grid gap-10 bg-[#f7f4ec] px-[7vw] py-20 text-[#101d2e] md:grid-cols-2">
      <div><h2 className="font-serif text-5xl">Prepara tu solicitud</h2><p className="mt-6 max-w-sm">Describe lo que necesitas cotizar o la alianza que propones. Puedes copiar el mensaje para compartirlo. Esta página no envía ni guarda tus datos.</p></div>
      <div className="grid gap-4">
        <label>Unidad<select className="mt-2 block w-full border p-3" value={unit} onChange={e=>{setUnit(e.target.value);setCopied(false)}}>{units.slice(0,5).map(([name])=><option key={name}>{name}</option>)}</select></label>
        <label>Tu requerimiento<textarea rows={4} maxLength={1500} value={message} onChange={e=>{setMessage(e.target.value);setCopied(false)}} className="mt-2 block w-full border p-3" placeholder="Ejemplo: Necesito alquilar una camioneta en Huancayo por 15 días en mayo."/></label>
        <button className="cursor-pointer rounded-full bg-[#101d2e] p-3 text-white disabled:opacity-50" disabled={!message.trim()} onClick={async()=>{try{await navigator.clipboard.writeText(request);setCopied(true)}catch{window.prompt('Copia tu solicitud',request)}}}>Copiar solicitud</button>
        <span role="status">{copied && 'Solicitud copiada. Aún no se ha enviado.'}</span>
      </div>
    </section>
    <footer className="px-[7vw] py-8">Bravera Capital S.A.C. · Huancayo, Perú</footer>
  </main>;
}
