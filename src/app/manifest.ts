import type { MetadataRoute } from 'next'
import { webBrand } from '@/lib/web-brand'

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: webBrand.name,
    short_name: webBrand.name,
    description: webBrand.description,
    start_url: '/',
    display: 'standalone',
    background_color: webBrand.colors.paper,
    theme_color: webBrand.colors.cloth,
    icons: [
      { src: '/icons/tinteruna-192-v2.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/tinteruna-512-v2.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
    ]
  }
}
