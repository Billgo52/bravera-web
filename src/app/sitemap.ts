import type { MetadataRoute } from 'next';
import { areas, sitio } from '../unidades';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...areas.map(a => `/unidades/${a.slug}/`)].map(ruta => ({ url: sitio + ruta }));
}
