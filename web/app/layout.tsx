import type { Metadata, Viewport } from 'next';
import { Toaster } from 'sonner';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SiteChrome from '@/components/layout/SiteChrome';
import RevealObserver from '@/components/layout/RevealObserver';
import { site } from '@/lib/site';

import { fontVars } from '@/components/layout/fonts';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Photography · Films · Stories in Lucknow`,
    template: `%s | ${site.name}`,
  },
  description:
    'Professional photography and creative visual solutions for the moments that matter most. Weddings, portraits, products, events and films, based in Lucknow, India.',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: site.name,
    images: [{ url: '/images/og-cover.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: '#1a2342',
  colorScheme: 'light',
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={fontVars}>
      <body>
        <SiteChrome header={<Header />} footer={<Footer />}>
          {children}
        </SiteChrome>
        <RevealObserver />
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: '#ffffff',
              border: '1px solid #d9dbe6',
              color: '#1b2240',
              fontFamily: 'var(--font-sans)',
            },
          }}
        />
      </body>
    </html>
  );
}
