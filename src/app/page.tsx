import { Header } from '@/components/site/header';
import { Hero } from '@/components/site/hero';
import { Doctors } from '@/components/site/doctors';
import { Footer, Visit } from '@/components/site/visit';
import { Schedule } from '@/components/site/schedule';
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
        <Doctors />
        <Schedule />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
