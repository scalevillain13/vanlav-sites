import type { MetadataRoute } from 'next';
import { BRAND } from '@/lib/seo';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BRAND} — разработка для бизнеса`,
    short_name: BRAND,
    description: 'Разработка сайтов, CRM-систем, ИИ-ассистентов и ботов',
    start_url: '/',
    display: 'standalone',
    background_color: '#F4F7FF',
    theme_color: '#F4F7FF',
    lang: 'ru',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
export const dynamic = 'force-static';
