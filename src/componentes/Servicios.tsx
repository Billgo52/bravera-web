'use client';
import {useEffect, useState} from 'react';
import type {Unidad} from '../unidades';
import Solicitud from './Solicitud';

export default function Servicios({unidad:a,accion,catalogo,whatsapp}:{unidad:Unidad;accion:string;catalogo:boolean;whatsapp:string}) {
  const [lista,actualizar]=useState(a.puntos);
  const [pedido,pedir]=useState({valor:'',n:0});
  const fin=a.slug==='finance';
  useEffect(()=>{
    const ctrl=new AbortController();
    fetch('/servicios/'+a.slug+'.json',{cache:'no-store',signal:ctrl.signal})
      .then(r=>r.json()).then(d=>{
        if(d.slug===a.slug && Array.isArray(d.puntos) && d.puntos.length && d.puntos.every((v:unknown)=>typeof v==='string'&&v.trim()))
          actualizar(d.puntos);
      }).catch(()=>{ /* Se conserva la lista integrada si se pierde la conexión. */ });
    return ()=>ctrl.abort();
  },[a.slug]);
  return <>
    <section className="alcance"><div><h2>{fin?'¿A quién va dirigido?':catalogo?'Categorías':'Servicios'}</h2>
      {fin && <p className="modelo">{a.detalle}</p>}</div>
      <ul>{lista.map((p,i)=><li key={i}>{fin || !a.recibeConsultas ? p : <a className="elegir" onClick={()=>pedir({valor:p,n:pedido.n+1})} href="#consulta">{p}<svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 12h18m-8-8 8 8-8 8"/></svg></a>}</li>)}</ul>
    </section>
    {fin ? <section className="consulta">
      <div><h2>¿Cómo funcionaría la garantía?</h2><p>El vehículo respaldaría el pago del préstamo. Si incumples, podrías perderlo mediante la ejecución de la garantía conforme al contrato y la ley.</p></div>
      <div className="pasos-fin">
        <h3>01 · Evaluación</h3><p>Se revisarían la capacidad de pago, la titularidad, las cargas y el valor comercial del vehículo.</p>
        <h3>02 · Condiciones por escrito</h3><p>Antes de firmar conocerías el monto, la tasa, los gastos, las cuotas, el costo total y las consecuencias del atraso.</p>
        <h3>03 · Formalización</h3><p>Se documentarían el préstamo y la garantía mobiliaria, su publicidad registral y la cancelación de la garantía al saldar la deuda.</p>
        <strong>Servicio aún cerrado. No envíes documentos, datos bancarios ni adelantos.</strong>
      </div></section> :
      a.recibeConsultas ? <section id="consulta" className="consulta"><div><h2>{accion}</h2><p>{a.detalle}</p>
        {catalogo && <p className="nota">Aún no hay anuncios publicados. Puedes consultar por categoría o proponer una venta.</p>}
        <p className="nota">La disponibilidad se confirma en cada caso. Esta página no guarda tus datos.</p></div>
        <Solicitud elegido={lista.includes(pedido.valor)?pedido.valor:undefined} revision={pedido.n} key={JSON.stringify(lista)} opciones={lista} unidades={[{slug:a.slug,nombre:a.nombre}]} fija={a.slug} whatsapp={whatsapp}/></section>
      : <section className="consulta"><h2>Estado de esta unidad</h2><p>{a.detalle}</p></section>}
  </>;
}
