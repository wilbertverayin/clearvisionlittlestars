import type { Metadata, Viewport } from 'next';
import { Figtree, Fredoka } from 'next/font/google';
import 'lenis/dist/lenis.css';
import './globals.css';
import { Providers } from '@/components/site/providers';
import { siteDescription, siteName, siteUrl } from '@/content/clinic';

const fredoka = Fredoka({ subsets: ['latin'], variable: '--font-fredoka', display: 'swap' });
const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteName,
  description: siteDescription,
  alternates: { canonical: '/' },
  // Static PNGs in public/: GitHub Pages serves extensionless image routes as octet-stream.
  icons: { icon: '/icon.svg', apple: '/apple-touch-icon.png' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName,
    title: siteName,
    description: siteDescription,
    locale: 'en_US',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: siteName }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteName,
    description: siteDescription,
    images: ['/og-image.png'],
  },
  // Kept out of search results until the clinics publish their contact details and booking.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: '#FFF7EC',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fredoka.variable} ${figtree.variable}`}>
      <body className="font-body antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
