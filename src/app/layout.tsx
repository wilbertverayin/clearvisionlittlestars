import type { Metadata, Viewport } from 'next';
import { Bebas_Neue, Caveat, Figtree, Libre_Baskerville } from 'next/font/google';
import './globals.css';
import { siteDescription, siteName, siteUrl } from '@/content/clinic';

// Faces chosen to match the logo: ClearVision (bookish serif), Eye Clinic (geometric sans),
// LITTLE STARS (tall condensed caps), Pediatric Clinic (handwritten script).
const serif = Libre_Baskerville({ subsets: ['latin'], weight: ['700'], variable: '--font-serif', display: 'swap' });
const body = Figtree({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const letters = Bebas_Neue({ subsets: ['latin'], weight: ['400'], variable: '--font-letters', display: 'swap' });
const script = Caveat({ subsets: ['latin'], weight: ['500'], variable: '--font-script', display: 'swap' });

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
    locale: 'en_PH',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: siteName }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteName,
    description: siteDescription,
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#FCFDFE',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-PH" className={`${serif.variable} ${body.variable} ${letters.variable} ${script.variable}`}>
      <body className="font-body antialiased">
        {children}
      </body>
    </html>
  );
}
