"use client";

import { useRef, type ElementType, type ReactNode, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";
import { FINE_POINTER, useMediaQuery } from "@/hooks/use-media-query";

export type Segment = { text: string; className?: string; br?: boolean };

const EASE = [0.22, 1, 0.36, 1] as const;

export function SplitHeading({
  as: Tag = "h2",
  segments,
  className,
  delay = 0,
  stagger = 0.07,
  animateOnMount = false,
  id,
}: {
  id?: string;
  as?: ElementType;
  segments: Segment[];
  className?: string;
  delay?: number;
  stagger?: number;
  animateOnMount?: boolean;
}) {
  let index = 0;
  const trigger = animateOnMount
    ? { animate: { y: "0%" } }
    : { whileInView: { y: "0%" }, viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{segments.map((s) => s.text).join(" ")}</span>
      <span aria-hidden="true">
        {segments.map((segment, si) => (
          <span key={si} className={segment.className}>
            {segment.text.split(" ").map((word, wi) => {
              const i = index++;
              return (
                <span key={wi} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
                  <motion.span
                    className="inline-block will-change-transform"
                    initial={{ y: "110%" }}
                    {...trigger}
                    transition={{ type: "spring", stiffness: 180, damping: 15, delay: delay + i * stagger }}
                  >
                    {word}
                    {" "}
                  </motion.span>
                </span>
              );
            })}
            {segment.br && <br />}
          </span>
        ))}
      </span>
    </Tag>
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Magnetic({
  children,
  className,
  strength = 0.35,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const hasFinePointer = useMediaQuery(FINE_POINTER);
  const reduceMotion = useReducedMotion();
  const finePointer = hasFinePointer && !reduceMotion;
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!finePointer || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      className={cn("inline-flex", className)}
      style={{ x, y }}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  );
}

export function PopIn({
  children,
  className,
  delay = 0,
  rotate = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  rotate?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.6, rotate: rotate - 8 }}
      whileInView={{ opacity: 1, scale: 1, rotate }}
      whileHover={{
        rotate: [rotate, rotate - 5, rotate + 5, rotate - 3, rotate],
        scale: 1.04,
        transition: { duration: 0.55, ease: "easeInOut" },
      }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ type: "spring", stiffness: 260, damping: 14, delay }}
    >
      {children}
    </motion.div>
  );
}

export { EASE };
