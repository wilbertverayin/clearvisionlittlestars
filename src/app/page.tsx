import { Header } from '@/components/site/header';
import { Hero } from '@/components/site/hero';
import { ServicesMarquee } from '@/components/site/marquee';
import { Clinics } from '@/components/site/clinics';
import { Parents } from '@/components/site/parents';
import { About } from '@/components/site/about';
import { Footer, Visit } from '@/components/site/visit';
import { Cursor } from '@/components/site/cursor';

export default function Home() {
  return (
    <>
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
