"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import {
  bookingHref,
  bookingOpen,
  clinics,
  contact,
  emailHref,
  hasAddress,
  hasContact,
  phoneHref,
  type Clinic,
} from "@/content/clinic";
import { BookingSoon, EyeGlyph, StarGlyph } from "./glyphs";
import { BearWithGlasses, Bunny } from "./illustrations";
import { PopIn, Reveal, SplitHeading } from "./motion-primitives";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";

function BookingTile({ clinic }: { clinic: Clinic }) {
  const eye = clinic.id === "eye";
  const href = bookingHref(clinic);
  const className = cn(
    "group relative flex min-h-[15rem] flex-col justify-between overflow-hidden rounded-[2rem] border-2 border-ink p-7 sticker md:p-9",
    eye ? "bg-sky" : "bg-pink",
  );
  const body: ReactNode = (
    <>
      <span className="flex items-start justify-between gap-6">
        <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em]">
          {eye ? <EyeGlyph className="h-3 w-5" /> : <StarGlyph className="h-3.5 w-3.5" />}
          {clinic.name}
        </span>
        {href && (
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-white transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        )}
      </span>
      <span className="relative z-10 mt-10 block max-w-[70%]">
        <span className="block font-display text-[clamp(1.8rem,3.2vw,2.75rem)] font-semibold leading-[1.02]">
          {href ? clinic.bookLabel : clinic.shortName}
        </span>
        {href ? null : <BookingSoon className="mt-4" />}
      </span>
      <span
        aria-hidden="true"
        className="absolute -bottom-6 -right-4 w-20 transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-6 sm:w-28 md:w-36"
      >
        {eye ? <BearWithGlasses /> : <Bunny />}
      </span>
    </>
  );
  return href ? (
    <a href={href} className={className}>
      {body}
    </a>
  ) : (
    <div className={className}>{body}</div>
  );
}

function ContactCard() {
  return (
    <Reveal className="rounded-[1.75rem] border-2 border-ink bg-white p-6 sticker md:col-span-5 md:p-7">
      <h3 className="font-display text-2xl font-semibold">Contact</h3>
      <address className="mt-4 space-y-5 not-italic">
        {phoneHref && (
          <a href={phoneHref} className="group flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-pink">
              <Phone className="h-5 w-5" />
            </span>
            <span className="block font-display text-2xl font-semibold group-hover:text-pink-deep">{contact.phone}</span>
          </a>
        )}
        {emailHref && (
          <a href={emailHref} className="group flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky">
              <Mail className="h-5 w-5" />
            </span>
            <span>
              <span className="block break-all font-semibold group-hover:text-sky-deep">{contact.email}</span>
              {contact.emailNote && <span className="text-sm text-ink/70">{contact.emailNote}</span>}
            </span>
          </a>
        )}
        {hasAddress && (
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mint">
              <MapPin className="h-5 w-5" />
            </span>
            <span>
              {contact.addressLines.map((line) => (
                <span key={line} className="block font-semibold">
                  {line}
                </span>
              ))}
              {contact.addressNote && <span className="text-sm text-ink/70">{contact.addressNote}</span>}
            </span>
          </div>
        )}
      </address>
    </Reveal>
  );
}

export function Visit() {
  return (
    <section id="visit" aria-labelledby="visit-title" className="relative overflow-hidden bg-butter/60 py-24 text-ink md:py-32">
      <div className="container relative">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="inline-flex rounded-full border-2 border-ink bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] sticker">
              {bookingOpen ? "Visit & book" : "Plan your visit"}
            </p>
            <SplitHeading
              id="visit-title"
              segments={
                bookingOpen
                  ? [{ text: "Book a" }, { text: "visit.", className: "text-pink-deep" }]
                  : [{ text: "Plan your" }, { text: "visit.", className: "text-pink-deep" }]
              }
              className="mt-5 font-display text-[clamp(3rem,7.4vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.02em]"
            />
          </div>
          <Reveal className="text-lg leading-relaxed text-ink/80 md:col-span-5">
            <p>
              {bookingOpen
                ? "Choose the service you need and we'll get you scheduled with the right healthcare provider."
                : "Appointment booking opens soon. In the meantime, here are both clinics' opening hours so you can plan ahead."}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:mt-16 md:grid-cols-2">
          {(["eye", "kids"] as const).map((id, i) => (
            <PopIn key={id} delay={i * 0.1} rotate={id === "eye" ? -1 : 1}>
              <BookingTile clinic={clinics[id]} />
            </PopIn>
          ))}
        </div>

        <div id="hours" className="mt-14 grid scroll-mt-28 gap-5 md:mt-16 md:grid-cols-12 md:items-start">
          <div className={cn("grid items-start gap-5 sm:grid-cols-2", hasContact ? "md:col-span-7" : "md:col-span-12")}>
            {(["eye", "kids"] as const).map((id) => (
              <Reveal key={id} className="rounded-[1.75rem] border-2 border-ink bg-white p-6 sticker">
                <h3 className={cn("flex items-center gap-2 font-display text-2xl font-semibold", id === "eye" ? "text-sky-deep" : "text-pink-deep")}>
                  {id === "eye" ? <EyeGlyph className="h-4 w-7" /> : <StarGlyph className="h-5 w-5" />}
                  {clinics[id].shortName} hours
                </h3>
                <dl className="mt-3 divide-y-2 divide-dashed divide-ink/10 text-sm">
                  {clinics[id].hours.map((row) => (
                    <div key={row.days} className="flex justify-between gap-4 py-2.5">
                      <dt className="text-ink/75">{row.days}</dt>
                      <dd className="font-semibold">{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            ))}
          </div>
          {hasContact && <ContactCard />}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const desktop = useMediaQuery("(min-width: 768px)");
  const x = useTransform(scrollYProgress, [0, 1], desktop ? ["6%", "-1%"] : ["0%", "0%"]);
  const year = new Date().getFullYear();
  const services = [...clinics.eye.services, ...clinics.kids.services];

  return (
    <footer ref={ref} className="relative overflow-hidden border-t-2 border-ink bg-lilac pb-28 pt-20 text-ink md:pb-10 md:pt-24">
      <div className="container grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="max-w-sm text-ink/80">
            Providing comprehensive healthcare services with compassion and expertise. From vision care to pediatric
            health, we&apos;re committed to helping our patients every step of the way.
          </p>
        </div>
        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-lilac-deep">Quick links</h2>
          <ul className="mt-2">
            {[
              ["#clinics", "Our clinics"],
              ["#parents", "For parents"],
              ["#about", "About us"],
              ["#hours", hasContact ? "Hours & contact" : "Opening hours"],
            ].map(([href, label]) => (
              <li key={label}>
                <a href={href} className="inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-4">
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-lilac-deep">Our services</h2>
          <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
            {services.map((s) => (
              <li key={s.title}>{s.title}</li>
            ))}
          </ul>
        </div>
      </div>

      <motion.p
        aria-hidden="true"
        style={{ x }}
        className="container mt-16 font-display text-[15vw] font-semibold leading-[0.95] tracking-[-0.03em] md:mt-24 md:max-w-none md:whitespace-nowrap md:text-[clamp(3.5rem,8.6vw,9rem)]"
      >
        ClearVision <span className="text-pink-deep">&amp;</span>{" "}
        <span className="text-outline-ink">Little&nbsp;Stars</span>
      </motion.p>

      <div className="container mt-10 flex flex-col gap-3 border-t-2 border-dashed border-ink/20 pt-8 text-sm text-ink/75 md:flex-row md:items-center md:justify-between">
        <p>&copy; {year} ClearVision Eye Clinic &amp; Little Stars Pediatric Clinic. All rights reserved.</p>
        <a href="#top" className="inline-flex min-h-11 items-center self-start font-semibold hover:underline md:self-auto">
          Back to top
        </a>
      </div>
    </footer>
  );
}
