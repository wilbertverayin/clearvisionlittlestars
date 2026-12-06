import type { SVGProps } from "react";

const INK = "#23264A";

type Props = SVGProps<SVGSVGElement> & { color?: string };

export function SmileyStar({ color = "#FFE9A8", ...props }: Props) {
  return (
    <svg viewBox="0 0 120 116" aria-hidden="true" {...props}>
      <path
        d="M60 6c4 0 6.4 2.6 8.6 7.3l9.3 19.5 21.4 2.9c5 .7 8.3 2.6 9.5 6.4 1.2 3.8-.6 7.1-4.3 10.6L88.8 67.5l3.9 21.3c.9 5-.1 8.7-3.3 11-3.2 2.4-7 1.9-11.5-.5L60 89.1l-18.9 10.2c-4.5 2.4-8.3 2.9-11.5.5-3.2-2.3-4.2-6-3.3-11l3.9-21.3-15.7-14.8c-3.7-3.5-5.5-6.8-4.3-10.6 1.2-3.8 4.5-5.7 9.5-6.4l21.4-2.9 9.3-19.5C53.6 8.6 56 6 60 6Z"
        fill={color}
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="49" cy="55" r="4.2" fill={INK} />
      <circle cx="71" cy="55" r="4.2" fill={INK} />
      <path d="M50 66c5.5 5.5 14.5 5.5 20 0" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <ellipse cx="41" cy="65" rx="5" ry="3.2" fill="#FF8FA3" opacity=".7" />
      <ellipse cx="79" cy="65" rx="5" ry="3.2" fill="#FF8FA3" opacity=".7" />
    </svg>
  );
}

export function HappyCloud({ color = "#FFFFFF", ...props }: Props) {
  return (
    <svg viewBox="0 0 160 100" aria-hidden="true" {...props}>
      <path
        d="M38 88c-17 0-29-11-29-25 0-13 10-23 24-24 3-17 17-29 35-29 15 0 27 8 32 21 3-1 6-2 10-2 15 0 27 12 27 26v1c8 3 14 10 14 18 0 8-6 14-15 14H38Z"
        fill={color}
        stroke={INK}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="68" cy="58" r="3.8" fill={INK} />
      <circle cx="92" cy="58" r="3.8" fill={INK} />
      <path d="M72 68c4.5 4 11.5 4 16 0" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <ellipse cx="60" cy="67" rx="4.5" ry="3" fill="#FF8FA3" opacity=".6" />
      <ellipse cx="100" cy="67" rx="4.5" ry="3" fill="#FF8FA3" opacity=".6" />
    </svg>
  );
}

export function Balloon({ color = "#CDEFDF", ...props }: Props) {
  return (
    <svg viewBox="0 0 80 150" aria-hidden="true" {...props}>
      <path d="M40 92c-2 14 8 18 2 30s4 18 0 26" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M40 4C20 4 7 20 7 40c0 24 18 44 33 48 15-4 33-24 33-48C73 20 60 4 40 4Z"
        fill={color}
        stroke={INK}
        strokeWidth="3.5"
      />
      <path d="M34 92h12l-6-6Z" fill={color} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M22 26c3-7 8-11 14-12" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function BearWithGlasses(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 190" aria-hidden="true" {...props}>
      <circle cx="46" cy="44" r="26" fill="#F6C9A4" stroke={INK} strokeWidth="4" />
      <circle cx="154" cy="44" r="26" fill="#F6C9A4" stroke={INK} strokeWidth="4" />
      <circle cx="46" cy="44" r="12" fill="#FFD6E0" />
      <circle cx="154" cy="44" r="12" fill="#FFD6E0" />
      <ellipse cx="100" cy="104" rx="80" ry="74" fill="#F6C9A4" stroke={INK} strokeWidth="4" />
      <ellipse cx="100" cy="132" rx="34" ry="26" fill="#FFF7EC" stroke={INK} strokeWidth="4" />
      <ellipse cx="100" cy="120" rx="10" ry="7" fill={INK} />
      <path d="M90 140c6 6 14 6 20 0" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <circle cx="68" cy="94" r="24" fill="#D3E9FF" fillOpacity=".7" stroke={INK} strokeWidth="5" />
      <circle cx="132" cy="94" r="24" fill="#D3E9FF" fillOpacity=".7" stroke={INK} strokeWidth="5" />
      <path d="M92 92c5-5 11-5 16 0" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <circle cx="70" cy="96" r="6" fill={INK} />
      <circle cx="130" cy="96" r="6" fill={INK} />
      <circle cx="72" cy="94" r="2" fill="#fff" />
      <circle cx="132" cy="94" r="2" fill="#fff" />
      <ellipse cx="50" cy="128" rx="9" ry="6" fill="#FF8FA3" opacity=".6" />
      <ellipse cx="150" cy="128" rx="9" ry="6" fill="#FF8FA3" opacity=".6" />
    </svg>
  );
}

export function Bunny(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 180 210" aria-hidden="true" {...props}>
      <path d="M58 92C44 60 40 20 56 10s28 34 26 78" fill="#FFFFFF" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path d="M122 92c14-32 18-72 2-82s-28 34-26 78" fill="#FFFFFF" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <path d="M60 80c-6-20-7-46 0-56M120 80c6-20 7-46 0-56" fill="none" stroke="#FFD6E0" strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="90" cy="138" rx="70" ry="64" fill="#FFFFFF" stroke={INK} strokeWidth="4" />
      <circle cx="66" cy="132" r="6" fill={INK} />
      <circle cx="114" cy="132" r="6" fill={INK} />
      <path d="M84 146l6 5 6-5" fill="#FF8FA3" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M90 151v6m0 0c-4 5-10 5-13 1m13-1c4 5 10 5 13 1" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="50" cy="152" rx="10" ry="6" fill="#FF8FA3" opacity=".55" />
      <ellipse cx="130" cy="152" rx="10" ry="6" fill="#FF8FA3" opacity=".55" />
      <path d="M70 196c0-10 8-16 20-16s20 6 20 16" fill="#FFE9A8" stroke={INK} strokeWidth="4" />
    </svg>
  );
}

export function Squiggle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true" {...props}>
      <path
        d="M2 12c16-10 24-10 40 0s24 10 40 0 24-10 40 0 24 10 40 0 24-10 36-2"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}
