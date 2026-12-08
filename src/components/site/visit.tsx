import { ArrowUpRight, Facebook, Mail, MapPin, Phone } from "lucide-react";
import { brandFiles, contact, fullAddress, mapHref, phoneHref, siteName, tagline } from "@/content/clinic";
import { hasPublicFile } from "@/lib/brand-files";

export function Schedule() {
  const image = hasPublicFile(brandFiles.schedule);
  return (
    <section id="schedule" aria-labelledby="schedule-title" className="bg-paper-2 py-20 md:py-28">
      <div className="container">
        <h2 id="schedule-title" className="font-serif text-[clamp(2rem,4.6vw,3.3rem)] font-bold leading-[1.1] text-ink">
          Clinic schedule
        </h2>
        <p className="mt-4 max-w-[46ch] text-lg text-ink-2">
          Clinic hours are {contact.hours}. Each doctor has set clinic days; check the calendar, or call{" "}
          <a href={phoneHref} className="whitespace-nowrap font-semibold text-navy underline-offset-4 hover:underline">
            {contact.phoneDisplay}
          </a>{" "}
          to confirm.
        </p>

        {image ? (
          <figure className="mt-12">
            <a href={brandFiles.schedule} className="group block overflow-hidden rounded-card border border-rule bg-paper">
              {/* Static export: next/image optimisation is off, so a plain img is the right tag. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brandFiles.schedule}
                width={brandFiles.scheduleSize.width}
                height={brandFiles.scheduleSize.height}
                alt={`Doctors' clinic schedule for ${contact.scheduleMonth}: ophthalmology and pediatrics clinic days, ${contact.hours}`}
                className="w-full transition-transform duration-500 ease-out group-hover:scale-[1.01]"
                loading="lazy"
                decoding="async"
              />
            </a>
            <figcaption className="mt-3 text-sm text-ink-2">
              {contact.scheduleMonth} schedule. Tap it to open full size; new schedules are posted on our{" "}
              <a href={contact.facebookUrl} className="font-semibold text-navy underline-offset-4 hover:underline">
                Facebook page
              </a>
              .
            </figcaption>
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
    { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}`, action: "Send an email" },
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
        <ul className="mt-12 grid gap-px overflow-hidden rounded-card border border-rule bg-rule md:grid-cols-2">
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
          {/* Static export: next/image optimisation is off, so a plain img is the right tag. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={brandFiles.logo}
            width={128}
            height={128}
            alt="ClearVision Eye Clinic and Little Stars Pediatric Clinic logo"
            className="h-32 w-32 shrink-0 rounded-full"
            loading="lazy"
            decoding="async"
          />
          <p className="text-sm text-ink-2">
            {fullAddress} · <a href={phoneHref} className="whitespace-nowrap underline-offset-4 hover:underline">{contact.phoneDisplay}</a> ·{" "}
            <a href={contact.facebookUrl} className="whitespace-nowrap underline-offset-4 hover:underline">Facebook</a>
          </p>
          <p className="text-sm text-ink-2">© 2026 {siteName}</p>
        </div>
      </div>
    </footer>
  );
}
