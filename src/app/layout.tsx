import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import localFont from 'next/font/local';
import { sitio } from '../unidades';
import './globals.css';

const titulo = localFont({ variable: '--f-titulo', weight: '200 900', adjustFontFallback: 'Times New Roman', src: '../../node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-opsz-normal.woff2' });
const texto = localFont({ variable: '--f-texto', weight: '100 900', src: '../../node_modules/@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2' });

const title = 'Bravera Capital | Vehículos, suministros y tecnología en Huancayo';
const description = 'Conoce las unidades de negocio de Bravera Capital S.A.C., empresa peruana con sede en Huancayo, Junín.';
export const metadata: Metadata = { metadataBase: new URL(sitio), title, description,
  openGraph: { type: 'website', locale: 'es_PE', siteName: 'Bravera Capital', title, description, url: '/', images: ['/og.png'] },
  twitter: { card: 'summary_large_image' } };
export const viewport: Viewport = { themeColor: '#0a1a28' };
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="es-PE" className={`${titulo.variable} ${texto.variable}`}><body>{children}</body></html>;
}
