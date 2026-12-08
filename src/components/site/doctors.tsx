import { brandFiles, clinics, type Clinic } from "@/content/clinic";
import { hasPublicFile } from "@/lib/brand-files";
import { cn } from "@/lib/utils";
import { Crescent, EyeMark, LittleStarsLetters, StarMark } from "./brand";

function ClinicName({ clinic }: { clinic: Clinic }) {
  if (clinic.id === "kids") {
    return (
      <span className="block">
        <span className="sr-only">{clinic.name}</span>
        <LittleStarsLetters className="text-[clamp(2.4rem,5vw,3.4rem)] tracking-[0.02em]" />
        <span aria-hidden="true" className="mt-1 block font-script text-[1.7rem] leading-none text-ls-black">
          Pediatric Clinic
        </span>
      </span>
    );
  }
  return (
    <span className="relative block pl-9">
      <Crescent className="absolute -left-2 -top-3 h-[4.6rem] w-[4.6rem]" />
      <span className="sr-only">{clinic.name}</span>
      <span aria-hidden="true" className="relative block font-serif text-[clamp(2rem,4vw,2.6rem)] font-bold leading-tight text-ink">
        ClearVision
      </span>
      <span aria-hidden="true" className="relative block font-body text-lg font-medium text-ink">
        Eye Clinic
      </span>
    </span>
  );
}

function ClinicCard({ clinic }: { clinic: Clinic }) {
  const kids = clinic.id === "kids";
  const Bullet = kids ? StarMark : EyeMark;
  return (
    <article
      aria-labelledby={`${clinic.id}-doctor`}
      className={cn(
        "flex min-w-0 flex-col rounded-card border p-7 md:p-10",
        kids ? "border-sun-2/40 bg-paper-3" : "border-sky/40 bg-paper-2",
      )}
    >
      <h3 className="min-h-[6.5rem]">
        <ClinicName clinic={clinic} />
      </h3>
      <p
        id={`${clinic.id}-doctor`}
        className="mt-8 self-start rounded-2xl bg-navy px-5 py-2.5 font-body text-[1.02rem] font-bold uppercase leading-snug tracking-[0.02em] text-paper [overflow-wrap:anywhere]"
      >
        {clinic.doctor}, {clinic.credential}
      </p>
      <p className="mt-3 font-body text-sm font-bold uppercase tracking-[0.08em] text-leaf">{clinic.role}</p>

      <h4 className="mt-9 font-body text-sm font-bold uppercase tracking-[0.1em] text-ink-2">Our services</h4>
      <ul className="mt-4 grid gap-3">
        {clinic.services.map((s) => (
          <li key={s} className="flex items-start gap-3 text-[1.02rem] leading-snug text-ink">
            <Bullet className="mt-0.5 h-5 w-5 shrink-0" />
            {s}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Doctors() {
  const photo = hasPublicFile(brandFiles.doctors);
  return (
    <section id="doctors" aria-labelledby="doctors-title" className="py-20 md:py-28">
      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="min-w-0">
            <h2 id="doctors-title" className="font-serif text-[clamp(2rem,4.6vw,3.3rem)] font-bold leading-[1.1] text-ink">
              Meet the doctors
            </h2>
            <p className="mt-4 max-w-[46ch] text-lg text-ink-2">
              A board certified pediatrician and a board certified eye specialist, seeing patients in the same clinic.
            </p>
          </div>
          {photo && (
            <figure className="rainbow-ring min-w-0 overflow-hidden rounded-card">
              {/* Static export: next/image optimisation is off, so a plain img is the right tag. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={brandFiles.doctors}
                width={brandFiles.doctorsSize.width}
                height={brandFiles.doctorsSize.height}
                alt={`${clinics.map((c) => `${c.doctor}, ${c.credential}`).join(" and ")}, in white coats`}
                className="h-auto w-full rounded-[calc(var(--radius-card)-3px)]"
                loading="lazy"
                decoding="async"
              />
            </figure>
          )}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {clinics.map((c) => (
            <ClinicCard key={c.id} clinic={c} />
          ))}
        </div>
      </div>
    </section>
  );
}
