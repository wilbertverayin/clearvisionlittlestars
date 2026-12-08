import { Facebook, Phone } from "lucide-react";
import { contact, phoneHref } from "@/content/clinic";
import { MiniLockup } from "./brand";

const links = [
  { href: "#doctors", label: "Doctors" },
  { href: "#schedule", label: "Schedule" },
  { href: "#visit", label: "Visit" },
];

export function Header() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-rule bg-white">
        <div className="container flex h-[4.5rem] items-center justify-between gap-4">
          <a
            href="#top"
            aria-label="ClearVision & Little Stars, back to top"
            className="rounded-xl"
          >
            <MiniLockup />
          </a>
          <nav aria-label="Sections" className="hidden md:block">
            <ul className="flex items-center gap-8 text-[0.95rem] font-medium text-ink-2">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="whitespace-nowrap underline-offset-[6px] transition-colors hover:text-ink hover:underline"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={contact.facebookUrl}
              aria-label="Facebook page"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rule text-navy transition-colors hover:bg-paper-2"
            >
              <Facebook className="h-[1.1rem] w-[1.1rem]" aria-hidden="true" />
            </a>
            <a
              href={phoneHref}
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-navy px-4 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-navy-2 sm:px-5"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">
                {contact.phoneDisplay}
              </span>
              <span className="sm:hidden">Call</span>
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
