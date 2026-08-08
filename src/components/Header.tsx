"use client";

import { useState } from "react";
import Link from "next/link";
import { contact, nav } from "@/lib/content";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-paper/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Link
          href="#"
          className="rounded-full border border-line bg-white/80 px-3 py-2 font-display text-xl font-semibold tracking-tight text-ink shadow-sm"
        >
          Capitalfund<span className="text-orange">AI</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`tel:${contact.phoneHref}`}
            className="font-data hidden text-sm font-medium text-ink-soft transition-colors hover:text-ink sm:inline"
          >
            {contact.phoneDisplay}
          </a>
          <Link
            href="/apply"
            className="rounded-full border border-orange bg-orange px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-deep hover:border-orange-deep"
          >
            Apply Now
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Toggle menu"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-line bg-white/80 lg:hidden"
          >
            <span
              className={`h-px w-4 bg-ink transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-4 bg-ink transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col divide-y divide-line border-t border-line bg-white/80 lg:hidden">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="px-6 py-4 text-sm font-medium text-ink-soft hover:text-ink"
            >
              {item.label}
            </a>
          ))}
          <a
            href={`tel:${contact.phoneHref}`}
            className="font-data px-6 py-4 text-sm font-medium text-ink-soft hover:text-ink"
          >
            {contact.phoneDisplay}
          </a>
        </nav>
      )}
    </header>
  );
}
