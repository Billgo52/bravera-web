'use client';
import { useState } from 'react';

type Slide = {slug:string; nombre:string; foto:string; titulo:string; acento:string; texto:string};
export default function Portada({slides,italic}:{slides:Slide[];italic:string}) {
  const [i,set]=useState(0);
  const s=slides[i];
  return <div className="escena" aria-label="Unidades destacadas" role="region">
    <img className="panorama" key={s.foto} src={`/fotos/${s.foto}-1800.webp`}
      srcSet={`/fotos/${s.foto}-1100.webp 1100w, /fotos/${s.foto}-1800.webp 1800w`}
      sizes="(max-width: 700px) 1000px, 100vw" fetchPriority="high" alt=""/>
    <div className="relato" id="contenido" aria-live="polite" aria-atomic="true">
      <div key={s.slug}>
        <span className="firma">Bravera {s.nombre}</span>
        <h1>{s.titulo} <em className={italic}>{s.acento}</em></h1>
        <p>{s.texto}</p>
        <a className="ir" href={`/unidades/${s.slug}/`}>Conocer {s.nombre} <span aria-hidden></span></a>
      </div>
    </div>
    <div className="control">
      <div className="pasos">{slides.map((a,j)=><button key={a.slug} type="button" aria-pressed={i===j} onClick={()=>set(j)}><small>0{j+1}</small> {a.nombre}</button>)}</div>
      <div className="flechas">{[-1,1].map(d=><button key={d} aria-label={d<0?'Anterior':'Siguiente'} onClick={()=>set((i+d+slides.length)%slides.length)}>
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" style={{transform:d<0?'rotate(180deg)':''}}><path d="M2 12H21M13 4l8 8-8 8"/></svg>
      </button>)}</div>
    </div>
  </div>;
}
