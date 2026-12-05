"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { Menu, Phone } from "lucide-react";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { bookingOpen, hasContact, phoneHref } from "@/content/clinic";
import { Monogram } from "./glyphs";
import { Magnetic } from "./motion-primitives";
import { cn } from "@/lib/utils";

const links = [
  { href: "#clinics", label: "Clinics" },
  { href: "#parents", label: "For parents" },
  { href: "#about", label: "About" },
  { href: "#visit", label: hasContact ? "Hours & contact" : "Opening hours" },
];

const ctaLabel = bookingOpen ? "Book a visit" : "Opening hours";

export function Header() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 24);
    setPastHero(y > window.innerHeight * 0.6);
  });

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-sky via-pink to-butter"
        style={{ scaleX: progress }}
      />
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
        <div
          className={cn(
            "mx-auto flex max-w-[1400px] items-center justify-between rounded-full border-2 py-2 pl-3 pr-2 text-ink transition-[background-color,border-color,box-shadow] duration-500 md:pl-4",
            scrolled ? "border-ink bg-white/95 sticker" : "border-transparent bg-transparent",
          )}
        >
          <a href="#top" className="flex items-center gap-3" aria-label="ClearVision and Little Stars, back to top">
            <Monogram className="h-10 w-10" />
            <span className="font-display text-base font-semibold leading-[1.05]">
              ClearVision
              <span className="block font-medium text-ink/75">
                <span className="text-pink-deep">&amp;</span> Little Stars
              </span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-ink/80 transition-colors hover:bg-butter hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <Magnetic className="ml-2">
              <a
                href="#visit"
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-coral px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-pink"
              >
                {ctaLabel}
              </a>
            </Magnetic>
          </nav>

          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-white lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="top" className="rounded-b-[2rem] border-b-2 border-ink bg-cream px-6 pb-8 pt-16 text-ink">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav aria-label="Mobile" className="flex flex-col">
                {links.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <a href={link.href} className="border-b-2 border-dashed border-ink/15 py-4 font-display text-3xl font-semibold">
                      {link.label}
                    </a>
                  </SheetClose>
                ))}
              </nav>
              <div className={cn("mt-8 grid gap-3", phoneHref && "grid-cols-2")}>
                {phoneHref && (
                  <a
                    href={phoneHref}
                    className="flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-white py-3.5 text-sm font-bold"
                  >
                    <Phone className="h-4 w-4" /> Call
                  </a>
                )}
                <SheetClose asChild>
                  <a href="#visit" className="rounded-full border-2 border-ink bg-coral py-3.5 text-center text-sm font-bold">
                    {ctaLabel}
                  </a>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <motion.div
        initial={false}
        animate={{ y: pastHero ? 0 : 120, opacity: pastHero ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className={cn(
          "fixed inset-x-3 bottom-3 z-40 grid gap-2 rounded-full border-2 border-ink bg-white p-1.5 sticker lg:hidden",
          phoneHref && "grid-cols-[auto_1fr]",
        )}
        aria-hidden={!pastHero}
      >
        {phoneHref && (
          <a
            href={phoneHref}
            tabIndex={pastHero ? 0 : -1}
            className="flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-ink"
          >
            <Phone className="h-4 w-4" /> Call
          </a>
        )}
        <a
          href="#visit"
          tabIndex={pastHero ? 0 : -1}
          className="rounded-full border-2 border-ink bg-coral py-3 text-center text-sm font-bold text-ink"
        >
          {ctaLabel}
        </a>
      </motion.div>
    </>
  );
}
