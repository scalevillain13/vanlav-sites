import type { Metadata, Viewport } from 'next';
import { preload } from 'react-dom';
import './fonts';
import './globals.css';
import './sections.css';
import './glow.css';
import './studio.css';
import YandexMetrika from '@/components/YandexMetrika';
import LazyFonts from '@/components/LazyFonts';
import { BRAND, HOME_DESCRIPTION, HOME_TITLE, KEYWORDS, SITE_URL } from '@/lib/seo';

const verification: Metadata['verification'] = {};
if (process.env.NEXT_PUBLIC_YANDEX_VERIFICATION) verification.yandex = process.env.NEXT_PUBLIC_YANDEX_VERIFICATION;
if (process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION) verification.google = process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: HOME_TITLE, template: `%s | ${BRAND}` },
  description: HOME_DESCRIPTION,
  keywords: KEYWORDS,
  applicationName: BRAND,
  authors: [{ name: 'Александр', url: SITE_URL }],
  creator: BRAND,
  publisher: BRAND,
  category: 'business',
  formatDetection: { telephone: false },
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    siteName: BRAND,
    url: '/',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [{ url: '/brand/vanlav-studio.jpg', width: 1200, height: 630, type: 'image/jpeg', alt: `${BRAND} — студия ИТ-решений для бизнеса` }],
  },
  twitter: { card: 'summary_large_image', title: HOME_TITLE, description: HOME_DESCRIPTION, images: ['/brand/vanlav-studio.jpg'] },
  icons: {
    icon: [{ url: '/brand/vanlav.ico', sizes: '16x16 32x32 48x48', type: 'image/x-icon' }, { url: '/brand/vanlav-96.png', sizes: '96x96', type: 'image/png' }, { url: '/brand/vanlav-192.png', sizes: '192x192', type: 'image/png' }],
    apple: [{ url: '/brand/vanlav-180.png', sizes: '180x180' }],
  },
  manifest: '/manifest.webmanifest',
  verification,
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F4F7FF',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // ключевые шрифты первого экрана — качаем сразу, не дожидаясь CSS
  preload('/fonts/unbounded-cyrillic-600.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  preload('/fonts/onest-cyrillic-400.woff2', { as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' });
  return (
    <html lang="ru">
      <body>
        {children}
        <YandexMetrika />
        <LazyFonts />
      </body>
    </html>
  );
}
