import Link from "next/link";
import { contact, nav } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper/70">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="font-display text-xl font-bold text-paper">
              Capitalfund<span className="text-orange">AI</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-7">
              Business lending built by entrepreneurs, underwritten with
              data. Funding from $5,000 to $2,000,000 across 24+ industries.
            </p>
          </div>

          <div>
            <p className="font-data text-xs uppercase tracking-[0.2em] text-paper/50">
              Site
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/apply" className="transition-colors hover:text-paper">
                  Apply Now
                </Link>
              </li>
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-paper">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-data text-xs uppercase tracking-[0.2em] text-paper/50">
              Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={`tel:${contact.phoneHref}`} className="font-data transition-colors hover:text-paper">
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="transition-colors hover:text-paper">
                  {contact.email}
                </a>
              </li>
              <li className="pt-1 text-paper/60">
                {contact.addressLine1}
                <br />
                {contact.addressLine2}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line-on-ink pt-8 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} CapitalfundAI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
