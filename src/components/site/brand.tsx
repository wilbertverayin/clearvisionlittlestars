import { preload } from "react-dom";
import { cn } from "@/lib/utils";

/**
 * The ClearVision logo (crescent, ring, "ClearVision", "Eye Clinic"), cut from the clinic's own
 * logo file with a transparent background. Decorative: callers supply the accessible name.
 */
export function ClearVisionMark({
  className,
  size = "lg",
  priority = false,
}: {
  className?: string;
  size?: "lg" | "sm";
  priority?: boolean;
}) {
  const src = size === "lg" ? "/brand/clearvision-mark.webp" : "/brand/clearvision-mark-sm.webp";
  const [width, height] = size === "lg" ? [881, 458] : [293, 152];
  // The hero copy is the page's largest paint: ask for it from the document head.
  if (priority) preload(src, { as: "image", fetchPriority: "high" });
  return (
    // Static export: next/image optimisation is off, so a plain img is the right tag.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      width={width}
      height={height}
      alt=""
      aria-hidden="true"
      className={cn("block h-auto", className)}
      loading={priority || size === "sm" ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
    />
  );
}

/** Five-point star with rounded tips; used as the Little Stars list bullet. */
export function StarMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M12 2.6l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3.1-5.4 3.1 1.2-6L3.3 8.9l6.1-.7z"
        fill="var(--color-navy)"
        stroke="var(--color-navy)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Open eye; used as the ClearVision list bullet, as on the banner. */
export function EyeMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <path
        d="M2.5 12C5 7.6 8.2 5.5 12 5.5s7 2.1 9.5 6.5c-2.5 4.4-5.7 6.5-9.5 6.5S5 16.4 2.5 12Z"
        stroke="var(--color-navy)"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="3.2" fill="var(--color-navy)" />
    </svg>
  );
}

/**
 * The watercolor moon, star and cloud from the Little Stars half of the logo, hand-drawn
 * in SVG. A turbulence displacement gives the soft painted edges; faces stay crisp.
 */
export function NightSky({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 320" aria-hidden="true" className={className}>
      <defs>
        <filter id="paint" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.035"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" />
        </filter>
        <radialGradient id="star-fill" cx="0.42" cy="0.38" r="0.7">
          <stop offset="0" stopColor="var(--color-sun)" />
          <stop offset="1" stopColor="var(--color-sun-2)" />
        </radialGradient>
        <radialGradient id="moon-fill" cx="0.3" cy="0.4" r="0.8">
          <stop offset="0" stopColor="var(--color-paper-3)" />
          <stop offset="1" stopColor="var(--color-sun)" />
        </radialGradient>
        <radialGradient id="cloud-fill" cx="0.5" cy="0.3" r="0.8">
          <stop offset="0" stopColor="var(--color-paper)" />
          <stop offset="1" stopColor="var(--color-cloud)" />
        </radialGradient>
      </defs>

      {/* Cloud */}
      <g filter="url(#paint)" opacity="0.95">
        <path
          d="M40 262c-18 0-30-14-26-30 4-15 20-22 34-17 4-24 28-38 51-30 12-24 44-32 66-15 18-20 52-18 66 6 22-10 50 2 54 27 22-2 38 16 32 36-4 14-17 23-31 23z"
          fill="url(#cloud-fill)"
          stroke="var(--color-cloud)"
          strokeWidth="3"
        />
      </g>

      {/* Moon */}
      <g className="sky-moon">
        <g transform="translate(54 70) rotate(-12)">
          <g filter="url(#paint)">
            <path
              d="M70 0C30 6 6 44 14 86c8 40 46 66 86 60C62 132 44 96 48 62 51 32 66 10 70 0Z"
              fill="url(#moon-fill)"
            />
          </g>
          <circle
            cx="34"
            cy="78"
            r="7"
            fill="var(--color-sun-2)"
            opacity="0.35"
          />
          <circle
            cx="52"
            cy="108"
            r="5"
            fill="var(--color-sun-2)"
            opacity="0.3"
          />
          <circle
            cx="28"
            cy="52"
            r="4"
            fill="var(--color-sun-2)"
            opacity="0.3"
          />
          <path
            d="M40 92q3 3 6 0"
            stroke="var(--ls-black)"
            strokeWidth="2.4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M54 96q3 3 6 0"
            stroke="var(--ls-black)"
            strokeWidth="2.4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M45 104q5 4 10 0"
            stroke="var(--ls-black)"
            strokeWidth="2.2"
            fill="none"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* Star */}
      <g className="sky-star">
        <g transform="translate(212 34) rotate(8)">
          <g filter="url(#paint)">
            <path
              d="M84 6c6-6 14-4 17 4l17 40 44 5c9 1 12 10 6 16l-33 30 9 43c2 9-6 15-14 11l-38-22-38 22c-8 4-16-2-14-11l9-43-33-30c-6-6-3-15 6-16l44-5 17-40c1-3 3-6 1-4z"
              fill="url(#star-fill)"
              stroke="var(--color-sun-2)"
              strokeWidth="2"
            />
          </g>
          <path
            d="M66 86q6 6 12 0"
            stroke="var(--ls-black)"
            strokeWidth="2.6"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M94 86q6 6 12 0"
            stroke="var(--ls-black)"
            strokeWidth="2.6"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M74 100q12 10 24 0"
            stroke="var(--ls-black)"
            strokeWidth="2.6"
            fill="none"
            strokeLinecap="round"
          />
          <circle
            cx="58"
            cy="98"
            r="6"
            fill="var(--color-blush)"
            opacity="0.9"
          />
          <circle
            cx="114"
            cy="98"
            r="6"
            fill="var(--color-blush)"
            opacity="0.9"
          />
        </g>
      </g>

      {/* Two small stars, as under the logo */}
      <path
        className="sky-twinkle"
        d="M60 300l4 8 9 1-6 6 2 9-9-5-8 5 2-9-7-6 9-1z"
        fill="var(--color-sun-2)"
      />
      <path
        className="sky-twinkle sky-twinkle-late"
        d="M348 296l4 8 9 1-6 6 2 9-9-5-8 5 2-9-7-6 9-1z"
        fill="var(--color-sun-2)"
      />
    </svg>
  );
}

const letters: { ch: string; color: string }[] = [
  { ch: "L", color: "text-ls-red" },
  { ch: "I", color: "text-ls-yellow" },
  { ch: "T", color: "text-ls-pink" },
  { ch: "T", color: "text-ls-green" },
  { ch: "L", color: "text-ls-periwinkle" },
  { ch: "E", color: "text-ls-periwinkle" },
  { ch: " ", color: "" },
  { ch: "S", color: "text-ls-black" },
  { ch: "T", color: "text-ls-yellow" },
  { ch: "A", color: "text-ls-blue" },
  { ch: "R", color: "text-ls-green" },
  { ch: "S", color: "text-ls-orange" },
];

/** "LITTLE STARS" in the logo's one-colour-per-letter style. Decorative: callers supply the accessible name. */
export function LittleStarsLetters({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "font-letters letters-shadow inline-block whitespace-nowrap leading-none",
        className,
      )}
    >
      {letters.map((l, i) =>
        l.ch === " " ? (
          <span key={i} className="inline-block w-[0.32em]">
            {" "}
          </span>
        ) : (
          <span
            key={i}
            className={cn(
              "inline-block",
              l.color,
              i % 2 ? "-translate-y-[0.03em]" : "translate-y-[0.02em]",
            )}
          >
            {l.ch}
          </span>
        ),
      )}
    </span>
  );
}

/**
 * The full logo lockup in the logo's own naming and order (ClearVision part is the clinic's artwork):
 * ClearVision / Eye Clinic / & / LITTLE STARS / Pediatric Clinic.
 */
export function Lockup({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("block", className)}>
      <ClearVisionMark priority className="mx-auto w-full max-w-[30rem]" />
      <span className="my-[clamp(0.6rem,1.6vw,1.1rem)] flex items-center gap-4 text-ink">
        <span className="h-px flex-1 bg-ink/50" />
        <span className="font-body text-[clamp(1.3rem,2.6vw,1.9rem)] font-medium">
          &amp;
        </span>
        <span className="h-px flex-1 bg-ink/50" />
      </span>
      <span className="block text-center">
        <LittleStarsLetters className="text-[clamp(3rem,8.6vw,6.4rem)] tracking-[0.02em]" />
        <span className="mt-1 flex items-center justify-center gap-4">
          <StarDot />
          <span className="font-script text-[clamp(1.5rem,3.2vw,2.4rem)] leading-none text-ls-black">
            Pediatric Clinic
          </span>
          <StarDot />
        </span>
      </span>
    </span>
  );
}

function StarDot() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4">
      <path
        d="M10 1.5l2.3 5 5.4.5-4.1 3.7 1.2 5.3-4.8-2.8-4.8 2.8 1.2-5.3L2.3 7l5.4-.5z"
        fill="var(--color-sun-2)"
      />
    </svg>
  );
}

/** Compact lockup for the header: the ClearVision artwork, "&", LITTLE STARS. */
export function MiniLockup({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <ClearVisionMark size="sm" className="h-11 w-auto shrink-0" />
      <span className="font-body text-sm font-medium text-ink">&amp;</span>
      <LittleStarsLetters className="text-[1.15rem] tracking-[0.03em]" />
    </span>
  );
}
