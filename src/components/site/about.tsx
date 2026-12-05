"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { about } from "@/content/clinic";
import { Balloon, SmileyStar } from "./illustrations";
import { Reveal } from "./motion-primitives";
import { cn } from "@/lib/utils";

const HOVER_FILL = ["bg-pink", "bg-sky", "bg-butter", "bg-mint"];

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {word}{" "}
    </motion.span>
  );
}

function ScrollLitParagraph({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");

  return (
    <div ref={ref}>
      <p className="scroll-lit font-display text-[clamp(1.6rem,3.3vw,3rem)] font-medium leading-[1.2] tracking-[-0.01em]">
        {words.map((word, i) => (
          <Word key={i} word={word} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </p>
    </div>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-white py-24 text-ink md:py-32">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-20 hidden w-16 md:block"
        animate={{ y: [0, -14, 0], rotate: [-4, 4, -4] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Balloon color="#FFD6E0" />
      </motion.div>
      <div className="container">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="inline-flex rounded-full border-2 border-ink bg-butter px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] sticker">
              About us
            </p>
            <h2 id="about-title" className="mt-5 max-w-[15rem] font-display text-2xl font-semibold leading-snug text-pink-deep">
              {about.heading}
            </h2>
          </div>
          <div className="md:col-span-9">
            <ScrollLitParagraph text={about.lead} />
            <Reveal className="mt-10 max-w-2xl text-lg leading-relaxed text-ink/80 md:ml-auto md:mt-12">
              <p>{about.body}</p>
            </Reveal>
          </div>
        </div>

        <ul className="mt-20 space-y-3 md:mt-28">
          {about.values.map((value, i) => (
            <li key={value.title} className="group relative overflow-hidden rounded-[1.75rem] border-2 border-ink bg-cream">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 origin-left scale-x-0 transition-transform duration-500 ease-out-expo group-hover:scale-x-100",
                  HOVER_FILL[i],
                )}
              />
              <Reveal y={20} delay={i * 0.06} className="relative grid items-center gap-2 px-6 py-6 md:grid-cols-12 md:gap-6 md:px-8 md:py-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-white text-sm font-bold md:col-span-1">
                  {i + 1}
                </span>
                <h3 className="font-display text-[clamp(1.7rem,3.4vw,2.8rem)] font-semibold leading-none transition-transform duration-500 group-hover:translate-x-2 md:col-span-6">
                  {value.title}
                </h3>
                <p className="text-base leading-relaxed text-ink/80 md:col-span-5">{value.description}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <figure className="relative mx-auto mt-20 max-w-4xl rounded-[2.5rem] border-2 border-ink bg-sky px-6 py-12 text-center sticker md:mt-28 md:px-16 md:py-16">
          <motion.div
            className="absolute inset-x-0 -top-10 mx-auto w-20"
            initial={{ scale: 0, rotate: -30 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 260, damping: 10 }}
          >
            <SmileyStar color="#FFE9A8" />
          </motion.div>
          <Reveal>
            <blockquote className="font-display text-[clamp(1.5rem,3vw,2.5rem)] font-medium leading-[1.25]">
              &ldquo;{about.promise}&rdquo;
            </blockquote>
          </Reveal>
          <figcaption className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-sky-deep">Our promise to you</figcaption>
        </figure>
      </div>
    </section>
  );
}
