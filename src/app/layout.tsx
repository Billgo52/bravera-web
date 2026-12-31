import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
export const metadata: Metadata = { metadataBase: new URL('https://www.braveracapital.com'), alternates: { canonical: '/' }, title: 'Bravera Capital', description: 'Conoce las unidades de negocio de Bravera Capital S.A.C., empresa peruana con sede en Huancayo, Junín.' };
export default function RootLayout({ children }: { children: ReactNode }) { return <html lang="es"><body>{children}</body></html>; }
