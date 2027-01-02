import type { Metadata } from 'next';
import { Cabecera, Pagina } from '../componentes/Marco';
export const metadata: Metadata = { title: 'Página no encontrada | Bravera Capital' };
export default function NoEncontrada() {
  return <Pagina><div className="unidad-portada lisa"><Cabecera /><main id="contenido" className="unidad-titulo"><h1>No encontramos esta página</h1>
    <p>La dirección pudo cambiar. Desde el inicio puedes llegar a las siete unidades.</p><p><a className="boton oro" href="/">Ir al inicio</a></p></main></div></Pagina>;
}
