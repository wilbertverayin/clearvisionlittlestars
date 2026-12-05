"use client";

import { Fragment, useRef, type ReactNode } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { clinics } from "@/content/clinic";
import { EyeGlyph, StarGlyph } from "./glyphs";
import { SmileyStar } from "./illustrations";

const COPIES = 4;

function wrap(min: number, max: number, value: number) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

function VelocityRow({ children, speed }: { children: ReactNode; speed: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduceMotion = useReducedMotion();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [-1500, 0, 1500], [-4, 0, 4], { clamp: false });
  const x = useTransform(base, (v) => `${wrap(-100 / COPIES, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduceMotion || !inView) return;
    const b = boost.get();
    if (b < 0) direction.current = -1;
    else if (b > 0) direction.current = 1;
    const step = direction.current * speed * (delta / 1000);
    base.set(base.get() + step + step * Math.abs(b));
  });

  return (
    <div ref={ref} className="flex overflow-hidden whitespace-nowrap">
      <motion.div className="flex shrink-0 flex-nowrap" style={{ x }}>
        {Array.from({ length: COPIES }, (_, i) => (
          <div key={i} className="flex shrink-0 items-center" aria-hidden={i > 0}>
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function ServicesMarquee() {
  const services = clinics.eye.services.flatMap((s, i) => [
    { title: s.title, clinic: "eye" as const },
    { title: clinics.kids.services[i].title, clinic: "kids" as const },
  ]);

  return (
    <section aria-label="Our services" className="relative z-10 -mt-6 overflow-hidden bg-transparent py-10 text-ink md:py-14">
      <div className="-mx-4 -rotate-2 border-y-2 border-ink bg-butter py-4 md:py-5">
        <VelocityRow speed={-2.2}>
          {services.map((s) => (
            <Fragment key={s.title}>
              <span className="px-5 font-display text-[clamp(1.8rem,4.4vw,4rem)] font-semibold leading-none md:px-8">
                {s.title}
              </span>
              {s.clinic === "eye" ? (
                <EyeGlyph className="h-6 w-10 shrink-0 text-sky-deep md:h-8 md:w-12" />
              ) : (
                <SmileyStar color="#FFD6E0" className="h-9 w-9 shrink-0 md:h-12 md:w-12" />
              )}
            </Fragment>
          ))}
        </VelocityRow>
      </div>
      <div className="-mx-4 mt-2 rotate-1 border-y-2 border-ink bg-lilac py-3 md:py-4">
        <VelocityRow speed={1.6}>
          {[clinics.eye.name, clinics.kids.name].map((name) => (
            <Fragment key={name}>
              <span className="px-5 font-display text-[clamp(1.3rem,2.8vw,2.4rem)] font-medium leading-none text-lilac-deep md:px-8">
                {name}
              </span>
              <StarGlyph className="h-5 w-5 shrink-0 text-pink-deep" />
            </Fragment>
          ))}
        </VelocityRow>
      </div>
    </section>
  );
}
