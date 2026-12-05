import type { Metadata, Viewport } from 'next';
import { Figtree, Fredoka } from 'next/font/google';
import 'lenis/dist/lenis.css';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Providers } from '@/components/site/providers';

const fredoka = Fredoka({ subsets: ['latin'], variable: '--font-fredoka', display: 'swap' });
const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree', display: 'swap' });

export const metadata: Metadata = {
  title: 'ClearVision Eye Clinic & Little Stars Pediatric Clinic',
  description:
    'Eye care and pediatric care under one roof. From routine eye exams and vision correction to newborn check-ups and immunizations.',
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
        <Toaster />
      </body>
    </html>
  );
}
