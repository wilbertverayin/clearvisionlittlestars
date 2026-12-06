"use client";

import { CalendarDays, Clock, Eye, Mail, MapPin, ShieldCheck } from "lucide-react";
import { parentNotes, type NoteIcon } from "@/content/clinic";
import { HappyCloud } from "./illustrations";
import { PopIn, SplitHeading } from "./motion-primitives";
import { cn } from "@/lib/utils";

const ICONS: Record<NoteIcon, typeof Clock> = {
  calendar: CalendarDays,
  clock: Clock,
  shield: ShieldCheck,
  eye: Eye,
  map: MapPin,
  mail: Mail,
};
const TILES = ["bg-butter", "bg-pink", "bg-mint", "bg-sky", "bg-lilac", "bg-butter"];
const TILTS = [-2, 1.5, -1, 2, -1.5, 1];

export function Parents() {
  return (
    <section id="parents" aria-labelledby="parents-title" className="relative overflow-hidden bg-cream py-24 text-ink md:py-32">
      <HappyCloud className="pointer-events-none absolute -left-10 top-16 hidden w-40 sm:block md:left-[6%] md:w-52" />
      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex rounded-full border-2 border-ink bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] sticker">
            For parents
          </p>
          <SplitHeading
            id="parents-title"
            segments={[{ text: "Good to know" }, { text: "before you visit.", className: "text-mint-deep" }]}
            className="mt-5 font-display text-[clamp(2.3rem,5.4vw,4.4rem)] font-semibold leading-[1] tracking-[-0.02em]"
          />
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {parentNotes.map((note, i) => {
            const Icon = ICONS[note.icon];
            return (
              <li key={note.title}>
                <PopIn
                  delay={i * 0.1}
                  rotate={TILTS[i]}
                  className={cn("h-full rounded-[1.75rem] border-2 border-ink p-6 sticker", TILES[i])}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink bg-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold leading-tight">{note.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink/80">{note.body}</p>
                </PopIn>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
