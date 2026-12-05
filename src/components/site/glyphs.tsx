import type { SVGProps } from "react";

export function EyeGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 20" fill="none" aria-hidden="true" {...props}>
      <path d="M1.5 10C5.5 3.6 10.4 1.5 16 1.5S26.5 3.6 30.5 10C26.5 16.4 21.6 18.5 16 18.5S5.5 16.4 1.5 10Z" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="16" cy="10" r="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="16" cy="10" r="1.9" fill="currentColor" />
    </svg>
  );
}

export function StarGlyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 1.5c.6 5.6 4.9 9.9 10.5 10.5-5.6.6-9.9 4.9-10.5 10.5C11.4 16.9 7.1 12.6 1.5 12 7.1 11.4 11.4 7.1 12 1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function BookingSoon({ className }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border-2 border-dashed border-ink/60 bg-white/80 px-4 py-2 text-sm font-bold text-ink ${className ?? ""}`}
    >
      <span className="h-2 w-2 rounded-full bg-coral motion-safe:animate-pulse" aria-hidden="true" />
      Booking opens soon
    </span>
  );
}

export function Monogram({ className }: { className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 40 40" className="h-full w-full">
        <circle cx="20" cy="20" r="18.5" fill="#FFE9A8" stroke="#23264A" strokeWidth="2" />
        <path d="M7 20c3.6-5.4 8-7.6 13-7.6s9.4 2.2 13 7.6c-3.6 5.4-8 7.6-13 7.6S10.6 25.4 7 20Z" fill="#fff" stroke="#23264A" strokeWidth="2" />
        <path d="M20 14.6c.4 2.9 2.5 5 5.4 5.4-2.9.4-5 2.5-5.4 5.4-.4-2.9-2.5-5-5.4-5.4 2.9-.4 5-2.5 5.4-5.4Z" fill="#FF8FA3" stroke="#23264A" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
