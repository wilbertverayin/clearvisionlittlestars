"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { bookingHref, clinics, type Clinic, type ClinicId } from "@/content/clinic";
import { useClinic } from "./providers";
import { BookingSoon, EyeGlyph, StarGlyph } from "./glyphs";
import { BearWithGlasses, Bunny, SmileyStar } from "./illustrations";
import { EASE, Magnetic, PopIn, SplitHeading } from "./motion-primitives";
import { cn } from "@/lib/utils";

const ORDER: ClinicId[] = ["eye", "kids"];
const ROW_SIZES = [
  "text-[clamp(1.7rem,3.6vw,3.1rem)]",
  "text-[clamp(1.45rem,2.8vw,2.4rem)]",
  "text-[clamp(1.25rem,2.2vw,1.9rem)]",
];
const KID_CARD = ["bg-mint", "bg-butter", "bg-lilac"];
const KID_STAR = ["#FFD6E0", "#D3E9FF", "#FFE9A8"];

function EyeChart({ clinic }: { clinic: Clinic }) {
  const [turn, setTurn] = useState(0);
  return (
    <div className="relative rounded-[2rem] border-2 border-ink bg-white p-6 clay md:p-10">
      <div className="flex items-end justify-center gap-6">
        <button
          type="button"
          onClick={() => setTurn((t) => t + 1)}
          onMouseEnter={() => setTurn((t) => t + 1)}
          className="flex h-24 w-24 items-center justify-center rounded-3xl bg-sky md:h-28 md:w-28"
          aria-label="Turn the chart letter"
        >
          <motion.span
            aria-hidden="true"
            animate={{ rotate: turn * 90 }}
            transition={{ type: "spring", stiffness: 200, damping: 10 }}
            className="block font-display text-[4.5rem] font-bold leading-none text-sky-deep md:text-[5.5rem]"
          >
            E
          </motion.span>
        </button>
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 160, damping: 12, delay: 0.2 }}
          whileHover={{ rotate: [0, -4, 4, 0], transition: { duration: 0.5 } }}
        >
          <BearWithGlasses className="w-24 md:w-32" />
        </motion.div>
      </div>
      <ol className="mt-6 border-t-2 border-dashed border-ink/15">
        {clinic.services.map((service, i) => (
          <motion.li
            key={service.title}
            initial={{ opacity: 0.2, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            transition={{ duration: 1, ease: EASE, delay: 0.15 + i * 0.18 }}
            className="group grid grid-cols-[2.25rem_1fr] items-baseline gap-x-3 border-b-2 border-dashed border-ink/15 py-5 text-center md:py-6"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sky text-sm font-bold text-sky-deep">
              {i + 1}
            </span>
            <div className="pr-8">
              <h4
                className={cn(
                  "font-display font-semibold leading-[1.05] tracking-[0.01em] transition-colors duration-300 group-hover:text-sky-deep",
                  ROW_SIZES[i],
                )}
              >
                {service.title}
              </h4>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink/75 md:text-[0.95rem]">
                {service.description}
              </p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

function KidsCards({ clinic }: { clinic: Clinic }) {
  return (
    <div>
      <div className="grid gap-5 sm:grid-cols-2">
        {clinic.services.map((service, i) => (
          <PopIn
            key={service.title}
            delay={0.1 + i * 0.12}
            rotate={i % 2 === 0 ? -1.5 : 1.5}
            className={cn("rounded-[1.75rem] border-2 border-ink p-6 sticker md:p-7", KID_CARD[i], i === 2 && "sm:col-span-2")}
          >
            <SmileyStar color={KID_STAR[i]} className="h-12 w-12" />
            <h4 className="mt-4 font-display text-2xl font-semibold leading-tight md:text-[1.75rem]">{service.title}</h4>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/80">{service.description}</p>
          </PopIn>
        ))}
      </div>
    </div>
  );
}

export function Clinics() {
  const { clinic: activeId, setClinic } = useClinic();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const clinic = clinics[activeId];
  const kids = activeId === "kids";
  const booking = bookingHref(clinic);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = (index + (event.key === "ArrowRight" ? 1 : -1) + ORDER.length) % ORDER.length;
    setClinic(ORDER[next]);
    tabs.current[next]?.focus();
  }

  return (
    <motion.section
      id="clinics"
      aria-labelledby="clinics-title"
      initial={false}
      animate={{ backgroundColor: kids ? "#FFEAF0" : "#E7F3FF" }}
      transition={{ duration: 0.8, ease: EASE }}
      className="relative overflow-hidden py-24 text-ink md:py-32"
    >
      <div className="container">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="mb-4 inline-flex rounded-full border-2 border-ink bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] sticker">
              The clinics
            </p>
            <SplitHeading
              id="clinics-title"
              segments={[
                { text: "Two clinics," },
                { text: "one roof.", className: kids ? "text-pink-deep" : "text-sky-deep" },
              ]}
              className="font-display text-[clamp(2.5rem,6vw,5.2rem)] font-semibold leading-[0.98] tracking-[-0.02em]"
            />
          </div>

          <div className="md:col-span-5">
            <div role="tablist" aria-label="Clinics" className="relative grid grid-cols-2 rounded-full border-2 border-ink bg-white p-1.5 sticker">
              {ORDER.map((id, index) => {
                const selected = id === activeId;
                return (
                  <button
                    key={id}
                    ref={(el) => {
                      tabs.current[index] = el;
                    }}
                    role="tab"
                    id={`tab-${id}`}
                    type="button"
                    aria-selected={selected}
                    aria-controls="clinic-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setClinic(id)}
                    onKeyDown={(e) => onKeyDown(e, index)}
                    className={cn(
                      "relative z-10 flex items-center justify-center gap-2 rounded-full px-3 py-3 text-sm font-bold transition-colors md:py-3.5",
                      selected ? "text-ink" : "text-ink/70 hover:text-ink",
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="clinic-pill"
                        className={cn("absolute inset-0 -z-10 rounded-full", id === "eye" ? "bg-sky" : "bg-pink")}
                        transition={{ type: "spring", stiffness: 400, damping: 22 }}
                      />
                    )}
                    {id === "eye" ? <EyeGlyph className="h-3.5 w-6" /> : <StarGlyph className="h-4 w-4" />}
                    {clinics[id].shortName}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={clinic.id}
            id="clinic-panel"
            role="tabpanel"
            aria-labelledby={`tab-${clinic.id}`}
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
            className="mt-14 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-10"
          >
            <div className="md:col-span-5 lg:col-span-4 md:pt-2">
              <p className={cn("text-xs font-bold uppercase tracking-[0.16em]", kids ? "text-pink-deep" : "text-sky-deep")}>
                {clinic.kind}
              </p>
              <h3 className="mt-3 font-display text-4xl font-semibold leading-[1.05] md:text-5xl">{clinic.name}</h3>
              <p className="mt-4 text-lg leading-relaxed text-ink/80">{clinic.tagline}</p>

              <div className="mt-8 rounded-[1.5rem] border-2 border-ink bg-white p-5 sticker">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink/70">Opening hours</p>
                <dl className="mt-2 divide-y-2 divide-dashed divide-ink/10 text-sm">
                  {clinic.hours.map((row) => (
                    <div key={row.days} className="flex justify-between gap-4 py-2.5">
                      <dt className="text-ink/75">{row.days}</dt>
                      <dd className="font-semibold">{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {booking ? (
                <Magnetic className="mt-8">
                  <a
                    href={booking}
                    className={cn(
                      "group inline-flex items-center gap-2 rounded-full border-2 border-ink px-6 py-3.5 text-sm font-bold text-ink transition-colors sticker",
                      kids ? "bg-coral hover:bg-pink" : "bg-sky hover:bg-white",
                    )}
                  >
                    {clinic.bookLabel}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </Magnetic>
              ) : (
                <BookingSoon className="mt-8" />
              )}
              {kids && (
                <motion.div
                  aria-hidden="true"
                  className="mt-10 hidden w-32 md:block"
                  animate={{ y: [0, -10, 0], rotate: [-3, 3, -3] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Bunny />
                </motion.div>
              )}
            </div>

            <div className="md:col-span-7 lg:col-span-8 lg:pl-8">
              {clinic.id === "eye" ? <EyeChart clinic={clinic} /> : <KidsCards clinic={clinic} />}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
