"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/profile#research", label: "Research" },
  { href: "/profile#projects", label: "Projects" },
  { href: "/profile#writing", label: "Writing" },
  { href: "/profile#experience", label: "Experience" },
];

export const Header = () => {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="road sticky top-0 z-40 border-b border-line">
      <a
        href="#main"
        className="btn btn-solid absolute left-4 top-2 -translate-y-20 focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link href="/" className="inline-flex min-h-11 items-center text-lg font-bold tracking-tight">
          Animesh Basak
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="inline-flex min-h-11 items-center rounded-md px-3 text-base text-soft transition-colors duration-150 hover:text-ink"
            >
              {label}
            </Link>
          ))}
          <Link href="/profile#contact" className="btn btn-solid ml-3 !min-h-11 text-base">
            Contact
          </Link>
        </nav>
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
          className="-mr-2 grid h-12 w-12 place-items-center md:hidden"
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="shell max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-line pb-5 pt-2 md:hidden">
          {[...links, { href: "/profile#contact", label: "Contact" }].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="flex min-h-14 items-center border-b border-line text-xl font-semibold last:border-0"
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};
