'use client';
import { useEffect, useState } from 'react';

type Props = { revision?:number; elegido?:string; opciones?: string[]; unidades: { slug: string; nombre: string }[]; fija?: string; whatsapp?: string };
export default function Solicitud({ revision,elegido, opciones, unidades, fija, whatsapp }: Props) {
  const [slug, setSlug] = useState(fija ?? unidades[0].slug);
  const [tipo, elegir] = useState(opciones?.[0]);
  useEffect(() => {
    elegir(actual => actual && opciones?.includes(actual) ? actual : opciones?.[0]);
  }, [opciones]);
  useEffect(() => {
    if (!elegido) return;
    elegir(elegido);
    document.getElementById('servicio')?.focus({ preventScroll: true });
  }, [revision, elegido]);
  const [operacion, operar] = useState('Comprar');
  const mercado = fija === 'motors' || fija === 'inmobiliaria';
  const [mensaje, setMensaje] = useState('');
  const [aviso, setAviso] = useState('');
  const [falta, setFalta] = useState(false);
  useEffect(() => {
    if (fija) return;
    const pedido = new URLSearchParams(location.search).get('unidad');
    if (unidades.some(u => u.slug === pedido)) setSlug(pedido!);
  }, [fija, unidades]);

  const nombre = unidades.find(u => u.slug === slug)!.nombre;
  const texto = `Consulta para Bravera ${nombre}\n${tipo ? (mercado ? operacion : 'Cotizar') + ' · ' + tipo + '\n' : ''}${mensaje.trim()}`;
  const listo = () => {
    if (mensaje.trim()) return true;
    setFalta(true); document.getElementById('requerimiento')?.focus(); return false;
  };
  const copiar = async () => {
    if (!listo()) return;
    try { await navigator.clipboard.writeText(texto); setAviso('Solicitud copiada. Aún no se ha enviado.'); }
    catch { window.prompt('Copia tu solicitud', texto); }
  };
  const enviar = () => {
    if (!listo()) return;
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
    setAviso('Confirma el envío en WhatsApp. Si no se abrió, permite ventanas emergentes o copia la solicitud.');
  };
  return <form className="solicitud" noValidate onSubmit={e => { e.preventDefault(); whatsapp ? enviar() : copiar(); }}>
    {!fija && <label>Unidad
      <select value={slug} onChange={e => { setSlug(e.target.value); setAviso(''); }}>
        {unidades.map(u => <option key={u.slug} value={u.slug}>{u.nombre}</option>)}
      </select></label>}
    {mercado && <label>Quiero<select value={operacion} onChange={e=>operar(e.target.value)}>{['Comprar','Vender','Alquilar'].map(x=><option key={x}>{x}</option>)}</select></label>}
    {elegido && tipo === elegido && <p className="elegido" key={revision} role="status"><span>{mercado ? 'Categoría elegida' : 'Servicio elegido'}</span>{elegido}</p>}
    {opciones && <label>{mercado ? 'Categoría' : 'Servicio a cotizar'}<select id="servicio" value={tipo} onChange={e=>elegir(e.target.value)}>{opciones.map(x=><option key={x}>{x}</option>)}</select></label>}
    <label htmlFor="requerimiento">Qué necesitas</label>
    <textarea id="requerimiento" rows={5} maxLength={1500} value={mensaje} aria-invalid={falta} aria-describedby={falta ? 'falta' : undefined}
      onChange={e => { setMensaje(e.target.value); setAviso(''); setFalta(false); }} />
    {falta && <p id="falta" className="falta">Describe tu necesidad para preparar la solicitud.</p>}
    {whatsapp && <p className="nota">Al abrir WhatsApp, compartes el texto con ese servicio. Evita incluir datos sensibles. Bravera recibe tu consulta cuando confirmas el envío allí.</p>}
    <p className="nota"><a className="underline" href="/legal/">Privacidad y condiciones</a></p>
    <div className="acciones">
      {whatsapp && <button className="boton oscuro">Abrir WhatsApp</button>}
      <button type={whatsapp ? 'button' : 'submit'} className={whatsapp ? 'boton borde' : 'boton oscuro'} onClick={whatsapp ? copiar : undefined}>Copiar solicitud</button>
    </div>
    <p role="status" className="aviso">{aviso}</p>
  </form>;
}
