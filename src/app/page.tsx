import { Header } from '@/components/site/header';
import { Hero } from '@/components/site/hero';
import { ServicesMarquee } from '@/components/site/marquee';
import { Clinics } from '@/components/site/clinics';
import { Parents } from '@/components/site/parents';
import { About } from '@/components/site/about';
import { Footer, Visit } from '@/components/site/visit';
import { Cursor } from '@/components/site/cursor';
import { clinicJsonLd } from '@/content/structured-data';

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd()).replace(/</g, '\\u003c') }}
      />
      <Header />
      <main id="main">
        <Hero />
        <ServicesMarquee />
        <Clinics />
        <Parents />
        <About />
        <Visit />
      </main>
      <Footer />
      <Cursor />
    </>
  );
}
