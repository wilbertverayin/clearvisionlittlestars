"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { bookingOpen, heroIntro } from "@/content/clinic";
import { useClinic } from "./providers";
import { EyeGlyph, StarGlyph } from "./glyphs";
import { Balloon, HappyCloud, SmileyStar, Squiggle } from "./illustrations";
import { Magnetic, SplitHeading } from "./motion-primitives";
import { cn } from "@/lib/utils";

const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

// Skip the 3D scene (and its ~250 kB of three.js) for visitors on data saver or low-memory phones.
function prefersLite() {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  return (
    Boolean(nav.connection?.saveData) ||
    (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) ||
    window.matchMedia("(prefers-reduced-data: reduce)").matches
  );
}

function StaticFriends() {
  return (
    <div className="absolute inset-x-0 top-[11%] h-[26%] md:left-[50%] md:top-[14%] md:h-[72%]">
      <SmileyStar color="#FFE9A8" className="absolute left-[14%] top-[6%] w-[22%] -rotate-12" />
      <HappyCloud className="absolute left-[2%] top-[58%] w-[30%]" />
      <Balloon color="#CDEFDF" className="absolute left-[70%] top-[4%] w-[13%]" />
      <SmileyStar color="#FFD6E0" className="absolute left-[64%] top-[60%] w-[18%] rotate-12" />
      <Balloon color="#D3E9FF" className="absolute left-[44%] top-[24%] w-[10%]" />
    </div>
  );
}

const stickers = [
  { text: "Eye exams for all ages", className: "bg-sky text-sky-deep", rotate: -4, icon: "eye" },
  { text: "Infancy to adolescence", className: "bg-pink text-pink-deep", rotate: 3, icon: "star" },
] as const;

export function Hero() {
  const reduceMotion = useReducedMotion();
  const { setClinic } = useClinic();
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => setWebgl(!prefersLite() && supportsWebGL()), []);

  const showScene = webgl === true && !reduceMotion;

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-cream text-ink"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20">
        <div className="absolute -right-[10%] -top-[20%] h-[70vmax] w-[70vmax] rounded-full bg-sky/70 blur-3xl" />
        <div className="absolute -bottom-[30%] right-[20%] h-[50vmax] w-[50vmax] rounded-full bg-pink/60 blur-3xl" />
        <div className="absolute -left-[15%] top-[30%] h-[40vmax] w-[40vmax] rounded-full bg-butter/50 blur-3xl" />
      </div>

      <div className="absolute inset-0 -z-10">
        <div className={cn("transition-opacity duration-700", showScene && sceneReady ? "opacity-0" : "opacity-100")}>
          <StaticFriends />
        </div>
        {showScene && <HeroScene onReady={() => setSceneReady(true)} />}
      </div>

      <div className="container pointer-events-none relative flex flex-1 flex-col pb-24 pt-[44svh] md:justify-center md:pb-32 md:pt-32">
        <div className="pointer-events-auto md:max-w-[56%]">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
          className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border-2 border-ink bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ink sticker"
        >
          <EyeGlyph className="h-3 w-5 text-sky-deep" />
          ClearVision <span className="text-pink-deep">&amp;</span> Little Stars
          <StarGlyph className="h-3 w-3 text-butter-deep" />
        </motion.p>

        <SplitHeading
          as="h1"
          id="hero-title"
          animateOnMount
          delay={0.15}
          className="font-display text-[clamp(3rem,7.6vw,6.9rem)] font-semibold leading-[0.95] tracking-[-0.02em]"
          segments={[
            { text: "Clear eyes,", br: true },
            { text: "little stars,", className: "text-pink-deep", br: true },
            { text: "one roof." },
          ]}
        />
        <Squiggle className="mt-2 h-4 w-40 text-coral md:w-56" />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 160, damping: 20, delay: 0.6 }}
          className="mt-6 max-w-[33rem] text-base leading-relaxed text-ink/80 md:text-lg"
        >
          {heroIntro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 160, damping: 20, delay: 0.75 }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <Magnetic>
            <a
              href={bookingOpen ? "#visit" : "#clinics"}
              onClick={() => setClinic("eye")}
              className="group inline-flex items-center gap-2 rounded-full border-2 border-ink bg-ink px-6 py-3.5 text-sm font-semibold text-cream transition-colors sticker hover:bg-sky-deep"
            >
              {bookingOpen ? "Schedule Eye Exam" : "Explore the eye clinic"}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={bookingOpen ? "#visit" : "#clinics"}
              onClick={() => setClinic("kids")}
              className="group inline-flex items-center gap-2 rounded-full border-2 border-ink bg-coral px-6 py-3.5 text-sm font-semibold text-ink transition-colors sticker hover:bg-pink"
            >
              {bookingOpen ? "Pediatric Appointment" : "Explore Little Stars"}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Magnetic>
        </motion.div>

        <div className="mt-8 flex flex-wrap gap-3">
          {stickers.map((s, i) => (
            <motion.span
              key={s.text}
              initial={{ opacity: 0, scale: 0.5, rotate: s.rotate - 10 }}
              animate={{ opacity: 1, scale: 1, rotate: s.rotate }}
              transition={{ type: "spring", stiffness: 260, damping: 12, delay: 1 + i * 0.12 }}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border-2 border-ink px-3.5 py-1.5 text-xs font-bold sticker",
                s.className,
              )}
            >
              {s.icon === "eye" ? <EyeGlyph className="h-3 w-5" /> : <StarGlyph className="h-3.5 w-3.5" />}
              {s.text}
            </motion.span>
          ))}
        </div>
        </div>
      </div>

      <a
        href="#clinics"
        className="group absolute bottom-8 right-8 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink/75 hover:text-ink md:flex"
      >
        Meet the clinics
        <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-white sticker">
          <ArrowDown className="h-4 w-4 motion-safe:animate-bounce" />
        </span>
      </a>
    </section>
  );
}
