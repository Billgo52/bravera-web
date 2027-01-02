import {Cabecera,Pagina} from '../../componentes/Marco';
import {empresa} from '../../unidades';
export const metadata={title:'Privacidad y condiciones | Bravera Capital',alternates:{canonical:'/legal/'}};
export default function Legal(){
 return <Pagina><Cabecera/><main className="legal" id="contenido">
 <small>Bravera Capital S.A.C.</small><h1>Privacidad y condiciones</h1>
 <h2>Responsable</h2>
 <p>Bravera Capital S.A.C., RUC {empresa.ruc}. Domicilio fiscal en {process.env.BRAVERA_DOMICILIO || 'Huancayo, Junín'}, Perú. Para consultas escribe a <a href={'mailto:'+empresa.correo}>{empresa.correo}</a>.</p>
 <h2>Información que compartes</h2>
 <p>El formulario prepara un mensaje en tu dispositivo. Al abrir WhatsApp, el texto se comparte con ese servicio y se aplican sus políticas de privacidad. Bravera recibe el mensaje cuando confirmas el envío. También puedes escribirnos por correo. Evita incluir DNI, datos bancarios o expedientes.</p>
 <p>Utilizamos los datos de contacto y los detalles del pedido para responder, preparar una cotización y coordinar el servicio que solicites. Sin una vía de contacto no podremos responderte. Conservamos la información durante la atención y los plazos aplicables a obligaciones legales o contractuales.</p>
 <p>Los proveedores de alojamiento, correo y mensajería pueden procesar datos técnicos o de comunicación fuera del Perú. El sitio no incorpora publicidad personalizada. El alojamiento puede registrar la dirección IP y datos técnicos para seguridad y operación.</p>
 <h2>Tus derechos</h2>
 <p>Puedes solicitar acceso, rectificación, cancelación u oposición al tratamiento de tus datos y revocar tu consentimiento cuando corresponda. Escribe a <a href={'mailto:'+empresa.correo}>{empresa.correo}</a> indicando tu solicitud. Podremos verificar tu identidad. También puedes acudir a la Autoridad Nacional de Protección de Datos Personales.</p>
 <h2>Alcance de los servicios</h2>
 <p>Las imágenes y categorías son referenciales. Precios, disponibilidad, cobertura y plazos se confirman en cada propuesta. Enviar una consulta no reserva un bien ni formaliza un contrato. Finance no recibe solicitudes de crédito ni depósitos.</p>
 </main></Pagina>;
}
