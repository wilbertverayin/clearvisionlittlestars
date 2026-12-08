import { ArrowUpRight, Facebook, MapPin, Phone } from "lucide-react";
import { brandFiles, contact, fullAddress, mapHref, phoneHref, siteName, tagline } from "@/content/clinic";
import { hasPublicFile } from "@/lib/brand-files";
import { MiniLockup } from "./brand";

export function Schedule() {
  const image = hasPublicFile(brandFiles.schedule);
  return (
    <section id="schedule" aria-labelledby="schedule-title" className="bg-paper-2 py-20 md:py-28">
      <div className="container">
        <h2 id="schedule-title" className="font-serif text-[clamp(2rem,4.6vw,3.3rem)] font-bold leading-[1.1] text-ink">
          Clinic schedule
        </h2>
        <p className="mt-4 max-w-[46ch] text-lg text-ink-2">
          Schedules can change on holidays. Call {contact.phoneDisplay} to confirm before you come in.
        </p>

        {image ? (
          <figure className="mt-12">
            <a href={brandFiles.schedule} className="group block overflow-hidden rounded-card border border-rule bg-paper">
              {/* Static export: next/image optimisation is off, so a plain img is the right tag. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brandFiles.schedule}
                alt={`Clinic schedule of ${siteName}`}
                className="w-full transition-transform duration-500 ease-out group-hover:scale-[1.01]"
                loading="lazy"
                decoding="async"
              />
            </a>
            <figcaption className="mt-3 text-sm text-ink-2">Tap the schedule to open it full size.</figcaption>
          </figure>
        ) : (
          <div className="mt-12 flex flex-col gap-5 rounded-card border border-rule bg-paper p-7 md:flex-row md:items-center md:justify-between md:p-10">
            <p className="max-w-[40ch] text-lg text-ink">The current schedule for both clinics is posted on our Facebook page.</p>
            <a
              href={contact.schedulePostUrl}
              className="inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-full bg-navy px-6 py-3.5 font-semibold text-paper transition-colors hover:bg-navy-2 md:self-auto"
            >
              See the schedule
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export function Visit() {
  const items = [
    {
      icon: MapPin,
      label: "Clinic address",
      value: fullAddress,
      href: mapHref,
      action: "Open in Maps",
    },
    { icon: Phone, label: "Call or text", value: contact.phoneDisplay, href: phoneHref, action: "Call now" },
    {
      icon: Facebook,
      label: "Facebook",
      value: contact.facebookName,
      href: contact.facebookUrl || null,
      action: "Message us",
    },
  ];
  return (
    <section id="visit" aria-labelledby="visit-title" className="py-20 md:py-28">
      <div className="container">
        <h2 id="visit-title" className="font-serif text-[clamp(2rem,4.6vw,3.3rem)] font-bold leading-[1.1] text-ink">
          Visit or call
        </h2>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-card border border-rule bg-rule md:grid-cols-3">
          {items.map(({ icon: Icon, label, value, href, action }) => (
            <li key={label} className="flex min-w-0 flex-col gap-3 bg-paper p-7 md:p-9">
              <Icon className="h-6 w-6 text-navy" aria-hidden="true" />
              <p className="text-sm font-bold uppercase tracking-[0.1em] text-ink-2">{label}</p>
              <p className="text-xl font-semibold leading-snug text-ink [overflow-wrap:anywhere]">{value}</p>
              {href && (
                <a
                  href={href}
                  className="mt-auto inline-flex items-center gap-1.5 self-start whitespace-nowrap pt-2 font-semibold text-navy underline-offset-4 hover:underline"
                >
                  {action}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="wash border-t border-rule">
      <div className="container py-16">
        <p className="max-w-[24ch] font-script text-[clamp(2rem,5vw,3.2rem)] leading-tight text-ink">
          {tagline.before}
          <span className="text-ls-orange">{tagline.kids}</span>
          {tagline.middle}
          <span className="text-ls-blue">{tagline.eye}</span>
          {tagline.after}
        </p>
        <div className="mt-12 flex flex-col gap-6 border-t border-rule pt-8 md:flex-row md:items-center md:justify-between">
          <MiniLockup />
          <p className="text-sm text-ink-2">
            {fullAddress} · <a href={phoneHref} className="whitespace-nowrap underline-offset-4 hover:underline">{contact.phoneDisplay}</a>
          </p>
          <p className="text-sm text-ink-2">© 2026 {siteName}</p>
        </div>
      </div>
    </footer>
  );
}
