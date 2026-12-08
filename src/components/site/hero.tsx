import { CalendarDays, Phone } from "lucide-react";
import { contact, intro, phoneHref, siteName, tagline } from "@/content/clinic";
import { Lockup, NightSky } from "./brand";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="wash relative">
      <div className="container grid items-center gap-12 pb-20 pt-12 md:pt-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:pb-28">
        <div className="min-w-0">
          <h1 id="hero-title" className="max-w-[34rem]">
            <span className="sr-only">{siteName}</span>
            <Lockup />
          </h1>
          <p className="mt-10 max-w-[36rem] text-[1.075rem] leading-relaxed text-ink-2 md:text-lg">{intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={phoneHref}
              className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-navy px-6 py-3.5 font-semibold text-paper transition-[background-color,transform] duration-200 ease-out hover:bg-navy-2 active:translate-y-px"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {contact.phoneDisplay}
            </a>
            <a
              href="#schedule"
              className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border-2 border-navy/80 px-6 py-3 font-semibold text-navy transition-colors hover:bg-paper-2"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              See the schedule
            </a>
          </div>
        </div>

        <figure className="relative mx-auto w-full max-w-[30rem]">
          <div className="rainbow-ring aspect-square overflow-hidden rounded-full p-[8%]">
            <NightSky className="h-full w-full" />
          </div>
          <figcaption className="relative -mt-10 mx-auto w-[92%] -rotate-2 rounded-2xl bg-navy px-6 py-4 text-center font-script text-[clamp(1.45rem,3.4vw,1.9rem)] leading-snug text-paper shadow-[0_14px_30px_-18px_var(--color-navy)]">
            {tagline.before}
            <span className="text-sun">{tagline.kids}</span>
            {tagline.middle}
            <span className="text-sun">{tagline.eye}</span>
            {tagline.after}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
